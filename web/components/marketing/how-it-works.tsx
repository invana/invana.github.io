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
      className="grid gap-6 md:grid-cols-[260px_1fr]"
    >
      <TabsList className="flex h-auto w-full flex-col items-stretch gap-1 bg-transparent p-0">
        {steps.map((step, i) => (
          <TabsTrigger
            key={step.id}
            value={step.id}
            className="justify-start gap-3 rounded-md border-l-2 border-transparent px-4 py-3 text-left data-[state=active]:border-primary data-[state=active]:bg-secondary"
          >
            <span aria-hidden>{step.icon}</span>
            <span className="font-medium">
              {i + 1}. {step.title}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {steps.map((step) => (
        <TabsContent key={step.id} value={step.id} className="mt-0">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <span aria-hidden>{step.icon}</span>
              {step.title}
            </h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {step.columns.map((col) => (
                <div key={col.heading}>
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {col.heading}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {col.items.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {col.note && (
                    <p className="mt-3 text-sm text-muted-foreground">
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
