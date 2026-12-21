# Architecture Overview — AI Student Companion

## System Architecture

AI Student Companion uses a clean, decoupled full-stack SaaS architecture with independently runnable frontend and backend services connected over HTTPS/JSON and backed by Supabase (Auth + PostgreSQL).

```mermaid
flowchart LR
  User["Engineering Student (Browser)"] --> Next["Next.js 15 Frontend\nTypeScript + Tailwind + shadcn/ui"]
  Next -->|"Auth (SSR / Browser SDK)"| SupaAuth["Supabase Auth\n(JWT Issuer)"]
  Next -->|"REST /api/v1/* + Bearer JWT"| FastAPI["Python FastAPI Backend\nPydantic v2 + SQLAlchemy Async"]
  FastAPI -->|"Verify JWT (HS256 / JWKS)"| SupaAuth
  FastAPI -->|"asyncpg Pool"| Postgres["Supabase PostgreSQL\n(Row Level Security)"]
```

## Repository Structure

```text
Ai-student-assistant-/
├── frontend/                  # Next.js 15 App Router (TypeScript)
│   ├── public/images/         # Local editorial educational photography
│   └── src/
│       ├── app/               # Landing page, auth routes, dashboard & 5 module routes
│       ├── components/
│       │   ├── auth/          # AuthShell, Supabase-wired AuthForm
│       │   ├── dashboard/     # DashboardShell, ApiStatusCard, FoundationChart, ModuleWorkspace
│       │   ├── landing/       # Navbar, HeroSection, LandingSections
│       │   └── ui/            # shadcn/ui primitives (Button, Card, Badge, Input, etc.)
│       ├── lib/               # API client, Supabase SSR/browser helpers, module metadata
│       └── types/             # Shared TypeScript API contracts
├── backend/                   # Python FastAPI REST API
│   ├── app/
│   │   ├── api/v1/endpoints/  # health.py, auth.py, modules.py
│   │   ├── core/              # config.py, database.py, security.py, supabase_client.py
│   │   ├── schemas/           # Pydantic v2 response models
│   │   └── main.py            # FastAPI factory, CORS, lifespan management
│   └── tests/                 # pytest smoke tests
└── docs/                      # Architecture, schema, and design documentation
```

## Authentication Flow

1. User signs up or signs in on `/register` or `/login` via `@supabase/ssr` / `@supabase/supabase-js`.
2. Supabase issues an access token (JWT).
3. The frontend sends `Authorization: Bearer <access_token>` to protected FastAPI endpoints such as `GET /api/v1/auth/me`.
4. FastAPI verifies the token in `app/core/security.py` using either:
   - `SUPABASE_JWT_SECRET` (HS256 legacy secret), or
   - Supabase JWKS (`{SUPABASE_URL}/auth/v1/.well-known/jwks.json`) for asymmetric keys (RS256/ES256).
5. Unconfigured environments return honest HTTP `503` / `not_configured` states rather than faking authentication.

## API v1 Endpoints (Day 1 Foundation)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Service metadata and links to docs/health |
| `GET` | `/api/v1/health` | Public | Live API, PostgreSQL, and Supabase config health |
| `GET` | `/api/v1/modules` | Public | Static catalog of the 5 planned platform modules |
| `GET` | `/api/v1/auth/status` | Public | Backend JWT verification configuration check |
| `GET` | `/api/v1/auth/me` | Bearer JWT | Verifies token and returns authenticated user claims |

## Phased Rollout Plan

- **Day 1 (Current):** Foundation, landing page design, auth wiring, dashboard shell, API connectivity.
- **Day 2:** AI Learning Assistant (domain models, syllabus Q&A, AI service layer).
- **Day 3:** AI Content Studio (reports, notes, slide outlines).
- **Day 4:** English Communication Coach (writing feedback, speaking prompts).
- **Day 5:** AI Career Assistant (resume review, interview practice).
- **Day 6:** Student Productivity Hub (tasks, deadlines, study scheduling).
