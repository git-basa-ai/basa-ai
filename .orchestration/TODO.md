# TODO

## Phase 01 - Foundation

### Frontend shell

- [x] Initialize Next.js latest with TypeScript and App Router
- [x] Create the base frontend folders: `app`, `components`, `features`, `lib`, `styles`
- [x] Set up root layout, metadata, and route-group placeholders
- [x] Add a shared auth shell layout for protected areas

### Design system baseline

- [x] Install and configure Tailwind CSS
- [x] Install and configure shadcn/ui
- [x] Define shared design tokens for color, spacing, radius, shadows, and motion
- [x] Define learner-first tokens for a warm child-friendly theme
- [x] Define calmer teacher/coordinator/admin token variants from the same system
- [x] Create base UI primitives for buttons, cards, badges, inputs, dialogs, and sheets

### Backend shell

- [x] Create the FastAPI backend entrypoint and router registration
- [x] Create backend folders for `api`, `core`, `models`, `repositories`, `schemas`, and `services`
- [x] Add a backend settings/config module for environment loading
- [x] Add an initial `/health` endpoint

### Data and environment setup

- [x] Configure MongoDB connection lifecycle and shared client access
- [x] Add frontend and backend `.env.example` files
- [x] Define base environment variables for app URL, API URL, MongoDB, and auth secrets
- [x] Document initial collection names and shared constants

### PWA baseline

- [x] Add `manifest.json` with install metadata
- [x] Add app icons and theme color assets
- [x] Define the initial service worker caching strategy for the app shell
- [x] Add an offline fallback shell/page
- [x] Add an install prompt pattern suitable for tablet/mobile

### Quality and conventions

- [x] Configure linting for frontend and backend
- [x] Configure formatting rules
- [x] Add commit/message conventions
- [x] Add a short setup guide for local development commands

### Phase gate

- [x] Verify the Next.js app boots successfully
- [x] Verify the FastAPI app starts successfully
- [x] Verify lint and format commands run cleanly
- [x] Verify the PWA baseline is installable

## Phase 02 - Auth and Roles

### Auth strategy

- [ ] Choose and document the session/token strategy
- [ ] Define role permissions for learner, teacher, coordinator, and admin
- [ ] Define auth-related environment variables and secret handling

### Backend auth

- [ ] Implement login endpoint
- [ ] Implement current-user endpoint
- [ ] Implement logout and/or refresh flow
- [ ] Add backend role-aware dependencies or middleware
- [ ] Add consistent auth error responses

### Frontend auth

- [ ] Build a mobile-friendly login screen
- [ ] Build loading, error, and invalid-session states for auth
- [ ] Add session bootstrap on app load
- [ ] Add sign-out handling and expired-session recovery

### Route protection

- [ ] Create protected route groups for learner, teacher, coordinator, and admin
- [ ] Add role-aware redirects for invalid route access
- [ ] Protect navigation, layouts, and page entry points by role

### Users and indexes

- [ ] Define the initial user, class, and role collections
- [ ] Add indexes needed for login, class membership, and role lookups
- [ ] Seed or document the minimum local test accounts

### Phase gate

- [ ] Verify each role can access only its own frontend scope
- [ ] Verify protected APIs reject invalid or missing access
- [ ] Verify auth failures are understandable and recoverable

## Phase 03 - Learner Modules

### Learner shell

- [ ] Build the learner dashboard layout
- [ ] Add learner greeting, progress summary, and module launcher sections
- [ ] Create shared learner UI patterns for progress strips, reward badges, and large touch cards

### Phonics and sound detection

- [ ] Build the phonics module landing screen
- [ ] Build the phonics practice flow
- [ ] Connect phonics attempt submission to the backend contract
- [ ] Define loading, success, retry, and offline states for phonics

### Mouth movement guidance

- [ ] Build the articulation intro screen
- [ ] Build the mouth movement guidance flow
- [ ] Add child-friendly step feedback and completion states

### Storytelling

- [ ] Build the storytelling library/list screen
- [ ] Build the storytelling reading/play flow
- [ ] Persist storytelling completion/progress

### Picture dictionary

