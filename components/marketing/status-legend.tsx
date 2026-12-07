import { statusLegend } from "@/lib/platform";
import { StatusChip } from "@/components/marketing/status-chip";

/** The build-status key, shown above a feature listing. */
export function StatusLegend() {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {statusLegend.map(({ status, meaning }) => (
        <div key={status} className="flex items-center gap-2.5">
          <dt>
            <StatusChip status={status} />
          </dt>
          <dd className="text-sm text-muted-foreground">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
