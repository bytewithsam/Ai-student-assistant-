# AI Student Companion

A production-oriented SaaS platform for engineering students combining five focused modules inside one unified workspace:

- **AI Learning Assistant** — Syllabus-aligned explanations, problem breakdowns, and structured revision
- **AI Content Studio** — Lab reports, technical documentation, study briefs, and presentation outlines
- **English Communication Coach** — Academic writing clarity, technical vocabulary, and viva/seminar practice
- **AI Career Assistant** — Resume review workspace, project impact drafting, and interview preparation
- **Student Productivity Hub** — Assignment tracking, semester milestones, and focused study planning

> **Status:** Day 1 Foundation Complete. Full AI module logic is intentionally deferred pending approval to start Day 2.

---

## Project Structure

```text
Ai-student-assistant-/
├── frontend/                  # Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
├── backend/                   # Python FastAPI + Pydantic v2 + SQLAlchemy Async + Supabase Auth
├── docs/                      # Architecture, database schema SQL, and design system docs
└── README.md
```

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15, React 19, TypeScript (strict), Tailwind CSS v3.4, shadcn/ui, Lucide Icons, Recharts |
| Backend | Python 3.13, FastAPI, Uvicorn, Pydantic v2, pydantic-settings |
| Database | PostgreSQL via Supabase (`SQLAlchemy` async + `asyncpg`) |
| Authentication | Supabase Auth (`@supabase/ssr`, `@supabase/supabase-js`, backend `PyJWT` HS256 & JWKS) |
| Testing | `pytest` (backend), TypeScript typecheck + ESLint + production build (frontend) |

---

## Prerequisites

- **Node.js** 20+ (verified with v22.21.0) and **npm**
- **Python** 3.11+ (verified with 3.13.1)
- A **Supabase** project (optional for Day 1 startup; required for live authentication and PostgreSQL persistence)

---

## Setup & Running Locally

Frontend and backend run independently in two separate terminals.

### 1. Backend (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Start the API server:

```powershell
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Verify:
- Health endpoint: `http://localhost:8000/api/v1/health`
- Interactive OpenAPI docs: `http://localhost:8000/docs`
- Modules catalog: `http://localhost:8000/api/v1/modules`

Run backend tests:

```powershell
pytest
```

### 2. Frontend (Next.js)

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
```

Start the development server:

```powershell
npm run dev
```

Open:
- Landing Page: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Register: `http://localhost:3000/register`
- Student Dashboard: `http://localhost:3000/dashboard`

---

## Environment Variables

Copy the example templates and never commit `.env` or `.env.local` files.

- **Frontend** (`frontend/.env.example` -> `frontend/.env.local`):
  - `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`)
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Backend** (`backend/.env.example` -> `backend/.env`):
  - `CORS_ORIGINS` (default `http://localhost:3000,http://127.0.0.1:3000`)
  - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`
  - `DATABASE_URL` (use `postgresql+asyncpg://...` format; `postgres://` and `postgresql://` are auto-normalized)

> Never place `SUPABASE_SERVICE_ROLE_KEY` or database credentials in the frontend.

---

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Database Schema Blueprint](docs/database-schema.md)
- [Design System](docs/design-system.md)
