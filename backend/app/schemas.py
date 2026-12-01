from pydantic import BaseModel

class MemberCreate(BaseModel):
    fullname: str
    email: str
    phone: str
    age: int
    gender: str
    plan: str

class MemberResponse(MemberCreate):
    id: int
    payment_status: str

    class Config:
        from_attributes = True

