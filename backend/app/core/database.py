"""PostgreSQL (Supabase) database engine and session management."""

from collections.abc import AsyncGenerator
import logging
from typing import Optional

from sqlalchemy import text
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

from app.core.config import Settings

logger = logging.getLogger(__name__)


class Base(DeclarativeBase):
    """Declarative base class for future ORM models."""


_engine: Optional[AsyncEngine] = None
_session_factory: Optional[async_sessionmaker[AsyncSession]] = None


def init_database(settings: Settings) -> None:
    """Initialize the async SQLAlchemy engine if DATABASE_URL is configured."""
    global _engine, _session_factory

    if not settings.database_configured:
        logger.info("DATABASE_URL is not configured. Running without an active PostgreSQL pool.")
        return

    _engine = create_async_engine(
        settings.normalized_database_url,
        pool_size=settings.database_pool_size,
        max_overflow=settings.database_max_overflow,
        pool_pre_ping=True,
        echo=settings.debug and settings.environment == "development",
    )
    _session_factory = async_sessionmaker(
        bind=_engine,
        class_=AsyncSession,
        expire_on_commit=False,
    )
    logger.info("PostgreSQL async engine initialized.")


async def close_database() -> None:
    """Dispose the database engine cleanly on shutdown."""
    global _engine, _session_factory
    if _engine is not None:
        await _engine.dispose()
        _engine = None
        _session_factory = None
        logger.info("PostgreSQL async engine disposed.")


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI dependency yielding an async database session."""
    if _session_factory is None:
        raise RuntimeError(
            "Database is not configured. Set DATABASE_URL in backend/.env to enable PostgreSQL access."
        )
    async with _session_factory() as session:
        yield session


async def check_database_connection() -> tuple[str, Optional[str]]:
    """
    Verify live PostgreSQL connectivity without masking errors.

    Returns a tuple of (status, detail) where status is one of:
    'connected', 'not_configured', or 'unreachable'.
    """
    if _engine is None:
        return "not_configured", "DATABASE_URL is not set."

    try:
        async with _engine.connect() as connection:
            await connection.execute(text("SELECT 1"))
        return "connected", "PostgreSQL connection verified."
    except Exception as exc:  # pragma: no cover - requires live DB failure
        logger.warning("Database connectivity check failed: %s", exc)
        return "unreachable", "Could not connect to PostgreSQL. Verify DATABASE_URL and network access."
