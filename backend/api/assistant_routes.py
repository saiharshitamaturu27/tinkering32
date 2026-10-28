from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Invention
from ..schemas import AssistantRequest
from ..auth.auth import current_user
from .analysis_routes import run_analysis
from ..ai.assistant import answer_question

router = APIRouter(prefix="/assistant", tags=["AI Assistant"])

@router.post("/ask")
def ask(data: AssistantRequest, user=Depends(current_user), db: Session = Depends(get_db)):
    analysis = {}
    if data.invention_id:
        inv = db.get(Invention, data.invention_id)
        if inv and inv.user_id == user.id:
            try:
                analysis = run_analysis(inv)
            except Exception:
                analysis = {}
    else:
        # Fallback to the user's most recent invention disclosure if available
        inv = db.query(Invention).filter(Invention.user_id == user.id).order_by(Invention.id.desc()).first()
        if inv:
            try:
                analysis = run_analysis(inv)
            except Exception:
                analysis = {}

    return {"answer": answer_question(data.question, analysis)}
