import { RolePreviewPage } from "@/features/foundation/components/role-preview-page";

export default function TeacherPage() {
  return (
    <RolePreviewPage
      role="teacher"
      title="Teacher route group foundation"
      summary="The teacher shell stays calmer and more operational than learner views, while preserving mobile readability and clear action groupings."
      checkpoints={[
        "Compact summary cards over desktop-only tables",
        "Prepared for class roster and learner profile routes",
        "Shared card, badge, dialog, and sheet primitives available",
        "Auth shell can later gate this area by role",
      ]}
    />
  );
}
