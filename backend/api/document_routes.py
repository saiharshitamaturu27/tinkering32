from pathlib import Path
from uuid import uuid4
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Invention, Document
from ..auth.auth import current_user
from ..documents.parser import parse_document

router = APIRouter(prefix="/documents", tags=["Documents"])
UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
ALLOWED = {".pdf",".doc",".docx",".txt",".png",".jpg",".jpeg",".bmp",".tiff",".webp"}

@router.post("/inventions")
def create_invention(title: str, description: str = "", user: User = Depends(current_user), db: Session = Depends(get_db)):
    inv = Invention(user_id=user.id, title=title, description=description)
    db.add(inv); db.commit(); db.refresh(inv)
    return {"id": inv.id, "title": inv.title}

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
        ext = Path(upload.filename).suffix.lower()
        if ext not in ALLOWED:
            raise HTTPException(400, f"Unsupported file type: {ext}")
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
