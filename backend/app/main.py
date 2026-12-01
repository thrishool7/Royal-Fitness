from fastapi import FastAPI, Depends, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import shutil
import os

from app.database import engine, Base, SessionLocal
from app.models import Member
from app.schemas import MemberCreate
from fastapi.staticfiles import StaticFiles
Base.metadata.create_all(bind=engine)

app = FastAPI()

os.makedirs("uploads", exist_ok=True)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/member")
def register_member(member: MemberCreate, db: Session = Depends(get_db)):

    new_member = Member(
        fullname=member.fullname,
        email=member.email,
        phone=member.phone,
        age=member.age,
        gender=member.gender,
        plan=member.plan,
        payment_status="Pending"
    )

    db.add(new_member)
    db.commit()
    db.refresh(new_member)

    return {
        "message": "Member Registered Successfully",
        "member_id": new_member.id,
        "payment_status": new_member.payment_status
    }

@app.post("/upload-payment")
async def upload_payment(
    member_id: int = Form(...),
    payment_image: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    upload_folder = "uploads"

    os.makedirs(upload_folder, exist_ok=True)

    filename = f"{member_id}_{payment_image.filename}"

    filepath = os.path.join(upload_folder, filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(payment_image.file, buffer)

    member = db.query(Member).filter(Member.id == member_id).first()

    if member is None:
        return {"message": "Member not found"}

    member.payment_image = filename

    db.commit()

    return {
        "message": "Payment Screenshot Uploaded Successfully"
    }

@app.get("/members")
def get_members(db: Session = Depends(get_db)):
    members = db.query(Member).all()
    return members

@app.put("/approve-payment/{member_id}")
def approve_payment(member_id: int, db: Session = Depends(get_db)):

    member = db.query(Member).filter(Member.id == member_id).first()

    if member is None:
        return {"message": "Member not found"}

    member.payment_status = "Paid"

    db.commit()

    return {
        "message": "Payment Approved Successfully"
    }
