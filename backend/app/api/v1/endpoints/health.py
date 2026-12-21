"""Health and readiness check endpoints."""

from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.core.database import check_database_connection
from app.schemas.health import HealthResponse, ServiceCheck

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Service health and integration status",
)
async def health_check(
    settings: Annotated[Settings, Depends(get_settings)],
) -> HealthResponse:
    """Return live API status along with PostgreSQL and Supabase configuration state."""
    db_status, db_detail = await check_database_connection()

    if settings.supabase_configured:
        supabase_check = ServiceCheck(
            status="configured",
            detail="Supabase URL and anon key are configured.",
        )
    else:
        supabase_check = ServiceCheck(
            status="not_configured",
            detail="Set SUPABASE_URL and SUPABASE_ANON_KEY in backend/.env.",
        )

    overall_status = "degraded" if db_status == "unreachable" else "ok"

    return HealthResponse(
        status=overall_status,
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        timestamp=datetime.now(timezone.utc).isoformat(),
        database=ServiceCheck(status=db_status, detail=db_detail),  # type: ignore[arg-type]
        supabase=supabase_check,
    )
