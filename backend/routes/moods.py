from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Mood
from schemas import MoodSchema

router = APIRouter(prefix="/api/moods", tags=["Moods"])


@router.get("", response_model=list[MoodSchema])
def get_moods(db: Session = Depends(get_db)):
    return db.query(Mood).all()
