from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Invention
from ..auth.auth import current_user
from ..ai.invention_understanding import understand_invention
from ..ai.feature_extraction import extract_features, extract_claims
from ..ai.claim_analysis import analyze_claims
from ..ai.inventive_step import inventive_step_analysis
from ..ai.novelty import novelty_analysis
from ..analysis.prior_art import search_local_prior_art
from ..analysis.novelty_gap import detect_gaps
from ..analysis.patentability import assessment
from ..analysis.scoring import overall_score
from ..similarity.multi_document import compare_documents

router = APIRouter(prefix="/analysis", tags=["Analysis"])

def run_analysis(inv):
    docs = [{"filename": d.filename, "text": d.text or ""} for d in inv.documents]
    text = "\n\n".join(d["text"] for d in docs)
    understanding = understand_invention(text)
    features = extract_features(text)
    claims = extract_claims(text)
    claims_analysis = analyze_claims(claims)
    patents = search_local_prior_art(text[:6000], limit=10)
    novelty = novelty_analysis(patents, features)
    inventive = inventive_step_analysis(features, patents)
    gaps = detect_gaps(features, patents)
    patentability = assessment(novelty, inventive)
    feature_scores = []
    for f in features:
        feature_scores.append({
            "feature": f["feature"],
            "similarity": max([p["similarity"] for p in patents[:5]], default=0)
        })
    score = overall_score(novelty["score"], feature_scores)

    try:
        from ..similarity.feature_similarity import generate_feature_overlap_matrix
        from ..analysis.patentability import generate_improvement_suggestions
        feature_matrix = generate_feature_overlap_matrix(features, patents)
        improvements = generate_improvement_suggestions(feature_matrix, {"title": inv.title})
    except Exception:
        feature_matrix = {"matrix": [], "patent_breakdown": [], "summary": {}}
        improvements = {"actionable_suggestions": [], "recommended_new_claims": []}

    return {
        "invention_id": inv.id,
        "title": inv.title,
        "documents": docs,
        "understanding": understanding,
        "features": features,
        "claims": claims_analysis,
        "similar_patents": patents,
        "document_comparison": compare_documents(docs),
        "feature_overlap": feature_matrix,
        "improvements": improvements,
        "novelty": novelty,
        "novelty_gap": gaps,
        "inventive_step": inventive,
        "patentability": patentability,
        "overall_indicator": score,
        "public_sources": [
            {"name": "Google Patents", "url": "https://patents.google.com/"},
            {"name": "PatentsView", "url": "https://search.patentsview.org/"},
            {"name": "WIPO PATENTSCOPE", "url": "https://patentscope.wipo.int/"},
            {"name": "EPO Espacenet", "url": "https://worldwide.espacenet.com/"},
            {"name": "J-PlatPat", "url": "https://www.j-platpat.inpit.go.jp/"}
        ]
    }

@router.get("/{invention_id}")
def analyze(invention_id: int, user: User = Depends(current_user), db: Session = Depends(get_db)):
    inv = db.get(Invention, invention_id)
    if not inv or inv.user_id != user.id:
        raise HTTPException(404, "Invention not found")
    if not inv.documents:
        raise HTTPException(400, "Upload at least one document")
    return run_analysis(inv)
