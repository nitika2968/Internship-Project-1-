from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Language
from schemas import LanguageSchema

router = APIRouter(prefix="/api/languages", tags=["Languages"])


@router.get("", response_model=list[LanguageSchema])
def get_languages(db: Session = Depends(get_db)):
    return db.query(Language).all()
