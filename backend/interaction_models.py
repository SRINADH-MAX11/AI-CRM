from sqlalchemy import Column, Integer, String
from database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    doctor = Column(String)
    hospital = Column(String)
    date = Column(String)
    discussion = Column(String)
    summary = Column(String)