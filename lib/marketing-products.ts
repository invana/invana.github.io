import type { LucideIcon } from "lucide-react";
import { Database, Bot, Boxes, PanelsTopLeft } from "lucide-react";

/**
 * Marketing product registry — the products shown in the site header and at
 * /products/<id>. The docs-product registry that used to sit beside this file
 * (lib/products.ts) is gone: documentation left this site on 31-08-2026 and
 * lives at docs.invana.io.
 *
 * Simulation is deliberately NOT a product here (founder call, 28-08-2026):
 * scenario-branching is the v2 ambition, not something buyers can name, install
 * or pay for in the next few quarters. The near-term half of it — "what breaks
 * if this fails" — is a multi-hop traversal the asking path already answers, and
 * lives as the `Impact analysis` capability in lib/platform.ts.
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
  /** Docs entry point on docs.invana.io — an absolute, off-site URL. */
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
    docs: "https://docs.invana.io",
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
    docs: "https://docs.invana.io",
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
