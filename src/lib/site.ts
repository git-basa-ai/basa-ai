export const roleRoutes = [
  {
    href: "/learner",
    label: "Learner",
    tone: "bg-primary/15 text-primary",
    description: "Playful learning modules with large touch-first actions.",
  },
  {
    href: "/teacher",
    label: "Teacher",
    tone: "bg-teacher/15 text-teacher",
    description: "Class insights and content tools that still work on mobile.",
  },
  {
    href: "/coordinator",
    label: "Coordinator",
    tone: "bg-coordinator/15 text-coordinator",
    description: "School-level visibility with compact filters and summaries.",
  },
  {
    href: "/admin",
    label: "Admin",
    tone: "bg-admin/15 text-admin",
    description: "Governance, platform settings, and operational controls.",
  },
] as const;

export const phaseOneTracks = [
  {
    title: "Frontend shell",
    description:
      "App Router route groups, base layouts, auth shell, and learner-first tokens.",
    badge: "Next.js + Tailwind",
  },
  {
    title: "Backend shell",
    description:
      "FastAPI service with configuration, Mongo lifecycle helpers, and a health endpoint.",
    badge: "FastAPI + Mongo",
  },
  {
    title: "PWA baseline",
    description:
      "Manifest, install prompt, service worker registration, and offline fallback shell.",
    badge: "Installable",
  },
] as const;

export const foundationChecks = [
  "Frontend app boots with route-group structure",
  "Backend exposes a stable health endpoint",
  "Shared tokens and shadcn-style primitives exist",
  "Offline shell and install prompt are visible",
] as const;
