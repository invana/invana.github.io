import {
  integrationStatusLabels,
  type IntegrationStatus,
} from "@/lib/integration-status";

/** Same visual vocabulary as the platform feature map: primary = real,
 * warning = in flight, muted = sequenced, dashed = out of scope. */
const tone: Record<IntegrationStatus, string> = {
  supported: "border-primary/40 bg-primary/10 text-primary",
  compatible: "border-warning/40 bg-warning/10 text-warning",
  planned: "border-border bg-secondary/40 text-muted-foreground",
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
      className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-mono text-xs uppercase tracking-wider ${tone[status]} ${className}`}
    >
      {status !== "requested" && (
        <span className="size-1.5 shrink-0 rounded-full bg-current" />
      )}
      {integrationStatusLabels[status]}
    </span>
  );
}
