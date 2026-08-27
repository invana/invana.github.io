"use client";

import { useState } from "react";
import { Database, Boxes, Bot, ScrollText, type LucideIcon } from "lucide-react";
import { layers } from "@/lib/platform";

/**
 * The four layers (L1–L4), as the tab strip + panel well.
 *
 * Replaces the pre-D9 five-layer strip (Context · Simulation · Learning ·
 * Audit · Reversibility) — Simulation, Learning and Reversibility are roadmap
 * capabilities of the Decisions layer, not peer layers. See lib/platform.ts.
 */
const icons: Record<string, LucideIcon> = {
  l1: Database,
  l2: Boxes,
  l3: Bot,
  l4: ScrollText,
};

export function LayersTabs() {
  const [active, setActive] = useState(0);
  const layer = layers[active];
  const Icon = icons[layer.id];

  return (
    <div>
      {/* Tab strip */}
      <div
        role="tablist"
        aria-label="The four layers"
        className="grid grid-cols-2 border-y border-border md:grid-cols-4"
      >
        {layers.map((l, i) => {
          const isActive = i === active;
          return (
            <button
              key={l.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`relative flex flex-col items-start gap-1 border-r border-border px-5 py-4 text-left transition-colors last:border-r-0 hover:bg-secondary/40 ${
                isActive ? "bg-secondary/30" : ""
              }`}
            >
              <span className="flex items-baseline gap-2">
                <span
                  className={`font-mono text-xs ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {l.code}
                </span>
                <span className="font-medium">{l.name}</span>
              </span>
              <span className="hidden text-sm text-muted-foreground md:block">
                {l.short}
              </span>
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel well */}
      <div className="border-b border-border">
        <div className="mx-auto grid max-w-5xl gap-px bg-border md:grid-cols-5">
          <div className="bg-background px-6 py-12 md:col-span-3">
            <span className="flex size-12 items-center justify-center border border-border bg-secondary text-primary">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">
              {layer.name}{" "}
              <span className="font-mono text-sm font-normal text-muted-foreground">
                {layer.code}
              </span>
            </h3>
            <p className="mt-3 max-w-xl text-muted-foreground">{layer.body}</p>
          </div>
          <div className="bg-background px-6 py-12 md:col-span-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Where others stop
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {layer.othersStop}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
