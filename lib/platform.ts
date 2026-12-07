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
 * the open-vs-paid line, and the About page's commitments and people.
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
  kickers: ["Open source", "Self-hosted", "Beta"],
  /** The `<title>`, at most 60 characters. */
  titleTag: "Invana — Ontology-governed OS for humans and AI agents",
  metaDescription:
    "Open-source, self-hosted decision intelligence on one governed knowledge graph: governed LLM access, your graph database with no copy, an ontology editor, live boards and LLM observability.",
};

export interface Feature {
  id: string;
  title: string;
  icon: LucideIcon;
  /** One line, as the Studio sign-in page says it. */
  blurb: string;
  status: Status;
  points: { lead: string; body: string }[];
}

/** The five core features, in the README's order and words. */
export const features: Feature[] = [
  {
    id: "governed-access",
    title: "Governed access",
    icon: ShieldCheck,
    blurb:
      "Worlds and guardrails apply on every read. The assistant proposes; you accept each step.",
    status: "available",
    points: [
      { lead: "Worlds", body: "decide which models and types a person or the assistant sees, bounded by a time window, a map area and regions." },
      { lead: "Guardrails", body: "mask a field as ••• or keep it from ever leaving, targeted by property, wildcard or tag." },
      { lead: "The same rules on every read:", body: "queries, records, loads and boards." },
      { lead: "Proposals, not writes:", body: "the assistant proposes, and a person accepts each step." },
    ],
  },
  {
    id: "graph-database",
    title: "Your graph database, no copy",
    icon: Database,
    blurb:
      "Five graph databases, Cypher or Gremlin from one query plan, and your own as a small connector package.",
    status: "available",
    points: [
      { lead: "Five databases today:", body: "Neo4j, Memgraph, ArcadeDB, JanusGraph and TinkerGraph." },
      { lead: "Cypher or Gremlin", body: "(Apache TinkerPop): one query plan compiles to either language." },
      { lead: "Add your own:", body: "any database that speaks Cypher over Bolt, or Gremlin, is a small connector package on a shared base (TinkerGraph's is 16 lines)." },
    ],
  },
  {
    id: "ontology-editor",
    title: "Ontology editor",
    icon: Shapes,
    blurb:
      "Drafts, versions and diffs, LinkML · OWL · SHACL · RDF, and conformance that repairs drift.",
    status: "available",
    points: [
      { lead: "A full model editor", body: "with drafts, publish, versions and diffs." },
      { lead: "Import and export", body: "LinkML, OWL, SHACL and RDF." },
      { lead: "Stitches", body: "join types across models into one global model." },
      { lead: "Conformance", body: "finds where the data drifts from its model, and repairs it." },
    ],
  },
  {
    id: "assistant",
    title: "Assistant and live boards",
    icon: MessagesSquare,
    blurb:
      "Ask in plain words; get a live board of graphs, tables, maps and charts you can trace.",
    status: "available",
    points: [
      { lead: "Ask in plain words,", body: "and the assistant builds an interactive board of up to 12 panels." },
      { lead: "More than a graph:", body: "graph canvas, tables, records, maps, metrics, rankings, bar charts, time series and narrative." },
      { lead: "Live, not static:", body: "each panel is a live query you can trace." },
      { lead: "No made-up numbers:", body: "every number in the narrative points at a panel's value." },
      { lead: "Conversations are kept", body: "and pick up where they left off." },
    ],
  },
  {
    id: "observability",
    title: "LLM observability",
    icon: Activity,
    blurb:
      "Every LLM call, tool call and query traced, with usage per person, connection and model.",
    status: "available",
    points: [
      { lead: "Every LLM call, tool call and query", body: "is traced." },
      { lead: "Each conversation opens as a trace", body: "of its steps, with the tokens in and out." },
      { lead: "Usage", body: "per person, per connection and per model, refusals and failures included." },
      { lead: "OpenTelemetry", body: "logs, traces and metrics, with an optional HyperDX profile." },
    ],
  },
];

/** README › Use it your way. */
export const interfaces: { name: string; what: string; status: Status }[] = [
  { name: "Studio", what: "The web app: model, explore and ask.", status: "available" },
  { name: "REST API", what: "Every Studio action, with OpenAPI served by each install at /api/docs.", status: "available" },
  { name: "CLI", what: "invana serve, migrate, users, login, loads, records.", status: "available" },
  { name: "Python", what: "invana.backend is the SDK the API and the CLI are built on.", status: "partial" },
];

/** Open source and what is paid; /pricing and /platform. */
export const openPaid = {
  licence: "Apache 2.0: the whole platform, not a permissive client library wrapped around a commercial core.",
  rows: [
    { label: "Invana — open source", body: "All five core features — governed access, your graph database with no copy, the ontology editor, the assistant and live boards, LLM observability — self-hosted, Apache 2.0, free." },
    { label: "Invana Enterprise — paid", body: "Everything in the open-source edition, plus the organisation layer: SSO/OIDC · role-based access control · teams and orgs · retention policies · compliance exports · SLA and air-gap support. A licence on the same install, not a fork." },
    { label: "How it is delivered", body: "Self-hosted, both editions: you run it on your own infrastructure. Or, for Enterprise, we can host and operate it for you." },
  ],
  principle: "Safety is free, scale is paid. Nothing that keeps LLMs in bounds is behind a paywall: worlds, guardrails, proposals instead of writes, and a trace of every call ship in the open-source edition. What is paid is what an organisation needs rather than what a deployment needs: who may do what, how long records are kept, what the auditor gets, and who answers the phone.",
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
