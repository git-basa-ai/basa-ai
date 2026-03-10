# Architecture

## 1. Product Architecture Summary

The platform is a **web-based literacy intervention system** delivered as a **PWA**. It combines:

- a **Next.js client** for learner, teacher, coordinator, and admin interfaces
- a **FastAPI backend** for business logic, analytics, authentication, and data synchronization
- a **MongoDB database** for content, users, learner progress, analytics, and teacher-created materials

## 2. Architectural Style

### Frontend

- App Router-based Next.js application
- feature-based module boundaries
- responsive and installable PWA
- offline-capable client storage for selected learner activities
- service worker driven asset and API caching

### Backend

- layered FastAPI structure:
  - routers
  - schemas
  - services
  - repositories
  - models
- REST-first API contracts
- analytics and synchronization endpoints
- explicit role-based authorization

## 3. Core Frontend Modules

### Public / Shared

- landing page
- auth screens
- onboarding
- offline notice
- install app prompt

### Learner

- child dashboard
- module launcher
- storytelling flow
- phonics exercises
- mouth/articulation exercises
- picture dictionary
- QR story scanner/viewer
- progress and rewards view

### Teacher

- dashboard
- class roster
- student profile
- custom module management
- custom story management
- QR story management
- struggled words analytics
- incomplete modules view
- downloadable reports

### Coordinator

- institution dashboard
- teacher distribution
- learner distribution
- feature usage analytics
- progress summaries

### Admin

- user management
- school/class setup
- access governance
- audit and content moderation

## 4. Backend Domains

### Auth Domain

- login
- role resolution
- session/token lifecycle
- protected access

### User Domain

- learner
- teacher
- coordinator
- admin

### Learning Content Domain

- phonics modules
- storytelling content
- QR stories
- picture dictionary items
- custom teacher-generated content

### Progress Domain

- learner attempts
- level completion
- struggled words
- historical progress
- mastery state
- reader-improvement milestones

### Analytics Domain

- class-level summaries
- teacher dashboards
- coordinator rollups
- module usage distribution
- time-on-task metrics

### Offline Sync Domain

- queued local activity submissions
- conflict-safe merging
- retry and reconciliation rules

## 5. MongoDB Collections

- users
- learners
- teachers
- coordinators
- admins
- classes
- phonics_modules
- phonics_words
- storytelling_stories
- storytelling_results
- qr_stories
- picture_dictionary_entries
- progress_logs
- struggled_words
- historical_progress
- improvement_milestones
- offline_sync_queue
- audit_logs

## 6. API Boundary

The frontend never contains critical educational analytics logic. The backend owns:

- scoring rules
- progress aggregation
- reporting
- analytics calculations
- sync reconciliation
- role-aware data access

## 7. PWA + Offline Strategy

### Offline-capable areas

- shell/UI loading
- previously cached learner modules
- picture dictionary
- selected storytelling assets
- queued session progress
- offline status indicators

### Online-required or online-preferred areas

- fresh analytics dashboards
- report generation
- teacher-created content publishing
- coordinator-wide summaries
- authentication refresh
- QR story library updates

### Sync Rules

- learner activity can be recorded offline
- progress is queued locally
- once online, queued events are sent to sync endpoints
- backend resolves duplicates using event id + learner id + timestamp
- latest valid event wins, but historical attempts are preserved where possible

## 8. Security Notes

- role-based route guards in frontend and backend
- secure token handling
- least-privilege access
- protected learner identifiers
- validated uploads and QR-linked content
- audit logging for sensitive teacher/admin actions

## 9. Non-Functional Priorities

1. usability for children
2. reliability in low-connectivity schools
3. performance on modest mobile devices
4. maintainability for research iteration
5. scalability for multi-language ASEAN expansion

## 10. Architectural Constraints

- avoid premature microservices
- keep frontend components reusable but not overabstracted
- prefer clear APIs over hidden coupling
- optimize for school deployment realities, not only ideal connectivity
