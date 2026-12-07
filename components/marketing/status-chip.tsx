import { statusLabels, type Status } from "@/lib/platform";

/** Build status of a feature: does it exist today? Solid, unlike the outlined connector chip. */
const tone: Record<Status, string> = {
  available: "border-primary/40 bg-primary/10 text-primary",
  partial: "border-warning/40 bg-warning/10 text-warning",
};

export function StatusChip({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-mono text-xs uppercase tracking-wider ${tone[status]} ${className}`}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  );
}
