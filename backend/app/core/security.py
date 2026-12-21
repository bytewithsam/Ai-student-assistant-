"""Supabase authentication client wrapper and JWT verification dependency."""

from functools import lru_cache
import logging
from typing import Annotated, Any, Optional

import jwt
from jwt import PyJWKClient
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel

from app.core.config import Settings, get_settings

logger = logging.getLogger(__name__)

bearer_scheme = HTTPBearer(auto_error=False)


class AuthenticatedUser(BaseModel):
    """Claims extracted from a verified Supabase Auth JWT."""

    id: str
    email: Optional[str] = None
    role: Optional[str] = None
    app_metadata: dict[str, Any] = {}
    user_metadata: dict[str, Any] = {}


@lru_cache
def _get_jwks_client(supabase_url: str) -> PyJWKClient:
    jwks_url = f"{supabase_url.rstrip('/')}/auth/v1/.well-known/jwks.json"
    return PyJWKClient(jwks_url, cache_keys=True)


def decode_supabase_jwt(token: str, settings: Settings) -> dict[str, Any]:
    """
    Verify and decode a Supabase Auth access token.

    Supports both:
    - Legacy HS256 JWT secret verification (SUPABASE_JWT_SECRET)
    - Asymmetric JWKS verification (RS256/ES256) via SUPABASE_URL
    """
    if not settings.supabase_auth_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Supabase authentication is not configured on the backend.",
        )

    header = jwt.get_unverified_header(token)
    algorithm = header.get("alg", "HS256")
    audience = settings.supabase_jwt_audience

    if algorithm.startswith("HS"):
        if not settings.supabase_jwt_secret:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="HS256 token received, but SUPABASE_JWT_SECRET is not configured.",
            )
        return jwt.decode(
            token,
            settings.supabase_jwt_secret,
            algorithms=[algorithm],
            audience=audience,
        )

    if not settings.supabase_url:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Asymmetric token received, but SUPABASE_URL is not configured for JWKS verification.",
        )

    jwks_client = _get_jwks_client(settings.supabase_url)
    signing_key = jwks_client.get_signing_key_from_jwt(token)
    return jwt.decode(
        token,
        signing_key.key,
        algorithms=[algorithm],
        audience=audience,
        issuer=f"{settings.supabase_url.rstrip('/')}/auth/v1",
    )


async def get_current_user(
    credentials: Annotated[Optional[HTTPAuthorizationCredentials], Depends(bearer_scheme)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> AuthenticatedUser:
    """Require and validate a Supabase Bearer token."""
    if not settings.supabase_auth_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Supabase authentication is not configured. Set SUPABASE_URL or SUPABASE_JWT_SECRET.",
        )

    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Provide a valid Bearer access token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        payload = decode_supabase_jwt(credentials.credentials, settings)
    except HTTPException:
        raise
    except jwt.ExpiredSignatureError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Access token has expired.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except jwt.InvalidTokenError as exc:
        logger.debug("Invalid JWT received: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid access token.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc

    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token payload is missing the subject claim.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return AuthenticatedUser(
        id=str(user_id),
        email=payload.get("email"),
        role=payload.get("role"),
        app_metadata=payload.get("app_metadata") or {},
        user_metadata=payload.get("user_metadata") or {},
    )
