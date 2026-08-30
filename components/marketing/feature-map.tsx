import {
  capabilities,
  capabilityGroups,
  statusLegend,
  statusLabels,
} from "@/lib/platform";
import { StatusChip } from "@/components/marketing/status-chip";

/** The status key, shown above any capability listing. */
export function StatusLegend() {
  return (
    <dl className="flex flex-wrap gap-x-6 gap-y-3">
      {statusLegend.map(({ status, meaning }) => (
        <div key={status} className="flex items-center gap-2.5">
          <dt>
            <StatusChip status={status} />
            <span className="sr-only">{statusLabels[status]}</span>
          </dt>
          <dd className="text-sm text-muted-foreground">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The whole capability surface, grouped by layer — not a curated shortlist.
 * `groups` narrows it. Legacy — only StatusLegend is still rendered (on /platform).
 */
export function FeatureMap({
  groups,
}: {
  groups?: readonly string[];
}) {
  const shown = capabilityGroups.filter(
    (g) => !groups || groups.includes(g.id),
  );

  return (
    <div className="border border-border">
      {shown.map((group) => (
        <section key={group.id}>
          <h3 className="flex items-baseline gap-3 border-b border-border bg-secondary/30 px-5 py-3">
            <span className="font-mono text-xs text-primary">{group.id}</span>
            <span className="font-medium">{group.label}</span>
            <span className="ml-auto font-mono text-xs text-muted-foreground">
              {capabilities.filter((c) => c.group === group.id).length}
            </span>
          </h3>
          <ul>
            {capabilities
              .filter((c) => c.group === group.id)
              .map((c) => (
                <li
                  key={c.name}
                  className="grid gap-x-6 gap-y-2 border-b border-border px-5 py-4 last:border-b-0 md:grid-cols-[15rem_1fr_9rem] md:items-baseline"
                >
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.body}</p>
                  <p className="md:text-right">
                    <StatusChip status={c.status} when={c.when} />
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
