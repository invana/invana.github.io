"use client";

import { useState } from "react";
import {
  Boxes,
  GitBranch,
  Brain,
  ScrollText,
  Undo2,
  type LucideIcon,
} from "lucide-react";

/** The five layers — same content as before, presented as the
 * os.cloudflare.app-style tab strip + panel well. */
interface Layer {
  icon: LucideIcon;
  name: string;
  short: string;
  body: string;
}

const layers: Layer[] = [
  {
    icon: Boxes,
    name: "Context",
    short: "Ontology-driven systems model",
    body: "An ontology-driven systems model — entities, relationships, rules — that grounds every decision in your real system. No black boxes.",
  },
  {
    icon: GitBranch,
    name: "Simulation",
    short: "Weigh a change before you commit",
    body: "Model a change, compare strategies, and calculate the performance and impact of each — before any decision touches the real world.",
  },
  {
    icon: Brain,
    name: "Learning",
    short: "Reinforced learnings from every outcome",
    body: "Systems learn from experience. Reinforced learnings turn every outcome — success or mistake — into a better next decision.",
  },
  {
    icon: ScrollText,
    name: "Audit",
    short: "Every decision leaves a trail",
    body: "Every automated decision is recorded — what was decided, on what evidence, and why — as a first-class, queryable trail.",
  },
  {
    icon: Undo2,
    name: "Reversibility",
    short: "Undo any automated action",
    body: "Snapshot state and undo any automated action. A decision made is always a decision you can take back.",
  },
];

export function LayersTabs() {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <div>
      {/* Tab strip */}
      <div
        role="tablist"
        aria-label="The layers"
        className="grid grid-cols-2 border-y border-border sm:grid-cols-3 md:grid-cols-5"
      >
        {layers.map((l, i) => {
          const isActive = i === active;
          return (
            <button
              key={l.name}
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
                  0{i + 1}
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
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <span className="mx-auto flex size-12 items-center justify-center border border-border bg-secondary text-primary">
            <layer.icon className="size-6" />
          </span>
          <h3 className="mt-5 font-semibold">{layer.name} layer</h3>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            {layer.body}
          </p>
        </div>
      </div>
    </div>
  );
}
