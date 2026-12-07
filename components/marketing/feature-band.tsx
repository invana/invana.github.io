"use client";

import type { ReactNode } from "react";
import { FEATURES } from "@invana/ui";

/**
 * One core feature on `/platform`: the header on the left, then its three
 * numbered pointers, and on the right the same inert example Studio's Welcome
 * wizard shows — real design-kit components over invented data. Pointer N names
 * the part marked N.
 *
 * Pointers and examples come from `@invana/ui`, the one home Studio draws
 * from too. This is a client component because the kit ships without
 * "use client" and uses context at module scope (see `components/dk.ts`); the
 * server page passes the header in as a slot.
 */
export function FeatureBand({ id, header }: { id: string; header: ReactNode }) {
  const feature = FEATURES.find((f) => f.id === id);
  if (!feature) throw new Error(`No example for feature "${id}"`);
  const { Example, pointers, where } = feature;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div>
        {header}
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {where}
        </p>
        <ol className="mt-4 flex flex-col gap-4">
          {pointers.map((p, i) => (
            <li key={p.name} className="flex gap-3">
              <span
                aria-hidden
                className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
              >
                {i + 1}
              </span>
              <p className="text-foreground">
                <span className="font-semibold">{p.name}</span> {p.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 lg:pt-2">
        <Example />
      </div>
    </div>
  );
}
