import type { ReactNode } from "react";

/** The small squares that sit on grid intersections (Cloudflare-style). */
export function CellCorners() {
  const corners = [
    "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-0 translate-x-1/2 -translate-y-1/2",
    "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
    "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  ];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 select-none"
    >
      {corners.map((pos) => (
        <span
          key={pos}
          className={`absolute ${pos} size-3.5 rounded-sm border border-border bg-background`}
        />
      ))}
    </div>
  );
}

/** Flush hairline grid: sharp cells sharing 1px lines over a border backdrop. */
export function FlushGrid({
  children,
  columns = "grid-cols-1 lg:grid-cols-3",
  fillers = 0,
}: {
  children: ReactNode;
  columns?: string;
  fillers?: number;
}) {
  return (
    <div className="relative border border-border bg-border">
      <div className={`grid gap-px ${columns}`}>
        {children}
        {Array.from({ length: fillers }, (_, i) => (
          <div key={i} className="hidden bg-background lg:block" />
        ))}
      </div>
    </div>
  );
}
