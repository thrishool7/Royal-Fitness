from sqlalchemy import Column, Integer, String
from app.database import Base

class Member(Base):

    __tablename__ = "members"

    id = Column(Integer, primary_key=True, index=True)

    fullname = Column(String)
    email = Column(String)
    phone = Column(String)
    age = Column(Integer)
    gender = Column(String)
    plan = Column(String)

    payment_status = Column(String, default="Pending")

    payment_image = Column(String, nullable=True)
    