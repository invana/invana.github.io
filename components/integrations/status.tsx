import {
  integrationStatusLabels,
  type IntegrationStatus,
} from "@/lib/integration-status";

/**
 * Support level for one integration — a different question from the build
 * status in `components/marketing/status-chip.tsx`, which answers "does this
 * feature exist?" This one answers "have we run this against a live instance?"
 *
 * The two used to be pixel-identical: same mono uppercase, same tinted fill,
 * same dot, same four tones. A reader who had learned on /products that a grey
 * chip means "sequenced, not cut" met a grey chip on /integrations meaning
 * "nobody has asked for this". So the forms are now deliberately different:
 *
 *   build status  → SOLID  (tinted fill + dot)
 *   support level → OUTLINE (hairline border, no fill, no dot)
 *
 * Colour still carries urgency; the fill carries which question is being
 * answered. Both legends say so in words.
 */
const tone: Record<IntegrationStatus, string> = {
  supported: "border-primary/60 text-primary",
  compatible: "border-warning/60 text-warning",
  planned: "border-border text-muted-foreground",
  requested: "border-dashed border-border text-muted-foreground",
};

export function IntegrationStatusChip({
  status,
  className = "",
}: {
  status: IntegrationStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap border bg-transparent px-2 py-0.5 font-mono text-xs uppercase tracking-wider ${tone[status]} ${className}`}
    >
      {integrationStatusLabels[status]}
    </span>
  );
}
