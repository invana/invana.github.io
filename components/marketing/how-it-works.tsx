// NOTE: currently unused — superseded by the ten-step journey on /products.
// Retains pre-D9 copy (a 'Run Simulations' step); rewrite before reviving.
"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@invana/ui";

interface Column {
  heading: string;
  items: string[];
  note?: string;
}
interface Step {
  id: string;
  icon: string;
  title: string;
  columns: Column[];
}

const steps: Step[] = [
  {
    id: "connect",
    icon: "🔌",
    title: "Connect Your Graph Database",
    columns: [
      {
        heading: "What you do",
        items: [
          "Provide connection details (URL, credentials)",
          "Select a query interface: Gremlin (JanusGraph, Neptune), Cypher (Neo4j, Memgraph), or SQL (ArcadeDB)",
        ],
      },
      {
        heading: "What Invana does",
        items: [
          "Establishes connection via connector",
          "Introspects schema (labels, edges, properties)",
          "Builds an internal metadata model",
          "Prepares query translation (IR → native query)",
        ],
      },
    ],
  },
  {
    id: "ontology",
    icon: "🧩",
    title: "Define Your Ontology",
    columns: [
      {
        heading: "What you do",
        items: [
          "Create entity types (e.g. Country, Organization)",
          "Define relationships (ALLY_OF, OWNS, DEPENDS_ON)",
          "Add properties (GDP, risk_score) and constraints",
        ],
      },
      {
        heading: "What Invana does",
        items: [
          "Maps ontology → graph schema",
          "Validates incoming/query data against the ontology",
          "Enables semantic, meaning-aware queries",
        ],
      },
      {
        heading: "Why it matters",
        items: [
          "Standardizes your data model",
          "Enables consistent simulations",
          "Makes queries more expressive and explainable",
        ],
      },
    ],
  },
  {
    id: "query",
    icon: "🔎",
    title: "Query Your Graph",
    columns: [
      {
        heading: "What you do",
        items: ["Query via UI / API (filters, patterns, relationships)"],
      },
      {
        heading: "What Invana does",
        items: [
          "Converts the query → Query IR (internal representation)",
          "Translates IR → Gremlin / Cypher / SQL",
          "Executes on your graph database",
        ],
      },
      {
        heading: "Why it matters",
        items: [
          "Backend-independent querying",
          "A clean abstraction over graph complexity",
        ],
      },
    ],
  },
  {
    id: "simulate",
    icon: "⚙️",
    title: "Run Simulations",
    columns: [
      {
        heading: "What you do",
        items: [
          "Modify entities or relationships (e.g. remove an alliance, add a dependency)",
          "Create a scenario (branch)",
        ],
      },
      {
        heading: "What Invana does",
        items: [
          "Creates a GraphDelta (change set)",
          "Applies changes on a virtual graph state (not your data)",
          "Runs impact propagation across relationships",
        ],
      },
      {
        heading: "Examples",
        items: [
          "Remove alliance → see geopolitical impact",
          "Add supplier → see supply-chain changes",
        ],
        note: "Safe experimentation before real-world action.",
      },
    ],
  },
  {
    id: "analyze",
    icon: "📊",
    title: "Analyze Impact",
    columns: [
      {
        heading: "What Invana does",
        items: [
          "Traverses affected nodes and edges",
          "Calculates influence / dependency spread",
          "Generates tables, ranked entities, and affected subgraphs",
        ],
      },
      {
        heading: "In the UI",
        items: [
          "Click a row → see graph context",
          "Filter → results update instantly",
          "Compare scenarios side-by-side",
        ],
      },
    ],
  },
  {
    id: "explain",
    icon: "🔍",
    title: "Explain Results",
    columns: [
      {
        heading: "What Invana does",
        items: [
          "Tracks execution steps: traversal paths, rules applied, simulation changes",
          "“Why this result?” → path-based explanation",
          "“What changed?” → before vs after diff",
          "Decision trace (step-by-step reasoning)",
        ],
      },
    ],
  },
];

export function HowItWorks() {
  return (
    <Tabs
      defaultValue={steps[0].id}
      orientation="vertical"
      className="grid gap-8 md:grid-cols-[300px_minmax(0,1fr)]"
    >
      <TabsList className="flex h-auto w-full min-w-0 flex-col items-stretch divide-y divide-border self-start border border-border bg-transparent p-0">
        {steps.map((step, i) => (
          <TabsTrigger
            key={step.id}
            value={step.id}
            className="h-auto w-full min-w-0 items-start justify-start gap-3 whitespace-normal rounded-none border-l-2 border-transparent px-4 py-3.5 text-left leading-snug transition-colors hover:bg-secondary/40 data-[state=active]:border-l-primary data-[state=active]:bg-secondary/30"
          >
            <span
              aria-hidden
              className="mt-0.5 shrink-0 font-mono text-xs text-muted-foreground"
            >
              0{i + 1}
            </span>
            <span className="min-w-0 font-medium">{step.title}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {steps.map((step, i) => (
        <TabsContent key={step.id} value={step.id} className="mt-0 min-w-0">
          <div className="relative border border-border bg-background p-8">
            <span className="absolute right-8 top-8 font-mono text-xs text-muted-foreground">
              0{i + 1} / 0{steps.length}
            </span>
            <h3 className="text-2xl font-medium tracking-tight">
              {step.title}
            </h3>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {step.columns.map((col) => (
                <div key={col.heading}>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {col.heading}
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {col.items.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {col.note && (
                    <p className="mt-4 text-sm text-muted-foreground">
                      {col.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
