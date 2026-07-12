from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter()

@router.post("/interaction")
def create(interaction: schemas.InteractionCreate,
           db: Session = Depends(get_db)):
    return crud.create_interaction(db, interaction)

@router.get("/interaction")
def read(db: Session = Depends(get_db)):
    return crud.get_interactions(db)