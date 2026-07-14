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
      <TabsList className="flex h-auto w-full min-w-0 flex-col items-stretch gap-1.5 bg-transparent p-0">
        {steps.map((step, i) => (
          <TabsTrigger
            key={step.id}
            value={step.id}
            className="h-auto w-full min-w-0 items-start justify-start gap-3 whitespace-normal rounded-lg border-l-2 border-transparent px-4 py-3 text-left leading-snug data-[state=active]:border-primary data-[state=active]:bg-secondary"
          >
            <span aria-hidden className="mt-0.5 shrink-0">
              {step.icon}
            </span>
            <span className="min-w-0 font-medium">
              {i + 1}. {step.title}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {steps.map((step) => (
        <TabsContent key={step.id} value={step.id} className="mt-0 min-w-0">
          <div className="rounded-xl border border-border bg-card p-8">
            <h3 className="flex items-center gap-2.5 text-2xl font-bold">
              <span aria-hidden>{step.icon}</span>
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
