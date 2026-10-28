from typing import Optional
from pydantic import BaseModel, EmailStr, Field

class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)
    role: Optional[str] = "user"  # "user" | "admin"
    admin_code: Optional[str] = None
    organization: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    role: Optional[str] = None  # "user" | "admin"

class SocialAuthRequest(BaseModel):
    provider: str  # "google" | "github" | "linkedin"
    email: EmailStr
    name: str
    role: Optional[str] = "user"
    avatar_url: Optional[str] = None
    organization: Optional[str] = None

class InventionCreate(BaseModel):
    title: str = Field(min_length=2, max_length=255)
    description: str = ""

class AssistantRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    invention_id: Optional[int] = None
