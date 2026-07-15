import type { UseCaseViz } from "@/lib/use-cases";

/**
 * The one place use-case visuals are rendered. Today it's a labelled
 * placeholder (real visualizations are pending a spec). When we spec them, swap
 * the `placeholder` branch for the real renderer (e.g. an <InvanaCanvas> island
 * or an image/video) — no page changes needed.
 */
export function UseCaseVisualization({ viz }: { viz: UseCaseViz }) {
  if (viz.type === "image" && viz.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={viz.src}
        alt=""
        className="w-full rounded-lg border border-border"
      />
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-dashed border-border bg-card">
      {/* subtle grid backdrop */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(var(--color-border) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
        <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
          Visualization · {viz.kind ?? viz.type}
        </span>
        {viz.note && (
          <p className="max-w-md text-sm text-muted-foreground">{viz.note}</p>
        )}
      </div>
    </div>
  );
}