- [ ] Build the picture dictionary browse/search flow
- [ ] Add media-friendly entry cards for child readers
- [ ] Cache dictionary assets needed for offline reuse

### QR stories

- [ ] Build QR story entry via scan or manual code
- [ ] Build the QR story reading/viewing flow
- [ ] Handle invalid, expired, or missing QR content states

### Progress and rewards

- [ ] Add a rewards/progress feedback layer across learner modules
- [ ] Define the learner progress event shape
- [ ] Persist progress locally and remotely

### Offline learner behavior

- [ ] Add offline caching for learner shell and selected module assets
- [ ] Add a local progress queue for learner events
- [ ] Show visible offline/sync status in learner flows

### Phase gate

- [ ] Deliver at least one fully connected learner module from UI to API to data persistence
- [ ] Verify learner progress is saved online
- [ ] Verify offline fallback is visible and understandable

## Phase 04 - Teacher Workspace

### Teacher shell

- [ ] Build the teacher dashboard landing page
- [ ] Add teacher summary cards for class progress and pending work
- [ ] Create mobile-friendly teacher navigation and filters

### Roster and learner views

- [ ] Build the class roster screen
- [ ] Build the learner profile/progress screen
- [ ] Add loading, empty, and error states for teacher data views

### Content management

- [ ] Build custom modules management flow
- [ ] Build custom stories management flow
- [ ] Build QR stories management flow
- [ ] Add validation for teacher-created content inputs

### Analytics and reporting

- [ ] Build struggled words analytics view
- [ ] Build incomplete modules report view
- [ ] Add report-ready data endpoints for teacher screens
- [ ] Add export/report API integration

### Phase gate

- [ ] Verify teachers can inspect learner progress clearly
- [ ] Verify teachers can create or manage custom content safely
- [ ] Verify teachers can identify struggling learners or words

## Phase 05 - Coordinator Analytics

### Analytics foundation

- [ ] Confirm coordinator metrics are sourced from stable progress logs
- [ ] Define coordinator filters for school, class, date, and role scope
- [ ] Define empty-state rules for sparse or missing data

### Coordinator dashboard

- [ ] Build the coordinator dashboard shell
- [ ] Add top-level KPI summary cards
- [ ] Add mobile-friendly filter and drill-down controls

### Distribution analytics

- [ ] Build teacher distribution analytics
- [ ] Build learner distribution analytics
- [ ] Add school/class breakdown views

### Usage and progress analytics

- [ ] Build feature usage analytics
- [ ] Build progress summary analytics
- [ ] Add charts/tables that degrade cleanly on smaller screens

### Validation

- [ ] Validate report accuracy against source progress logs
- [ ] Verify filters, summaries, and totals remain consistent across views

### Phase gate

- [ ] Verify coordinator metrics are consistent and explainable
- [ ] Verify empty states remain understandable
- [ ] Verify coordinator analytics do not depend on unstable sync data

## Phase 06 - Offline Sync and Hardening

### Sync reliability

- [ ] Finalize the offline queue payload shape and storage strategy
- [ ] Add reconnect retry logic with backoff
- [ ] Add duplicate protection and idempotency handling
- [ ] Add sync reconciliation endpoints and conflict notes
- [ ] Add observable sync status UI for queued, syncing, success, and failed states

### Operational safety

- [ ] Add audit logging for sensitive teacher/admin actions
- [ ] Add error logging for sync failures with debugging metadata
- [ ] Review analytics consistency after retry and reconnect flows

### Performance and accessibility

- [ ] Add performance improvements for low-end mobile devices
- [ ] Review bundle size and heavy asset loading
- [ ] Add accessibility review for learner and teacher flows
- [ ] Verify large touch targets, readable contrast, and keyboard support where applicable

### QA and release prep

- [ ] Add test coverage for core learner, teacher, auth, and sync flows
- [ ] Test desktop, tablet, and mobile widths
- [ ] Test low-bandwidth and offline scenarios
- [ ] Prepare deployment documentation
- [ ] Prepare demo and pilot checklist

### Phase gate

- [ ] Verify offline-generated learner progress survives reconnect
- [ ] Verify repeated retries do not corrupt analytics
- [ ] Verify core release flows pass QA
