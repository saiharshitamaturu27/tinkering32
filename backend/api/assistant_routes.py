from fastapi import APIRouter, Depends, HTTPException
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
    inv = db.get(Invention, data.invention_id)
    if not inv or inv.user_id != user.id:
        raise HTTPException(404, "Invention not found")
    analysis = run_analysis(inv)
    return {"answer": answer_question(data.question, analysis)}
