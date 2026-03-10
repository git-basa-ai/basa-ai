import { RolePreviewPage } from "@/features/foundation/components/role-preview-page";

export default function AdminPage() {
  return (
    <RolePreviewPage
      role="admin"
      title="Admin route group foundation"
      summary="The admin shell keeps the same component system, but reserves a more restrained tone for governance, settings, and future audit flows."
      checkpoints={[
        "Shared primitives support forms and overlays",
        "Backend service is ready for role-aware APIs next phase",
        "Environment and route structure are stable",
        "Commit, format, and lint conventions are in place",
      ]}
    />
  );
}
