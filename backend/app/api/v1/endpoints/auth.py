"""Authentication verification endpoints."""

from typing import Annotated

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.core.security import AuthenticatedUser, get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.get(
    "/status",
    summary="Authentication provider configuration status",
)
async def auth_status(settings: Annotated[Settings, Depends(get_settings)]) -> dict[str, object]:
    """Expose whether backend Supabase JWT verification is configured."""
    return {
        "provider": "supabase",
        "configured": settings.supabase_auth_configured,
        "jwt_secret_configured": bool(settings.supabase_jwt_secret),
        "jwks_configured": bool(settings.supabase_url),
        "audience": settings.supabase_jwt_audience,
    }


@router.get(
    "/me",
    response_model=AuthenticatedUser,
    summary="Verify Bearer JWT and return current user claims",
)
async def read_current_user(
    current_user: Annotated[AuthenticatedUser, Depends(get_current_user)],
) -> AuthenticatedUser:
    """Protected endpoint confirming end-to-end Supabase Auth verification."""
    return current_user
