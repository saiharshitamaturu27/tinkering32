from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), default="user")  # 'user' | 'admin'
    auth_provider = Column(String(50), default="local")  # 'local' | 'google' | 'github' | 'linkedin'
    organization = Column(String(120), default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    inventions = relationship("Invention", back_populates="user", cascade="all, delete-orphan")

class Invention(Base):
    __tablename__ = "inventions"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="inventions")
    documents = relationship("Document", back_populates="invention", cascade="all, delete-orphan")

class Document(Base):
    __tablename__ = "documents"
    id = Column(Integer, primary_key=True)
    invention_id = Column(Integer, ForeignKey("inventions.id"), nullable=False)
    filename = Column(String(255), nullable=False)
    path = Column(String(500), nullable=False)
    text = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    invention = relationship("Invention", back_populates="documents")
