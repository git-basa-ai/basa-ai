# Rules

## Product Rules

1. The application must remain aligned with the literacy mission for early-grade learners.
2. Every feature must serve at least one real classroom need.
3. Child usability takes priority over visual complexity.
4. Teacher workflows must be efficient and easy to learn.
5. Offline behavior must be explicitly defined for any learner-facing feature.

## Engineering Rules

1. Use **Next.js latest + TypeScript** with App Router for the frontend.
2. Use **FastAPI + MongoDB** for the backend.
3. Follow feature-based folder organization in the frontend.
4. Follow layered architecture in the backend.
5. Do not merge UI work without accessibility, responsive, and interaction review.
6. Do not merge API work without schema validation and error handling.
7. Do not ship offline features without queue, retry, and conflict notes.
8. Prefer vertical slices over horizontal unfinished subsystems.
9. Every feature must define:
   - UI scope
   - API contract
   - data model impact
   - loading state
   - empty state
   - error state
   - offline behavior
10. Use strict naming consistency across UI labels, APIs, models, and documentation.

## Design Rules

1. The UI must feel safe, playful, warm, and readable for children.
2. Avoid generic enterprise dashboard styling for learner views.
3. Use large touch targets.
4. Use high-contrast readable labels.
5. Use illustration-friendly layouts.
6. Use motion sparingly and purposefully.
7. Reward progress without overwhelming the learner.
8. Teacher dashboards must prioritize clarity over decoration.

## API Rules

1. Keep endpoints role-aware and explicit.
2. Never overload a single endpoint with mixed responsibilities.
3. Return stable response shapes.
4. Use pagination for analytics and large lists.
5. Log sync failures with enough metadata for debugging.
6. Validate all content creation inputs from teachers/admins.

## PWA Rules

1. App must be installable.
2. Offline shell must always render.
3. Offline state must be visible to the user.
4. Learner progress created offline must never be silently discarded.
5. Sync retries must be resilient and observable.

## QA Rules

1. Test on desktop, tablet, and mobile widths.
2. Test low-bandwidth and offline scenarios.
3. Test role access boundaries.
4. Test child-facing interactions with minimal reading assumptions.
5. Verify analytics consistency after sync recovery.
