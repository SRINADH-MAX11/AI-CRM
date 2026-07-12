from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

# Database
from database import Base, engine, get_db

# HCP
import schemas
import crud

# Interaction
import interaction_schema
import interaction_crud

# Routers
from meeting_api import router as meeting_router
from chat_api import router as chat_router

# Create Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI CRM API",
    description="AI-First CRM for Healthcare Professionals",
    version="1.0.0"
)

# Register Routers
app.include_router(meeting_router)
app.include_router(chat_router)

# ==========================================
# CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# HOME
# ==========================================

@app.get("/")
def home():
    return {
        "message": "AI CRM Backend Running Successfully"
    }

# ==========================================
# HCP APIs
# ==========================================

@app.post("/hcp")
def create_hcp(
    hcp: schemas.HCPCreate,
    db: Session = Depends(get_db)
):
    return crud.create_hcp(db, hcp)


@app.get("/hcp")
def get_hcps(
    db: Session = Depends(get_db)
):
    return crud.get_hcps(db)


@app.get("/hcp/search/{doctor_name}")
def search_hcp(
    doctor_name: str,
    db: Session = Depends(get_db)
):
    return crud.search_hcp(db, doctor_name)


@app.get("/hcp/{hcp_id}")
def get_hcp(
    hcp_id: int,
    db: Session = Depends(get_db)
):

    hcp = crud.get_hcp(db, hcp_id)

    if hcp is None:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return hcp


@app.delete("/hcp/{hcp_id}")
def delete_hcp(
    hcp_id: int,
    db: Session = Depends(get_db)
):

    hcp = crud.delete_hcp(db, hcp_id)

    if hcp is None:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return {
        "message": "HCP deleted successfully"
    }

# ==========================================
# Interaction APIs
# ==========================================

@app.post("/interaction")
def create_interaction(
    interaction: interaction_schema.InteractionCreate,
    db: Session = Depends(get_db)
):
    return interaction_crud.create_interaction(db, interaction)


@app.get("/interaction")
def get_interactions(
    db: Session = Depends(get_db)
):
    return interaction_crud.get_interactions(db)


@app.put("/interaction/{interaction_id}")
def edit_interaction(
    interaction_id: int,
    interaction: interaction_schema.InteractionUpdate,
    db: Session = Depends(get_db)
):

    updated = interaction_crud.edit_interaction(
        db=db,
        interaction_id=interaction_id,
        data=interaction,
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    return updated