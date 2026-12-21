"""Aggregated API v1 router."""

from fastapi import APIRouter

from app.api.v1.endpoints import auth, health, modules

api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(auth.router)
api_router.include_router(modules.router)
