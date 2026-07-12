from sqlalchemy import Column, Integer, String
from database import Base

class HCP(Base):
    __tablename__ = "hcp"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    specialty = Column(String)
    hospital = Column(String)
    city = Column(String)
    email = Column(String)