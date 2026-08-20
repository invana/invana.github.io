import type { LucideIcon } from "lucide-react";
import { Database, Bot, Boxes, GitBranch, PanelsTopLeft } from "lucide-react";

/**
 * Marketing product registry — the products shown in the site header and at
 * /products/<id>. Distinct from lib/products.ts, which tracks *docs* products
 * and their version histories; the two may converge once each marketing
 * product has its own docs tree.
 *
 * Copy rule (see CLAUDE.md): taglines/capabilities here come from the user or
 * existing site copy only — anything more is "coming soon" on the page.
 */
export interface MarketingProduct {
  /** URL segment, e.g. "graph-engine". */
  id: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
  status: "Open source" | "In development";
  repo?: string;
  /** Docs entry point, if a docs tree exists for it today. */
  docs?: string;
  capabilities: { title: string; body: string }[];
}

export const marketingProducts: MarketingProduct[] = [
  {
    id: "modeller",
    name: "Modeller",
    tagline:
      "The graph modelling layer — entities, relationships, rules — and the format all data enters Invana through.",
    icon: Boxes,
    status: "In development",
    capabilities: [
      {
        title: "Ontology-driven systems model",
        body: "An ontology-driven systems model — entities, relationships, rules — that grounds every decision in your real system. No black boxes.",
      },
    ],
  },
  {
    id: "graph-engine",
    name: "Graph Engine",
    tagline: "Connect to multiple graph databases through one engine.",
    icon: Database,
    status: "Open source",
    repo: "https://github.com/invana/invana-engine",
    docs: "/docs/invana/latest",
    capabilities: [
      {
        title: "Graph integration",
        body: "Connect your own graph database (Neo4j, JanusGraph, ArcadeDB) using Gremlin, Cypher, or SQL.",
      },
      {
        title: "Unified query engine",
        body: "Query your graph through one abstraction, independent of the underlying query language.",
      },
      {
        title: "Python & GraphQL API",
        body: "Python and GraphQL API for graph computing.",
      },
    ],
  },
  {
    id: "simulation",
    name: "Simulation",
    tagline:
      "Model a change and calculate its performance and impact — before it touches the real world.",
    icon: GitBranch,
    status: "In development",
    capabilities: [
      {
        title: "Strategy comparison",
        body: "Model a change, compare strategies, and calculate the performance and impact of each — before any decision touches the real world.",
      },
    ],
  },
  {
    id: "agents",
    name: "Agents",
    tagline: "Orchestrate agents with your LLM providers.",
    icon: Bot,
    // invana-worker is evolving into invana-agents: agents deploy workers.
    status: "In development",
    repo: "https://github.com/invana/invana-worker",
    capabilities: [
      {
        title: "Agent orchestration",
        body: "Orchestrate agents with your LLM providers.",
      },
      {
        title: "Workers",
        body: "Agents deploy workers — a Python API for performing graph computing tasks.",
      },
    ],
  },
  {
    id: "studio",
    name: "Studio",
    tagline: "The visualiser and UI for your graph and the engine.",
    icon: PanelsTopLeft,
    status: "Open source",
    repo: "https://github.com/invana/invana-studio",
    docs: "/docs/canvas/latest",
    capabilities: [
      {
        title: "Interactive graph UI",
        body: "Explore, visualize, and manipulate your graph and simulations in real time.",
      },
      {
        title: "Graph analysis",
        body: "User interface for analysing graph data.",
      },
    ],
  },
];

export function listMarketingProducts(): MarketingProduct[] {
  return marketingProducts;
}

export function getMarketingProduct(id: string): MarketingProduct | undefined {
  return marketingProducts.find((p) => p.id === id);
}
