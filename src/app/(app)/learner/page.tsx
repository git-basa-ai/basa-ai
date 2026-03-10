import { RolePreviewPage } from "@/features/foundation/components/role-preview-page";

export default function LearnerPage() {
  return (
    <RolePreviewPage
      role="learner"
      title="Learner route group foundation"
      summary="This learner shell is intentionally simple: one clear focus, large touch areas, and visual breathing room for future phonics and storytelling flows."
      checkpoints={[
        "Child-first tokens and rounded component language",
        "Visible online and offline state at the shell level",
        "Room for rewards, progress strips, and launcher cards",
        "Prepared for future route protection",
      ]}
    />
  );
}
