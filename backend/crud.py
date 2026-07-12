from sqlalchemy.orm import Session
import models
import schemas


# ==========================================
# Create HCP
# ==========================================

def create_hcp(db: Session, hcp: schemas.HCPCreate):

    db_hcp = models.HCP(
        name=hcp.name,
        specialty=hcp.specialty,
        hospital=hcp.hospital,
        city=hcp.city,
        email=hcp.email,
    )

    db.add(db_hcp)
    db.commit()
    db.refresh(db_hcp)

    return db_hcp


# ==========================================
# Get All HCPs
# ==========================================

def get_hcps(db: Session):
    return db.query(models.HCP).all()


# ==========================================
# Get HCP By ID
# ==========================================

def get_hcp(db: Session, hcp_id: int):
    return (
        db.query(models.HCP)
        .filter(models.HCP.id == hcp_id)
        .first()
    )


# ==========================================
# Search HCP By Name
# ==========================================

def search_hcp(db: Session, doctor_name: str):

    return (
        db.query(models.HCP)
        .filter(models.HCP.name.ilike(f"%{doctor_name}%"))
        .all()
    )


# ==========================================
# Delete HCP
# ==========================================

def delete_hcp(db: Session, hcp_id: int):

    hcp = (
        db.query(models.HCP)
        .filter(models.HCP.id == hcp_id)
        .first()
    )

    if hcp:
        db.delete(hcp)
        db.commit()

    return hcp