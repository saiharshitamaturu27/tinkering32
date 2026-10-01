from fastapi import APIRouter, HTTPException, Depends
from backend.schemas import SignupRequest, LoginRequest, SocialAuthRequest
from backend.auth.auth import signup, login, social_auth, current_user, admin_required
from backend.models import User

router = APIRouter(
    prefix="/auth",
    tags=["Authentication & Roles"]
)

@router.post("/signup")
def signup_route(data: SignupRequest):
    try:
        user_session = signup(
            name=data.name,
            email=data.email,
            password=data.password,
            role=data.role or "user",
            admin_code=data.admin_code,
            organization=data.organization or "",
        )
        return user_session
    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc)
        )

@router.post("/login")
def login_route(data: LoginRequest):
    try:
        user_session = login(
            email=data.email,
            password=data.password,
            role=data.role
        )
        return user_session
    except ValueError as exc:
        raise HTTPException(
            status_code=401,
            detail=str(exc)
        )

@router.post("/oauth/social")
def social_login_route(data: SocialAuthRequest):
    """
    Unified OAuth handler for Google, GitHub, and LinkedIn authentication.
    """
    try:
        if data.provider.lower() not in ["google", "github", "linkedin"]:
            raise ValueError(f"Unsupported auth provider: {data.provider}")

        user_session = social_auth(
            provider=data.provider,
            email=data.email,
            name=data.name,
            role=data.role or "user",
            avatar_url=data.avatar_url,
            organization=getattr(data, "organization", "") or ""
        )
        return user_session
    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc)
        )

@router.get("/me")
def get_current_user_profile(user: User = Depends(current_user)):
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role,
        "auth_provider": user.auth_provider,
        "organization": user.organization or ""
    }

@router.get("/admin/verify")
def verify_admin_status(user: User = Depends(admin_required)):
    return {
        "verified": True,
        "role": user.role,
        "user": user.name,
        "message": "Patent Office Administrator clearance confirmed."
    }

@router.get("/providers")
def get_supported_providers():
    return {
        "providers": [
            {
                "id": "google",
                "name": "Google",
                "icon": "google",
                "enabled": True,
                "scope": ["profile", "email"]
            },
            {
                "id": "github",
                "name": "GitHub",
                "icon": "github",
                "enabled": True,
                "scope": ["read:user", "user:email"]
            },
            {
                "id": "linkedin",
                "name": "LinkedIn",
                "icon": "linkedin",
                "enabled": True,
                "scope": ["r_liteprofile", "r_emailaddress"]
            }
        ],
        "default_admin_code_hint": "ADMIN2026"
    }