import os
import uuid
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from ..database import get_db, SessionLocal
from ..models import User
from .security import hash_password, verify_password, create_token, decode_token

bearer = HTTPBearer(auto_error=False)
ADMIN_SECRET_KEY = os.getenv("PATENT_ADMIN_KEY", "ADMIN2026")

def signup(
    name: str,
    email: str,
    password: str,
    role: str = "user",
    admin_code: str = None,
    organization: str = "",
    auth_provider: str = "local",
    db: Session = None,
):
    close_db = False
    if db is None:
        db = SessionLocal()
        close_db = True
    try:
        norm_email = email.lower().strip()
        norm_role = role.lower().strip() if role else "user"

        if norm_role == "admin":
            if not admin_code or admin_code.strip() != ADMIN_SECRET_KEY:
                raise ValueError(
                    f"Invalid Admin Security Passcode. For demo access, use: {ADMIN_SECRET_KEY}"
                )

        existing = db.query(User).filter(User.email == norm_email).first()
        if existing:
            raise ValueError("Email already registered. Please sign in.")
        
        user = User(
            name=name.strip(),
            email=norm_email,
            password_hash=hash_password(password),
            role=norm_role,
            auth_provider=auth_provider,
            organization=organization or ""
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        
        token = create_token(user.id, role=user.role, email=user.email)
        return {
            "token": token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role,
                "auth_provider": user.auth_provider,
                "organization": user.organization
            }
        }
    finally:
        if close_db:
            db.close()

def login(email: str, password: str, role: str = None, db: Session = None):
    close_db = False
    if db is None:
        db = SessionLocal()
        close_db = True
    try:
        norm_email = email.lower().strip()
        user = db.query(User).filter(User.email == norm_email).first()
        if not user or not verify_password(password, user.password_hash):
            raise ValueError("Invalid email or password")
        
        # If user explicitly logged in through admin portal, check permission
        if role and role.lower() == "admin" and user.role != "admin":
            raise ValueError("Access Denied: This account does not possess Patent Office Admin privileges.")
        
        token = create_token(user.id, role=user.role or "user", email=user.email)
        return {
            "token": token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role or "user",
                "auth_provider": user.auth_provider or "local",
                "organization": user.organization or ""
            }
        }
    finally:
        if close_db:
            db.close()

def social_auth(provider: str, email: str, name: str, role: str = "user", avatar_url: str = None, organization: str = "", db: Session = None):
    """
    Handles authentication via Google, GitHub, or LinkedIn.
    If the user already exists, logs them in.
    If new, auto-provisions their account with selected role.
    """
    close_db = False
    if db is None:
        db = SessionLocal()
        close_db = True
    try:
        norm_email = email.lower().strip()
        norm_provider = provider.lower().strip()
        norm_role = role.lower().strip() if role else "user"

        user = db.query(User).filter(User.email == norm_email).first()
        if not user:
            # Generate random password hash for social login
            random_pw = uuid.uuid4().hex + uuid.uuid4().hex
            user = User(
                name=name.strip() if name and name.strip() else norm_email.split("@")[0].capitalize(),
                email=norm_email,
                password_hash=hash_password(random_pw),
                role=norm_role,
                auth_provider=norm_provider,
                organization=organization.strip() if organization else ""
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        else:
            # Update provider tag and name if updated
            if name and name.strip() and user.name != name.strip():
                user.name = name.strip()
            if organization and organization.strip() and not user.organization:
                user.organization = organization.strip()
            if user.auth_provider == "local" or not user.auth_provider:
                user.auth_provider = norm_provider
            db.commit()

        token = create_token(user.id, role=user.role or "user", email=user.email)
        return {
            "token": token,
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role or "user",
                "auth_provider": user.auth_provider,
                "organization": user.organization or ""
            }
        }
    finally:
        if close_db:
            db.close()

def current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer),
    db: Session = Depends(get_db),
):
    if not credentials:
        raise HTTPException(status_code=401, detail="Authentication required")
    try:
        user_id = decode_token(credentials.credentials)
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

def admin_required(
    user: User = Depends(current_user),
):
    if (user.role or "").lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Access forbidden: Requires Patent Office Admin credentials."
        )
    return user

def optional_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer),
    db: Session = Depends(get_db),
):
    if not credentials:
        return None
    try:
        user_id = decode_token(credentials.credentials)
        return db.get(User, user_id)
    except Exception:
        return None
