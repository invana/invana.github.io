import { statusLabels, type Status } from "@/lib/platform";

/**
 * Build-status marker. Every feature the site claims carries one — the site
 * never presents planned work as shipped. Colours map to design-kit tokens:
 * primary = real, warning = in flight, muted = sequenced, dashed = out of scope.
 *
 * SOLID by design: a tinted fill plus a dot. The integration SUPPORT chip
 * (`components/integrations/status.tsx`) answers a different question and is
 * drawn as an OUTLINE, so the two are not mistaken for each other.
 */
const tone: Record<Status, string> = {
  shipping: "border-primary/40 bg-primary/10 text-primary",
  building: "border-warning/40 bg-warning/10 text-warning",
  planned: "border-border bg-secondary/40 text-muted-foreground",
  never: "border-dashed border-border text-muted-foreground",
};

export function StatusChip({
  status,
  when,
  className = "",
}: {
  status: Status;
  when?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-mono text-xs uppercase tracking-wider ${tone[status]} ${className}`}
    >
      {status !== "never" && (
        <span className="size-1.5 shrink-0 rounded-full bg-current" />
      )}
      {when ?? statusLabels[status]}
    </span>
  );
}
