import {
  Activity,
  Database,
  MessagesSquare,
  Shapes,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Platform content: the hero, the five core features, the ways to use Invana,
 * the open-source line, and the About page's commitments and people.
 *
 * Mirrors two sources in the `invana` repo, and never invents beyond them:
 * `README.md` (Core features, Use it your way) and the Studio sign-in page
 * (`studio/packages/auth/src/SignInPage.tsx`: tagline and feature blurbs).
 * Change those first, then mirror here.
 */

/** Build status, as the README marks it. */
export type Status = "available" | "partial";

export const statusLabels: Record<Status, string> = {
  available: "Available",
  partial: "Partly built",
};

export const statusLegend: { status: Status; meaning: string }[] = [
  { status: "available", meaning: "Works today: clone it and run it" },
  { status: "partial", meaning: "Usable, with parts still being built" },
];

export const hero = {
  tagline: "The ontology-governed operating system for humans and AI agents.",
  description:
    "Decision intelligence on one governed knowledge graph: connect your sources, model them, and let people and agents work under one set of rules.",
  /** The social card's chips. */
  kickers: ["Open source", "Self-hosted", "Under active development"],
  /** The `<title>`, at most 60 characters. */
  titleTag: "Invana — Ontology-governed OS for humans and AI agents",
  metaDescription:
    "Open-source, self-hosted decision intelligence on one governed knowledge graph: governed LLM access, your graph database with no copy, an ontology editor, live boards and LLM observability.",
  /** The product image's tabs under the hero. */
  tabs: [
    {
      id: "model",
      title: "Model",
      line: "Your datasets, stitched into one model.",
      caption: "Define it once. Every dataset, person and agent uses it.",
    },
    {
      id: "ask",
      title: "Ask",
      line: "Plain words in, a live board out.",
      caption: "Every number in the narrative points at a live panel.",
    },
    {
      id: "trust",
      title: "Trust",
      line: "Allow, ask or deny every tool an agent can call.",
      caption: "You decide, tool by tool: Allow, Ask or Deny.",
    },
    {
      id: "privacy",
      title: "Privacy",
      line: "You decide what each agent sees, and where it is sent.",
      caption: "Each agent sees only what its policy allows, and goes only where you send it.",
    },
  ],
};

export interface Feature {
  id: string;
  title: string;
  icon: LucideIcon;
  /** One line, as the Studio sign-in page says it. */
  blurb: string;
  status: Status;
}

/** The five core features, in the README's order and words. */
export const features: Feature[] = [
  {
    id: "governed-access",
    title: "Governed access",
    icon: ShieldCheck,
    blurb:
      "A policy decides what each agent sees and where it may send it, and every call is checked and recorded.",
    status: "partial",
  },
  {
    id: "graph-database",
    title: "Your graph database, no copy",
    icon: Database,
    blurb:
      "Five graph databases, Cypher or Gremlin from one query plan, and your own as a small connector package.",
    status: "available",
  },
  {
    id: "ontology-editor",
    title: "Ontology editor",
    icon: Shapes,
    blurb:
      "Drafts, versions and diffs, LinkML · OWL · SHACL · RDF, and conformance that repairs drift.",
    status: "available",
  },
  {
    id: "assistant",
    title: "Assistant and live boards",
    icon: MessagesSquare,
    blurb:
      "Ask in plain words; get a live board of graphs, tables, maps and charts you can trace.",
    status: "available",
  },
  {
    id: "observability",
    title: "LLM observability",
    icon: Activity,
    blurb:
      "Every LLM call, tool call and query traced, with usage per person, connection and model.",
    status: "available",
  },
];

/** README › Core features › Governed AI access, point by point with its status. */
export const governance: { name: string; what: string; status: Status }[] = [
  { name: "A policy for every agent", what: "Per field Hidden, Metadata only, Masked or Readable, plus the files and tools it may use.", status: "available" },
  { name: "A cap on every destination", what: "Each LLM provider and MCP server gets at most what its cap allows, and the stricter side wins.", status: "available" },
  { name: "Private or Cloud, decided by the address", what: "Sending more to a Cloud destination needs a fresh sign-in.", status: "available" },
  { name: "Every call checked before it leaves", what: "Each LLM call and query is a recorded step, each field at its level, each refusal named. Tool and file steps are next.", status: "partial" },
  { name: "You see what the LLM never saw", what: "An answer says what a policy held back.", status: "available" },
  { name: "Check access and Activity", what: "What an agent gets where it sends and which side limited it, and what each run sent, refused and used.", status: "partial" },
  { name: "A signed evidence pack", what: "Policies, history and activity, hashed and signed by your install.", status: "available" },
  { name: "Approvals", what: "Allow, Ask or Deny each tool an agent can call.", status: "partial" },
  { name: "Masked values as stand-ins", what: "PERSON_NAME_1 to the LLM, swapped back only for you. Not yet built.", status: "partial" },
  { name: "Worlds", what: "Named subgraphs of a Graph, bounded by models, types, a time window, a map area and regions.", status: "available" },
  { name: "Proposals, not writes", what: "The assistant proposes, and a person accepts each step.", status: "available" },
];

/** README › Use it your way. */
export const interfaces: { name: string; what: string; status: Status }[] = [
  { name: "Studio", what: "The web app: model, explore and ask.", status: "available" },
  { name: "REST API", what: "Every Studio action, with OpenAPI served by each install at /api/docs.", status: "available" },
  { name: "CLI", what: "invana serve, migrate, users, login, loads, records.", status: "available" },
  { name: "Python", what: "invana.backend is the SDK the API and the CLI are built on.", status: "partial" },
];

/** The open-source line on /platform. */
export const openSource = {
  licence: "Everything on this site is open source and runs on your own infrastructure.",
  points: [
    "All five core features — governed access, your graph database with no copy, the ontology editor, the assistant and live boards, LLM observability.",
    "Every safety feature: a policy for every agent and LLM, worlds, proposals instead of writes, and a trace of every LLM and tool call.",
    "Self-hosted on your own infrastructure, with local LLMs through Ollama or LM Studio if prompts must not leave your network.",
  ],
};

export const commitments = [
  {
    title: "Your data stays yours",
    body: "Invana connects to the databases you already run. It does not host them, does not copy your data out, and runs entirely on your own infrastructure — including with local AI models.",
  },
  {
    title: "Nothing is a black box",
    body: "You see the query before it runs. Every answer carries the query that produced it and the records it came from.",
  },
  {
    title: "The model is the boundary",
    body: "What is modelled is what can be asked, shown, and acted on. Outside the model, Invana says so rather than inventing.",
  },
  {
    title: "One model, for people and agents",
    body: "A person on the canvas and an AI over the API work from the same model, follow the same rules, and land in the same record. An AI can never know more, or do more, than the person it acts for.",
  },
];

/** Who uses it (website-content.md §4) — four people, four first mornings. */
export const people = [
  {
    name: "Priya",
    role: "runs the databases",
    story: "Installs Invana, points it at her Neo4j, and lets it draft the model from what's already there. An afternoon of corrections, then publish. For the first time the graph her team built has a written definition — and the analysts stop queueing at her desk.",
  },
  {
    name: "Sam",
    role: "has questions, not query skills",
    story: "Types “which counterparties are within two hops of a sanctioned entity?”, reads the proposed query, runs it, and gets a picture. When he asks something the model doesn't cover, Invana says so — which is why he trusts it when it does answer.",
  },
  {
    name: "Dev",
    role: "builds internal tools",
    story: "Calls the API and gets governed answers with the evidence attached, so his users can see where every number came from. He never writes a database driver — and his tool works the same whichever database is behind it.",
  },
  {
    name: "Ravi",
    role: "shares what his team knows",
    story: "Exports the KYC domain his team built as a versioned package and hands it to a partner organisation, who install it and mount their own data through it. Neither side sends the other a single record.",
  },
];
