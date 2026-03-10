# BasaAI

Phase 01 establishes the foundation for a child-first literacy PWA using:

- Next.js 16 with App Router and TypeScript
- Tailwind CSS v4 with shadcn-style primitives
- FastAPI as a separate backend service in the repo
- MongoDB connection helpers and health checks
- Installable PWA shell with an offline fallback page

## Project structure

```txt
src/
  app/                 # Next.js route groups and pages
  components/          # shared UI and system shells
  features/            # feature-oriented frontend modules
  lib/                 # shared frontend helpers
  styles/              # design tokens
backend/
  app/
    api/
    core/
    models/
    repositories/
    schemas/
    services/
  tests/
public/
  icons/
```

## Frontend setup

Install dependencies and run the Next.js app:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Backend setup

Create a virtual environment, install the backend requirements, and run the API:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
pnpm dev:backend
```

The API health endpoints are:

- `http://localhost:8000/health`
- `http://localhost:8000/api/v1/health`

Initial Mongo collection names live in `backend/app/core/constants.py`.

## Environment

Copy these examples before running locally:

- `.env.example`
- `backend/.env.example`

## Quality commands

```bash
pnpm lint
pnpm typecheck
pnpm format:check
```

Commit messages follow Conventional Commits via the `commit-msg` hook.

## Phase 01 deliverables included

- mobile-first frontend shell with route groups
- auth shell and protected-area shell placeholders
- shared design tokens and reusable UI primitives
- FastAPI backend foundation with MongoDB helpers
- PWA manifest, service worker registration, install prompt, and offline route

Phase 02 can now build real authentication and role-aware protection on top of this baseline.
