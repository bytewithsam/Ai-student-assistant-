"""Health check response schemas."""

from typing import Literal, Optional

from pydantic import BaseModel


class ServiceCheck(BaseModel):
    status: Literal["connected", "configured", "not_configured", "unreachable"]
    detail: Optional[str] = None


class HealthResponse(BaseModel):
    status: Literal["ok", "degraded"]
    service: str
    version: str
    environment: str
    timestamp: str
    database: ServiceCheck
    supabase: ServiceCheck
