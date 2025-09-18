# from pydantic import BaseModel
# from typing import Optional

# class ApplicationSchema(BaseModel):
#     name: str
#     email: str
#     phone: str
#     resume: str
#     cover_letter: Optional[str] = None

# class ApplicationResponseSchema(BaseModel):
#     id: int
#     name: str
#     email: str
#     phone: str
#     resume: str
#     cover_letter: Optional[str] = None
#     status: str
#     created_at: str
#     updated_at: str

# class ErrorSchema(BaseModel):
#     detail: str