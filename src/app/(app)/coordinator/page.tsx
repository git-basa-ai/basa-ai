import { RolePreviewPage } from "@/features/foundation/components/role-preview-page";

export default function CoordinatorPage() {
  return (
    <RolePreviewPage
      role="coordinator"
      title="Coordinator route group foundation"
      summary="Coordinator layouts need hierarchy and filters first, so the shell reserves space for summary analytics that can still compress into a single mobile column."
      checkpoints={[
        "Stable route base for analytics views",
        "Filter-ready header area in the shared app shell",
        "Design tokens support calmer data surfaces",
        "PWA install flow stays available for field usage",
      ]}
    />
  );
}
