"""Smoke tests for Day 1 backend foundation endpoints."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint() -> None:
    response = client.get("/")
    assert response.status_code == 200
    body = response.json()
    assert body["service"] == "AI Student Companion API"
    assert body["health"] == "/api/v1/health"


def test_health_endpoint() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] in {"ok", "degraded"}
    assert "database" in body
    assert "supabase" in body


def test_modules_endpoint() -> None:
    response = client.get("/api/v1/modules")
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 5
    slugs = {item["slug"] for item in body["modules"]}
    assert slugs == {"learning", "content-studio", "communication", "career", "productivity"}


def test_auth_status_endpoint() -> None:
    response = client.get("/api/v1/auth/status")
    assert response.status_code == 200
    assert response.json()["provider"] == "supabase"
