from pathlib import Path
from uuid import uuid4
import logging
import time
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Invention, Document
from ..auth.auth import current_user
from ..documents.parser import parse_document, parse_document_structured
from ..analysis.prior_art import search_local_prior_art, perform_deep_patent_analysis

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/documents", tags=["Documents"])
UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Broad format support: documents, spreadsheets, text, web formats, and images
ALLOWED = {
    ".pdf", ".doc", ".docx", ".txt", ".md", ".markdown", ".rst",
    ".json", ".csv", ".tsv", ".html", ".htm", ".xml", ".rtf",
    ".png", ".jpg", ".jpeg", ".bmp", ".tiff", ".webp"
}

@router.post("/inventions")
def create_invention(title: str, description: str = "", user: User = Depends(current_user), db: Session = Depends(get_db)):
    inv = Invention(user_id=user.id, title=title, description=description)
    db.add(inv); db.commit(); db.refresh(inv)
    return {"id": inv.id, "title": inv.title}

@router.post("/analyze-upload")
async def analyze_uploaded_document(
    file: UploadFile = File(...)
):
    """
    Universal multi-format document analysis:
    1. Ingests any document format (PDF, Word, TXT, MD, JSON, CSV, HTML, RTF, Images).
    2. Structurally parses Title, Field, Abstract, Description, Claims.
    3. Runs multi-document prior art patent search across registry corpus.
    4. Computes deep patent analysis, novelty scoring, and claim vulnerability.
    """
    t_start = time.perf_counter()
    filename = file.filename or "uploaded_document"
    ext = Path(filename).suffix.lower()
    temp_target = UPLOAD_DIR / f"{uuid4().hex}_{Path(filename).name}"
    
    content = await file.read()
    temp_target.write_bytes(content)

    try:
        t_parse_start = time.perf_counter()
        extracted = parse_document_structured(str(temp_target), filename)
        t_parse_ms = round((time.perf_counter() - t_parse_start) * 1000, 2)

        # Multi-doc prior art search query combining title, field, abstract
        t_search_start = time.perf_counter()
        query = f"{extracted.get('title', '')} {extracted.get('field', '')} {extracted.get('abstract', '')}".strip()
        if not query:
            query = extracted.get("raw_text", "")[:300]
            
        matching_patents = search_local_prior_art(query, limit=10)
        t_search_ms = round((time.perf_counter() - t_search_start) * 1000, 2)

        # Deep patent analysis based on multi-doc search with timing context
        timing_ctx = {
            "parsing_ms": t_parse_ms,
            "search_ms": t_search_ms
        }
        analysis = perform_deep_patent_analysis(extracted, matching_patents, timing_context=timing_ctx)
        t_total_sec = round(time.perf_counter() - t_start, 2)
        analysis["timing"]["total_seconds"] = t_total_sec

        return {
            "success": True,
            "filename": filename,
            "file_type": ext.replace(".", "").upper() or "DOC",
            "characters": extracted.get("raw_characters", len(content)),
            "extracted": {
                "title": extracted.get("title", ""),
                "field": extracted.get("field", ""),
                "abstract": extracted.get("abstract", ""),
                "description": extracted.get("description", ""),
                "claims": extracted.get("claims", ""),
                "atomic_features": extracted.get("atomic_features", [])
            },
            "multi_doc_search": {
                "total_found": len(matching_patents),
                "query_preview": (query[:120] + "...") if len(query) > 120 else query,
                "patents": matching_patents
            },
            "patent_analysis": analysis,
            "timing": analysis.get("timing", {})
        }
    except Exception as exc:
        logger.error(f"Error during document analysis upload: {exc}")
        raise HTTPException(500, f"Document analysis failed: {str(exc)}")

@router.post("/{invention_id}/upload")
async def upload_documents(
    invention_id: int,
    files: list[UploadFile] = File(...),
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    inv = db.get(Invention, invention_id)
    if not inv or inv.user_id != user.id:
        raise HTTPException(404, "Invention not found")

    results = []
    for upload in files:
        filename = f"{uuid4().hex}_{Path(upload.filename).name}"
        target = UPLOAD_DIR / filename
        target.write_bytes(await upload.read())
        try:
            text = parse_document(str(target))
        except Exception as exc:
            text = f"[Extraction failed: {exc}]"
        doc = Document(invention_id=inv.id, filename=upload.filename, path=str(target), text=text)
        db.add(doc)
        results.append({"filename": upload.filename, "characters": len(text)})
    db.commit()
    return {"message": "Documents uploaded", "files": results}

@router.get("/{invention_id}")
def list_documents(invention_id: int, user: User = Depends(current_user), db: Session = Depends(get_db)):
    inv = db.get(Invention, invention_id)
    if not inv or inv.user_id != user.id:
        raise HTTPException(404, "Invention not found")
    return [{"id": d.id, "filename": d.filename, "characters": len(d.text or "")} for d in inv.documents]
