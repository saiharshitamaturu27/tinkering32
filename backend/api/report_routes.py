from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Invention
from ..auth.auth import current_user
from .analysis_routes import run_analysis
from ..reports.generator import generate_report

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.get("/{invention_id}/pdf")
def pdf(invention_id: int, user=Depends(current_user), db: Session = Depends(get_db)):
    inv = db.get(Invention, invention_id)
    if not inv or inv.user_id != user.id:
        raise HTTPException(404, "Invention not found")
    analysis = run_analysis(inv)
    path = generate_report(analysis, f"invention_{invention_id}.pdf")
    return FileResponse(path, media_type="application/pdf", filename=path.name)
