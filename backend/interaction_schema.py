from pydantic import BaseModel


class InteractionCreate(BaseModel):
    doctor: str
    hospital: str
    date: str
    discussion: str


class InteractionUpdate(BaseModel):
    doctor: str
    hospital: str
    date: str
    discussion: str


class InteractionResponse(InteractionCreate):
    id: int
    summary: str | None = None

    class Config:
        from_attributes = True