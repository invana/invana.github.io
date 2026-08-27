// NOTE: currently unused — the homepage moved to the D9 four-layer story.
import Link from "next/link";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";

/**
 * The Model → Build → Deploy flow. Vocabulary rule: "model" (never "build")
 * is what you do to your systems/ontology; "build" only ever takes agents as
 * its object; "deploy" is those agents running gated in production.
 * Copy is grounded in .knowledge/usecases.md pattern names and existing
 * product taglines (lib/marketing-products.ts).
 */
interface Stage {
  step: string;
  verb: string;
  object: string;
  desc: string;
  points: string[];
  products: { name: string; href: string }[];
}

const stages: Stage[] = [
  {
    step: "01",
    verb: "Model",
    object: "your systems",
    desc: "Define the ontology — entities, relationships, rules — that grounds every decision in your real system.",
    points: [
      "An ontology-driven systems model. No black boxes.",
      "The format all data enters Invana through.",
      "Schema-grounded queries and generation — agents speak your ontology.",
    ],
    products: [
      { name: "Modeller", href: "/products/modeller" },
      { name: "Graph Engine", href: "/products/graph-engine" },
    ],
  },
  {
    step: "02",
    verb: "Build",
    object: "your agents",
    desc: "Compose agents against the model — they plan, use tools, remember, and learn from feedback.",
    points: [
      "Dynamic plan-and-execute with multi-agent collaboration.",
      "Short- and long-term memory, reinforced by outcomes.",
      "Ask what breaks before you commit — blast radius, with the path as evidence.",
    ],
    products: [{ name: "Agents", href: "/products/agents" }],
  },
  {
    step: "03",
    verb: "Deploy",
    object: "into production",
    desc: "Run agents live with gated autonomy — and a window into every decision they make.",
    points: [
      "Effect-gated autonomy: reads run free, writes wait for approval.",
      "Human-in-the-loop gates and threshold-based straight-through routing.",
      "Audit and reverse any automated decision.",
    ],
    products: [
      { name: "Agents", href: "/products/agents" },
      { name: "Studio", href: "/products/studio" },
    ],
  },
];

export function ModelBuildDeploy() {
  return (
    <FlushGrid>
      {stages.map((s) => (
        <div
          key={s.step}
          className="relative flex flex-col bg-background p-6 lg:p-8"
        >
          <CellCorners />
          <p className="font-mono text-xs text-muted-foreground">{s.step}</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight">
            {s.verb}{" "}
            <span className="font-normal text-muted-foreground">
              {s.object}
            </span>
          </h3>
          <p className="mt-2 text-muted-foreground">{s.desc}</p>
          <ul className="mt-5 space-y-3">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 text-sm text-muted-foreground">
            <span className="uppercase tracking-wider text-xs font-semibold self-center">
              With
            </span>
            {s.products.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                {p.name}
              </Link>
            ))}
          </p>
        </div>
      ))}
    </FlushGrid>
  );
}
