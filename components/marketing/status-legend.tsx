import { statusLegend, type Status } from "@/lib/platform";
import { StatusChip } from "@/components/marketing/status-chip";

/**
 * The build-status key, shown above any feature listing.
 *
 * Renamed from `feature-map.tsx` on 01-09-2026. That module also exported a
 * `FeatureMap` built on the pre-inversion `capabilities` / `capabilityGroups`
 * registry; nothing imported it, and those exports are gone.
 *
 * `only` narrows the legend to the statuses actually present in the listing it
 * sits above — /solutions was rendering a "Not planned" key for a shelf on
 * which no solution is ever "Not planned".
 */
export function StatusLegend({ only }: { only?: readonly Status[] }) {
  const shown = only
    ? statusLegend.filter((s) => only.includes(s.status))
    : statusLegend;

  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {shown.map(({ status, meaning }) => (
        <div key={status} className="flex items-center gap-2.5">
          {/* No sr-only label here: StatusChip already renders the label as
              visible text, so the span that used to sit alongside made screen
              readers announce "Shipping Shipping" for every entry. */}
          <dt>
            <StatusChip status={status} />
          </dt>
          <dd className="text-sm text-muted-foreground">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
