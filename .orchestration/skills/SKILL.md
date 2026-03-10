---
name: frontend-design
description: Design and implement mobile-first, child-friendly frontend interfaces for BasaAI-style literacy products. Use this skill when Codex needs to build or refine learner, teacher, coordinator, or admin screens, components, dashboards, or full flows in Next.js/Tailwind/shadcn, especially when the UI should follow kids UI/UX patterns, touch-first layout rules, role-aware styling, and PWA-friendly behavior.
---

Build real working interfaces that fit the orchestration layer in `.orchestration/`. Start from mobile constraints, keep the child literacy mission visible, and avoid drifting into generic SaaS or enterprise patterns.

Use the repo rules before making UI decisions:

- Read `.orchestration/RULES.md` for product and design constraints.
- Read the matching phase file in `.orchestration/phases/` when the request maps to a delivery phase.
- Reuse the current project structure and stack instead of inventing a new scaffold.

## Core stance

- Design mobile first. Start at roughly `360px` to `430px` wide and scale upward.
- Treat learner views as child-facing product surfaces, not mini dashboards.
- Keep teacher and coordinator views calmer and denser than learner views, but still usable on mobile.
- Prefer vertical slices: UI, states, API expectations, data impact, and offline behavior together.
- Reuse the existing boilerplate and component patterns when they fit; refine them toward the product rules instead of replacing them casually.

## Role-based UI direction

### Learner

- Make it warm, playful, safe, and readable.
- Use large touch targets, short instructions, clear progress cues, and one dominant action per step.
- Favor cards, tiles, step flows, reward moments, and illustration-friendly composition.
- Keep reading load low. Prefer icons, images, audio cues, and progressive disclosure before dense text.

### Teacher

- Make it clear, fast to scan, and operationally useful.
- Use card stacks, segmented sections, and compact summaries on mobile.
- Avoid desktop-only tables without a stacked mobile equivalent.
- Keep actions explicit: review, assign, edit, export.

### Coordinator and admin

- Emphasize hierarchy, filters, summaries, and trustworthy states.
- Keep analytics understandable on smaller screens.
- Collapse secondary detail behind drill-downs instead of crowding the first viewport.

## Mobile-first kids UI/UX pattern

- Keep the primary CTA within easy thumb reach.
- Use single-column layouts first; add columns only when the screen width earns them.
- Target at least `44px` to `48px` interactive hit areas.
- Use generous spacing and obvious grouping between tasks.
- Limit each screen to one learning goal or one operational decision.
- Prefer short multi-step flows over long forms.
- Show progress, completion, or encouragement at predictable points.
- Make offline, syncing, loading, empty, and error states visible.

## Visual system rules

- Use CSS variables or shared tokens for color, spacing, radius, shadow, and motion.
- Keep learner colors bright and optimistic, but always readable with strong contrast.
- Use rounded forms, friendly silhouettes, and soft depth instead of sharp corporate styling.
- Use expressive typography with readable body text. Novelty must never reduce legibility for children.
- Use motion sparingly and purposefully. Reward progress, highlight change, and avoid sensory overload.
- Avoid generic enterprise dashboards for learner surfaces.

## Reusable screen patterns

### Learner patterns

- Dashboard with greeting, progress strip, and large launcher cards.
- Module screen with one dominant task, one supporting hint, and clear next-step control.
- Rewards or completion state with positive reinforcement and simple recap.
- Story or dictionary screen with media-first content and minimal chrome.

### Teacher patterns

- Summary dashboard with compact KPI cards and recent activity.
- Roster and profile views that stack into cards on mobile.
- Content management flows that break creation into small steps instead of long admin forms.

### Coordinator patterns

- KPI-first dashboard with clear filters.
- Analytics sections that switch from charts and tables on desktop to cards and summaries on mobile.

## Delivery checklist

For every screen or feature:

- Define the user role and the primary action for the first viewport.
- Design the phone layout first, then expand to tablet and desktop.
- Include loading, empty, error, success, and offline/sync behavior.
- Keep labels, API names, and model concepts consistent with orchestration docs.
- Review touch targets, contrast, motion, and reading load before finishing.

## Avoid

- Dense learner screens with multiple competing actions.
- Tiny tap targets or hover-dependent interactions.
- Long uninterrupted forms on mobile.
- Generic purple-on-white startup styling.
- Decorative complexity that hides progress or instructions.
