"""Optional server-side Supabase client helper."""

from typing import Optional

from supabase import Client, create_client

from app.core.config import Settings

_supabase_client: Optional[Client] = None


def get_supabase_client(settings: Settings) -> Optional[Client]:
    """
    Return a lazily initialized Supabase client when credentials are configured.

    Uses SUPABASE_SERVICE_ROLE_KEY strictly on the backend when present; otherwise
    returns None so callers can handle unconfigured environments cleanly.
    """
    global _supabase_client

    if _supabase_client is not None:
        return _supabase_client

    key = settings.supabase_service_role_key or settings.supabase_anon_key
    if not settings.supabase_url or not key:
        return None

    _supabase_client = create_client(settings.supabase_url, key)
    return _supabase_client
