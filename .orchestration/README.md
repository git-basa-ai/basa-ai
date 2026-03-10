# ASEAN FutureEd AI Orchestration

## Project Overview

This orchestration layer is for **BasaAI / ASEAN FutureEd AI**, a child-focused literacy web application for early-grade learners. The product modernizes the original mobile-learning concept into a **web-first Progressive Web App (PWA)** using **Next.js (latest, App Router, TypeScript)** on the frontend and **FastAPI + MongoDB** on the backend.

The system is designed around the core educational outcomes described in the project paper:

- phonetic learning and pronunciation support
- articulation and mouth-movement guided activities
- storytelling and QR-based reading activities
- teacher analytics and learner progress tracking
- offline-assisted access for low-connectivity environments
- secure role-based access for learners, teachers, coordinators, and administrators

## Primary Product Goal

Deliver a scalable literacy platform for ASEAN early learners that is:

- child-friendly
- teacher-informed
- offline-aware
- analytics-enabled
- maintainable for future multi-language expansion

## Target Users

- **Learners**: early-grade children using phonics, guided speech, storytelling, and picture-based reading modules
- **Teachers**: create, monitor, assign, and review learner progress
- **Coordinators**: monitor school/classroom-wide analytics
- **Administrators**: manage platform-wide configuration, security, and user governance

## Recommended Monorepo Structure

```txt
root/
├─ app/                      # Next.js App Router
├─ components/               # shared UI components
├─ features/                 # feature-based frontend modules
├─ lib/                      # shared client utilities
├─ public/                   # static assets, icons, PWA assets
├─ styles/                   # global styles and theme tokens
├─ backend/
│  ├─ app/
│  │  ├─ api/
│  │  ├─ core/
│  │  ├─ models/
│  │  ├─ repositories/
│  │  ├─ schemas/
│  │  ├─ services/
│  │  └─ main.py
│  ├─ tests/
│  └─ requirements.txt
├─ .orchestration/
│  ├─ agents/
│  ├─ phases/
│  ├─ skills/
│  ├─ ARCHITECTURE.md
│  ├─ README.md
│  ├─ RULES.md
│  └─ TODO.md
└─ package.json
```

## Technology Decisions

### Frontend

- Next.js latest
- TypeScript
- App Router
- PWA support
- IndexedDB / Cache Storage for offline-first UX
- Tailwind CSS
- shadcn/ui as the component baseline
- feature-sliced frontend organization

### Backend

- FastAPI
- MongoDB
- role-based APIs
- analytics-ready schemas
- sync endpoints for offline progress submission

## Functional Domains

1. **Authentication & Roles**
2. **Learner Dashboard**
3. **Phonics / Sound Detection**
4. **Mouth Movement / Articulation Guidance**
5. **Storytelling**
6. **Picture Dictionary**
7. **QR Stories**
8. **Teacher Content Management**
9. **Teacher Analytics**
10. **Coordinator Reports**
11. **Offline Sync & PWA**
12. **Admin Governance**

## Delivery Principle

This orchestration should be executed in **vertical slices**:

- one user-visible feature at a time
- complete from UI to API to data model to QA
- no unfinished cross-cutting complexity before first usable release

## Success Criteria

- installable PWA
- core learner flows usable on tablet/mobile
- offline-safe learning sessions
- teacher-facing dashboards functional
- secure learner progress storage
- clean separation between frontend and backend responsibilities
