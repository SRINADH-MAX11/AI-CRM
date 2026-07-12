from pydantic import BaseModel


# ==========================================
# Base Schema
# ==========================================

class HCPBase(BaseModel):
    name: str
    specialty: str
    hospital: str
    city: str
    email: str


# ==========================================
# Create HCP
# ==========================================

class HCPCreate(HCPBase):
    pass


# ==========================================
# Response Schema
# ==========================================

class HCP(HCPBase):
    id: int

    class Config:
        from_attributes = True