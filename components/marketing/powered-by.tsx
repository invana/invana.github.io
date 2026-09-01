import Link from "next/link";
import { Database, Braces, Sparkles, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    icon: Database,
    title: "Graph databases",
    /* This read "Bring your own — Neo4j, JanusGraph, or ArcadeDB. No migration
       required." Two of the three are Planned on /integrations, and the line
       sat four bands below a promise that nothing unbuilt is dressed as a
       product. Naming the SPI is the stronger claim anyway: it says there is a
       way in for the engine you actually run. */
    body: "Bring your own — Neo4j today, with the other engines on the same open connector SPI. No migration required.",
    href: "/integrations?status=supported",
  },
  {
    icon: Braces,
    title: "Open query languages",
    body: "Cypher and Gremlin, unified behind one backend-independent query layer.",
    /* Was `?category=graph-query-language`. That category stopped existing on
       02-09-2026 — a query language is a property of the database that speaks
       it, not an entry of its own — and an unknown category slug resolves to
       no filter at all, so this card silently landed on the unfiltered
       directory. It points at the databases now, where the languages are
       listed on each card's page. */
    href: "/integrations?kind=connector&category=databases",
  },
  {
    icon: Sparkles,
    title: "Any model provider",
    body: "Anthropic, OpenAI and Ollama — hosted or entirely local, so questions never leave your network.",
    href: "/integrations?category=llm-providers",
  },
];

export function PoweredBy() {
  return (
    <div className="flex flex-col items-center">
      {/* chip */}
      <div className="border border-dashed border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground">
        Powered By
      </div>

      {/* connector lines (desktop only) */}
      <svg
        aria-hidden
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="hidden h-14 w-full max-w-5xl text-border md:block"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        >
          <line x1="600" y1="0" x2="600" y2="24" />
          <line x1="200" y1="24" x2="1000" y2="24" />
          <line x1="200" y1="24" x2="200" y2="60" />
          <line x1="600" y1="24" x2="600" y2="60" />
          <line x1="1000" y1="24" x2="1000" y2="60" />
        </g>
      </svg>

      {/* pillars */}
      <div className="grid w-full gap-5 md:mt-2 md:grid-cols-3">
        {pillars.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            className="group relative overflow-hidden border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <div className="mb-4 flex size-11 items-center justify-center border border-border bg-secondary text-primary">
              <p.icon className="size-5" />
            </div>
            <h3 className="flex items-center gap-1 text-lg font-semibold">
              {p.title}
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
