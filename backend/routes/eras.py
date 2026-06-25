from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Era
from schemas import EraSchema

router = APIRouter(prefix="/api/eras", tags=["Eras"])


@router.get("", response_model=list[EraSchema])
def get_eras(db: Session = Depends(get_db)):
    return db.query(Era).all()
