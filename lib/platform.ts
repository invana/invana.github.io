/**
 * Platform content registry — the single source of truth for the marketing
 * site's product story: the four layers, the full capability map, the
 * competitive landscape, personas, use cases and the honest build status.
 *
 * Derived from the company plan of record `mvp/08-2026.1` (positioning D9,
 * spearhead D14, competitive response D15). Do not invent entries here; add
 * them to the plan first, then mirror them.
 *
 * Supersedes the five-layer story (Context · Simulation · Learning · Audit ·
 * Reversibility) that predates D9 — Simulation, Learning and Reversibility are
 * roadmap capabilities of the Decisions layer, not peer layers.
 *
 * Simulation is split in two (founder call, 28-08-2026). Scenario simulation —
 * branch, propagate, compare strategies — is the v2 ambition and is marked as
 * such; it is deliberately NOT a product in lib/marketing-products.ts. Impact
 * analysis — "what breaks if this fails" — is the half that works today, because
 * a blast-radius question is a multi-hop traversal the grounded asking path
 * already answers.
 */

/* -------------------------------------------------------------------------- */
/* Status vocabulary                                                          */
/* -------------------------------------------------------------------------- */

export type Status = "shipping" | "building" | "planned" | "never";

export const statusLabels: Record<Status, string> = {
  shipping: "Shipping",
  building: "In build",
  planned: "Planned",
  never: "Not planned",
};

export const statusLegend: { status: Status; meaning: string }[] = [
  { status: "shipping", meaning: "Works today — clone it and run it" },
  { status: "building", meaning: "Under active development for the next release" },
  { status: "planned", meaning: "Sequenced behind a prerequisite, not cut" },
  { status: "never", meaning: "Deliberately out of scope — someone else does it well" },
];

/* -------------------------------------------------------------------------- */
/* The four layers                                                            */
/* -------------------------------------------------------------------------- */

export interface Layer {
  id: "l1" | "l2" | "l3" | "l4";
  code: string;
  name: string;
  short: string;
  body: string;
  /** The honest read on the neighbouring category for this layer. */
  othersStop: string;
}

export const layers: Layer[] = [
  {
    id: "l1",
    code: "L1",
    name: "Knowledge Graph",
    short: "Your data, in the databases you already run",
    body: "Bring your own graph database — Neo4j first-class, the Gremlin family next. Connect, test, introspect. No migration, no copy, no hosting: Invana never holds your data.",
    othersStop:
      "Graph vendors store and query. They market trustworthy AI and stop at retrieval — a database cannot act, and it cannot explain a decision.",
  },
  {
    id: "l2",
    code: "L2",
    name: "Context",
    short: "A bounded domain agents are allowed to reason over",
    body: "The Atlas: an ontology, instructions, skills and provenance — versioned, packageable, served over MCP. Questions are translated against your model, grounded, and refused when they cannot be answered.",
    othersStop:
      "Memory tools give agents recall. Catalogs list data. Neither models meaning, and neither bounds what an agent is permitted to know.",
  },
  {
    id: "l3",
    code: "L3",
    name: "Agents",
    short: "Agents as modelled entities, not scripts",
    body: "Persona, skills, policies and model binding stored as data — versioned, reviewable, diffable. Each agent deployable as its own MCP endpoint behind a scoped token any client can call.",
    othersStop:
      "Orchestration frameworks define agents in code. We do not compete with them — their agents become clients of our context over MCP.",
  },
  {
    id: "l4",
    code: "L4",
    name: "Decisions",
    short: "The record, and the control",
    body: "Every ask and answer recorded with its rationale, generated query, records and timings. Read-only enforced in code. Approval gates on anything that writes. Later: simulation, learning, reversibility.",
    othersStop:
      "Observability platforms log traces for developers. Governance startups record events. Recording is not gating — we account, and we hold the action until a human says yes.",
  },
];

/* -------------------------------------------------------------------------- */
/* The full capability map                                                    */
/* -------------------------------------------------------------------------- */

export interface Capability {
  group: "L1" | "L2" | "L3" | "L4" | "Surfaces" | "Platform";
  name: string;
  body: string;
  status: Status;
  /** Release horizon shown next to the status, when one is known. */
  when?: string;
}

export const capabilities: Capability[] = [
  /* L1 ---------------------------------------------------------------- */
  { group: "L1", name: "Neo4j connector", body: "Tested against a live database; a connection test that gives a real verdict, not a spinner.", status: "shipping" },
  { group: "L1", name: "Connector SPI", body: "The extension point in core — write a connector for a database we have not reached yet.", status: "shipping" },
  { group: "L1", name: "Unified query engine", body: "One abstraction across Cypher and Gremlin dialects — nine years of client work underneath.", status: "shipping" },
  { group: "L1", name: "Schema introspection", body: "Point at a populated database and get an editable draft ontology back.", status: "shipping" },
  { group: "L1", name: "Gremlin family", body: "JanusGraph, Neptune and TinkerGraph on the existing connector SPI.", status: "planned", when: "v1.1" },
  { group: "L1", name: "Memgraph · ArcadeDB", body: "Further Cypher-family connectors, ordered by demand.", status: "planned", when: "v1.1" },
  { group: "L1", name: "Vector & hybrid retrieval", body: "A vector index alongside the graph, wherever the backend supports it.", status: "planned", when: "v1.2" },
  { group: "L1", name: "Graph database hosting", body: "Running the database for you. The vendors do this well, and your data never moves to us.", status: "never" },

  /* L2 ---------------------------------------------------------------- */
  { group: "L2", name: "Domain modeller", body: "Ontology authoring: types, relationships, constraints, drafts, publish and versioning.", status: "shipping" },
  { group: "L2", name: "Generative modelling", body: "Describe the domain in prose, get a model back, then edit it like any other draft.", status: "shipping" },
  { group: "L2", name: "Skills & instructions", body: "Per-domain grounding prose — “amounts are in INR” — that every future answer respects.", status: "shipping" },
  { group: "L2", name: "Grounded translation", body: "English to a validated query against your published model, with clarifying questions drawn from the graph itself.", status: "shipping" },
  { group: "L2", name: "MCP context server", body: "ask, query, schema and instructions — a bounded domain, not raw tool access.", status: "building" },
  { group: "L2", name: "Dataset contract & import", body: "Model-validated structured data in via the CLI, with validation streaming into Studio.", status: "building" },
  { group: "L2", name: "Stitcher & provenance", body: "Map dataset types onto model concepts, materialise them, and stamp every node with its source record.", status: "building" },
  { group: "L2", name: "Domain packages", body: "Export and install a versioned bundle: model, skills, agent definitions, dataset mappings and samples.", status: "building" },
  { group: "L2", name: "Package registry", body: "A git repository is the registry at v1; a hosted community hub follows.", status: "planned", when: "v2" },
  { group: "L2", name: "Agent memory in a domain", body: "Episodic memory that lives inside a governed Atlas rather than beside it.", status: "planned", when: "v1.2" },
  { group: "L2", name: "ETL & source connectors", body: "Moving data out of source systems. Airbyte, dbt and Fivetran own this; we take their output.", status: "never" },

  /* L3 ---------------------------------------------------------------- */
  { group: "L3", name: "Agent entities", body: "Persona, skills, policies and model binding, stored as data and edited in Studio.", status: "building" },
  { group: "L3", name: "Per-agent MCP endpoints", body: "Every agent addressable from any MCP client, with its own scope.", status: "building" },
  { group: "L3", name: "Scoped tokens", body: "Issued once, shown once, revocable instantly. Revocation stops access; history stays.", status: "building" },
  { group: "L3", name: "Durable orchestration", body: "Thought to Thinking, append-only emission streams, live updates, retries visible as they happen.", status: "building" },
  { group: "L3", name: "Workflow spec & interpreter", body: "Deterministic pipelines, plus a bounded-agency planner that picks only from an allow-list.", status: "building" },
  { group: "L3", name: "Schedules", body: "Cron re-asks a trusted question; diff how the answer changes over time.", status: "building" },
  { group: "L3", name: "Prefect runtime adapter", body: "Durable execution behind the same Runtime seam as the bundled inline runtime.", status: "planned", when: "v1.1" },
  { group: "L3", name: "Chains of thoughts", body: "One answer feeding the next ask, as a governed chain.", status: "planned", when: "v1.2" },
  { group: "L3", name: "Event triggers", body: "Fire on data change; push answers into Slack, ticketing or n8n.", status: "planned", when: "v1.2" },
  { group: "L3", name: "Orchestration framework", body: "Competing with LangGraph, CrewAI or the model vendors' SDKs. They win this, and they are free.", status: "never" },

  /* L4 ---------------------------------------------------------------- */
  { group: "L4", name: "Audit events", body: "62 recorded action types, append-only and queryable, with a live tail.", status: "shipping" },
  { group: "L4", name: "Read-only guard", body: "Mutating queries rejected before execution — enforced in code, not in a prompt.", status: "shipping" },
  { group: "L4", name: "Persisted reasoning", body: "Rationale, generated query, records and timings written for every ask.", status: "shipping" },
  { group: "L4", name: "Trace viewer", body: "Open any answer: prompt, rationale, query, validation verdict, records, timings.", status: "building" },
  { group: "L4", name: "“Cannot answer” as an outcome", body: "A refusal styled as a first-class result — never a fabricated answer, never dressed as an error.", status: "building" },
  { group: "L4", name: "Approval gates", body: "Allow, deny or require-approval per server, tool or pattern, with push notification and tap-to-approve.", status: "building" },
  { group: "L4", name: "Decision ledger", body: "Thoughts, thinkings, steps and streams as the durable record — replayable and exportable.", status: "building" },
  { group: "L4", name: "Gated write-back", body: "An agent proposes, you see the diff, approved writes land provenance-stamped.", status: "building" },
  { group: "L4", name: "Visual trace replay", body: "The path a decision took, as a diagram you can hand to a reviewer.", status: "planned", when: "v1.1" },
  { group: "L4", name: "Compliance exports", body: "Regulator-shaped extracts of the decision ledger.", status: "planned", when: "v1.2" },
  { group: "L4", name: "Impact analysis", body: "Ask what breaks. Walk the dependency graph from any node, get the blast radius back, and keep the traversal path as the evidence for it.", status: "shipping" },
  { group: "L4", name: "Scenario simulation", body: "Branch a scenario, propagate impact across the graph, and compare strategies before committing. The long-term ambition, not a near-term product.", status: "planned", when: "v2" },
  { group: "L4", name: "Learning", body: "Reinforced learnings from outcomes — every decision improves the next one.", status: "planned", when: "v2" },
  { group: "L4", name: "Reversibility", body: "Snapshot and undo any automated action. A decision made stays a decision you can take back.", status: "planned", when: "v2" },

  /* Surfaces ------------------------------------------------------------ */
  { group: "Surfaces", name: "Studio", body: "Ask, model and explore on an interactive canvas; save sessions, expand nodes, replay history.", status: "shipping" },
  { group: "Surfaces", name: "REST API with streaming", body: "Everything Studio does, over HTTP, with server-sent events.", status: "shipping" },
  { group: "Surfaces", name: "CLI with --json", body: "Ops, datasets, packages and asks — machine-readable and CI-friendly.", status: "shipping" },
  { group: "Surfaces", name: "Graph canvas", body: "A PixiJS-backed interactive canvas; answers land as a subgraph you can walk.", status: "shipping" },

  /* Platform ------------------------------------------------------------ */
  { group: "Platform", name: "Any LLM, your keys", body: "Anthropic, OpenAI, Ollama and OpenRouter, with encrypted per-Atlas bindings. Local models fully supported.", status: "shipping" },
  { group: "Platform", name: "Authentication", body: "JWT authentication, tested.", status: "shipping" },
  { group: "Platform", name: "One-command install", body: "docker compose up, then Studio, then a first grounded answer — gated at under ten minutes for a stranger.", status: "building" },
  { group: "Platform", name: "SSO, RBAC & retention", body: "Okta and Entra, role separation and retention policy — the enterprise licence tier.", status: "planned", when: "Enterprise" },
  { group: "Platform", name: "Hosted SaaS", body: "Not on the roadmap at any horizon. The single deliberate exclusion — self-hosting is the product.", status: "never" },
];

export const capabilityGroups = [
  { id: "L1", label: "Knowledge graph" },
  { id: "L2", label: "Context" },
  { id: "L3", label: "Agents" },
  { id: "L4", label: "Decisions" },
  { id: "Surfaces", label: "Surfaces" },
  { id: "Platform", label: "Platform" },
] as const;

/* -------------------------------------------------------------------------- */
/* Differentiation                                                            */
/* -------------------------------------------------------------------------- */

export interface Coordinate {
  title: string;
  body: string;
}

export const coordinates: Coordinate[] = [
  {
    title: "Bring your own graph database",
    body: "We connect to the database you already run. We never host it, never copy it, never lock it. Your data does not move in order to use us.",
  },
  {
    title: "Self-hosted open source",
    body: "The whole stack runs on your infrastructure, including the model if you want it local. No SaaS is planned at any horizon — a founding constraint, not a stage.",
  },
  {
    title: "MCP-native, but bounded",
    body: "Not raw tool access with a token stapled on. A modelled domain, scoped per agent, with provenance in every single response.",
  },
  {
    title: "Decisions as a product surface",
    body: "The ledger and the gates are the thing you adopt, not a log file you inherit. Recording is table stakes; holding the action is the product.",
  },
];

export interface Rival {
  category: string;
  examples: string;
  wellDone: string;
  stops: string;
  weAdd: string;
  /** True where the category is a channel or a client, not a competitor. */
  ally?: boolean;
}

export const rivals: Rival[] = [
  {
    category: "Integrated ontology & agent platforms",
    examples: "Palantir Ontology + AIP, hyperscaler suites",
    wellDone:
      "Proved the category outright: model the enterprise, run agents on the model, connect agents to decisions.",
    stops:
      "Closed, cloud, six-figure entry, consultant-delivered. Built for governments and the Fortune 100.",
    weAdd:
      "The same shape — open, self-hosted, installable in an afternoon — for the companies that stack will never serve.",
  },
  {
    category: "Open ontology-and-agent entrants",
    examples: "the emerging open-source lane",
    wellDone:
      "Real, substantive open-source ontology modelling with graph connectors and decision recording.",
    stops:
      "They record; they do not gate. Agents are not modelled entities, and there is no way to package a domain and hand it to someone else.",
    weAdd:
      "Approval gates that hold an action, agents as versioned data, and installable domain packages.",
  },
  {
    category: "Graph databases",
    examples: "Neo4j, Memgraph, TigerGraph, Neptune",
    wellDone:
      "Store and query graphs at scale — and their GraphRAG marketing educates our buyer for us.",
    stops:
      "A database cannot bound a context, cannot refuse an ungrounded question, and cannot approve a write.",
    weAdd:
      "Not a competitor — a reason to get considerably more out of the one you already bought.",
    ally: true,
  },
  {
    category: "Agent memory & context",
    examples: "Zep/Graphiti, Cognee, Mem0",
    wellDone:
      "Give agents recall across sessions. Genuinely useful, and the closest neighbours on the map.",
    stops:
      "Memory accumulates; it is not modelled. No deliberate domain, no refusal boundary, no decision record — and several have retreated to managed-only hosting.",
    weAdd:
      "A domain designed on purpose, versioned and shareable — and self-hosting we are not walking back.",
  },
  {
    category: "Agent frameworks & orchestration",
    examples: "LangGraph, CrewAI, model-vendor SDKs",
    wellDone:
      "Agent control flow, tool loops and multi-agent patterns. Free, fast-moving, commoditising.",
    stops:
      "They orchestrate; they do not know what is true. An agent's context is whatever the developer pasted in.",
    weAdd:
      "Nothing to migrate: their agents become clients of our context over MCP. We never compete here.",
    ally: true,
  },
  {
    category: "MCP gateways & registries",
    examples: "agentgateway, ContextForge, ToolHive",
    wellDone:
      "Auth, RBAC, routing and inventory for MCP servers. Solid infrastructure plumbing.",
    stops:
      "The call is authorised, then forgotten. No per-call ledger as a product, no human approval surface, no knowledge layer at all.",
    weAdd:
      "The ledger and the gate as the product — and behind them, the knowledge the gate is protecting.",
  },
  {
    category: "LLM observability & evals",
    examples: "LangSmith, Langfuse, Arize, Braintrust",
    wellDone:
      "Excellent developer-facing tracing, evaluation and cost visibility.",
    stops:
      "Built for the engineer debugging a prompt, not the reviewer signing off a decision. A trace is not evidence.",
    weAdd:
      "Audit-grade records tied to the ontology and the source records — readable by a compliance officer, not only an ML engineer.",
  },
  {
    category: "Agent security & governance",
    examples: "Zenity, Astrix, policy SDKs",
    wellDone:
      "Serious work on agent identity, access and runtime protection — and where the acquisition money is going.",
    stops:
      "The category is defining governance as an identity problem: who may access what. Nobody is addressing what agents know and decide.",
    weAdd:
      "The knowledge side of governance. We interoperate with the identity stack and never compete with it.",
    ally: true,
  },
  {
    category: "Vertical AI applications",
    examples: "compliance, claims and support automation",
    wellDone: "Sell an outcome rather than infrastructure — and make real money doing it.",
    stops:
      "Black boxes locked to one vertical: cannot customise, cannot explain to a regulator, cannot reuse the domain elsewhere.",
    weAdd:
      "The substrate they could have been built on — and, as domain packages, a route to build one yourself.",
  },
];

/* -------------------------------------------------------------------------- */
/* Evidence                                                                   */
/* -------------------------------------------------------------------------- */

export const evidence = [
  { figure: "62%", label: "of organisations are piloting AI agents", source: "Camunda · Gravitee, 2026" },
  { figure: "23%", label: "reach production — explainability and observability are the stated gates", source: "Camunda · Gravitee, 2026", warn: true },
  { figure: "Aug 2026", label: "EU AI Act logging obligations became enforceable — decision records are now a legal artefact", source: "EU AI Act" },
  { figure: "~$368M", label: "total venture capital in the entire agent memory and context category — the least-funded lane on the map", source: "Market sweep, Aug 2026" },
];

export const currents = [
  {
    title: "Agents cannot show their work",
    body: "Frameworks log tokens and latency. None of that answers “on what evidence, and who approved it”. Whoever makes agent answers inspectable sells the missing production ingredient.",
    tag: "The trust wall",
  },
  {
    title: "GraphRAG went mainstream",
    body: "Microsoft, Neo4j, AWS and Google are committed, and regulation makes knowledge graphs a compliance need. Enterprises already own graph databases — and under-use them.",
    tag: "Graph grounding",
  },
  {
    title: "MCP won, ungoverned",
    body: "MCP is the standard agent-to-data pipe, with documented gaps: fragmented auth, thin audit. A bounded, token-scoped, provenance-stamped MCP surface is the piece nobody shipped.",
    tag: "The pipe",
  },
];

/* -------------------------------------------------------------------------- */
/* Audience                                                                   */
/* -------------------------------------------------------------------------- */

export const personas = [
  {
    code: "P1",
    role: "Data engineer",
    quote: "We built the graph. It is under-used.",
    body: "Bind it, model it, publish it, share it in Studio — then export the whole domain as a package your other teams install.",
  },
  {
    code: "P2",
    role: "AI platform engineer",
    quote: "Compliance is blocking our agent launch.",
    body: "An MCP endpoint per agent, provenance in every response, a scoped token you can revoke, and an audit trail your reviewers can actually read.",
  },
  {
    code: "P3",
    role: "Domain analyst",
    quote: "Every real question needs an engineer.",
    body: "Ask in English, watch the query being built, see the subgraph, open the trace — and schedule the question so tomorrow's answer finds you.",
  },
  {
    code: "P4",
    role: "Homelab & OSS builder",
    quote: "I want a private brain for my agents.",
    body: "The whole stack on one machine with a local model. Install community domain packs. No account, nothing phoning home.",
  },
];

export const useCases = [
  {
    title: "Grounded context for production agents",
    note: "the horizontal story",
    buyer: "AI platform and engineering leadership",
    question:
      "Add an MCP endpoint, keep your stack, get receipts — the launch blocker removed without a re-platform.",
  },
  {
    title: "The open ontology-and-agents stack",
    note: "the alternative story",
    buyer: "Mid-market and regulated organisations priced out or locked out",
    question:
      "Everything the closed stack does, on your own hardware, under a licence you can read.",
  },
  {
    title: "KYC / AML and entity risk",
    note: "first vertical packaging",
    buyer: "Financial crime, compliance and investigations",
    question:
      "Which of our counterparties are within four ownership hops of a sanctioned entity — and show me the path.",
  },
  {
    title: "What breaks if this fails",
    note: "incident & dependency intelligence",
    buyer: "Platform and SRE teams",
    question:
      "If this service degrades, which customer-facing journeys break, who owns each one — and what is the path?",
  },
  {
    title: "Supply-chain risk mapping",
    buyer: "Operations and procurement risk",
    question:
      "Where are we exposed at tier three, through suppliers we never contracted with directly?",
  },
  {
    title: "Claims & fraud",
    note: "once gated write-back matures",
    buyer: "Insurance operations",
    question:
      "Which open claims share an address, a device and a repairer — with the write held for a human?",
  },
];

/* -------------------------------------------------------------------------- */
/* The journey                                                                */
/* -------------------------------------------------------------------------- */

export const journey: { step: string; title: string; body: string; status: Status }[] = [
  { step: "01", title: "Install and bind", body: "One compose command brings Studio up. Create an Atlas, connect your graph database, and get a connection test with a real verdict.", status: "shipping" },
  { step: "02", title: "Model the domain", body: "Introspect the database into an editable draft ontology, or describe the domain in prose and edit what comes back. Publish it, then add the instructions and skills every future answer must respect.", status: "shipping" },
  { step: "03", title: "Ask in English", body: "The proposed query appears first, validated against your model. Results stream in; graph answers land on a canvas. Unanswerable questions come back as a refusal, not an invention.", status: "shipping" },
  { step: "04", title: "Open the trace", body: "Prompt, rationale, generated query, validation verdict, record ids and timings — the whole path, kept.", status: "building" },
  { step: "05", title: "Define an agent", body: "Persona, skills, policies and model binding saved as data, with its own MCP endpoint and a token shown exactly once.", status: "building" },
  { step: "06", title: "Point your client at it", body: "Any MCP client calls ask, query and schema. Every response carries the generated query, record ids and a thinking id your reviewers can chase.", status: "building" },
  { step: "07", title: "Watch it think", body: "Workflows run step by step with retries visible, past runs replay in full, and a trusted question can be scheduled and its answers diffed over time.", status: "building" },
  { step: "08", title: "Feed the graph", body: "Import a model-validated dataset, map its types onto your concepts, materialise — then click any node and see the source record it came from.", status: "building" },
  { step: "09", title: "Hold the writes", body: "An agent proposes an action; you get a push, see the diff, and approve or reject. Either way it is in the ledger.", status: "building" },
  { step: "10", title: "Package and share", body: "Export model, skills, agents and mappings as a versioned package; install someone else's into a fresh Atlas and mount your own data through it.", status: "building" },
];

/* -------------------------------------------------------------------------- */
/* Honest build status                                                        */
/* -------------------------------------------------------------------------- */

export const startingLine = {
  real: [
    "The synchronous asking path end to end: English, schema-grounded translation, read-only validation guard, execution, persisted rationale and query and timings, audit event",
    "Clarifying questions, with options drawn from the graph itself",
    "The modeller: drafts, publish, introspection-seeded models, generative sessions",
    "Explorer: canvas, sessions, node expansion, canvas history",
    "Auth, encrypted model-provider bindings, skills, 62 audited action types with a live tail",
    "The Neo4j connector, tested against a live database, on a full connector SPI",
  ],
  missing: [
    "Agent entities and policies",
    "Durable orchestration — designed, not yet written",
    "The MCP server and scoped tokens",
    "Schedules, and datasets and the stitcher wired to background jobs",
    "The Gremlin-family connector packages",
    "Studio test coverage — the harness starts with this plan",
  ],
};

/* -------------------------------------------------------------------------- */
/* Ecosystem                                                                  */
/* -------------------------------------------------------------------------- */

export const ecosystem = {
  consumes: [
    { title: "Graph databases", body: "Neo4j today; Memgraph, JanusGraph, ArcadeDB and Neptune on the same connector SPI." },
    { title: "Model providers", body: "Anthropic, OpenAI, Ollama and OpenRouter, with encrypted per-Atlas bindings." },
    { title: "Data producers", body: "dbt and ETL output, entering through a model-validated dataset contract." },
    { title: "Orchestrators", body: "Prefect behind the Runtime seam, when you need durable execution." },
    { title: "Enterprise identity", body: "SSO and OIDC on the enterprise licence tier." },
  ],
  consumed: [
    { title: "Agent frameworks & assistants", body: "Claude, LangGraph and CrewAI apps, over MCP with scoped tokens." },
    { title: "Your own apps and internal tools", body: "REST API and tokens — governed queries with provenance." },
    { title: "Scripts, CI and automations", body: "The CLI with --json output." },
    { title: "Workflow tools", body: "n8n, Slack and ticketing, through webhooks and notifications." },
    { title: "The community", body: "Domain packages, published and installed." },
  ],
};

/* ========================================================================== */
/* 08-2026.2 — the current plan of record (30-08-2026)                        */
/*                                                                            */
/* Everything below mirrors `company/mvp/08-2026.2/platform.md` (§1 hero,     */
/* How it works, the website feature grid) and `roadmap.md` (statuses).       */
/* The exports above predate the 08-2026.2 inversion and survive only        */
/* because /platform and /why-invana still render them — rewrite those pages  */
/* against this block, then delete the legacy exports.                        */
/* ========================================================================== */

/** The ratified hero (platform.md §1 — one home; do not re-word here). */
export const hero = {
  tagline: "Model knowledge graphs that humans and AI agents can use.",
  description:
    "One governed ontology — the source of truth and facts your people explore and your agents use as context.",
  kickers: ["Open source", "Self-hosted", "Every answer shows its work"],
  /** SEO/meta role only — never the visible lead (demoted 29-08-2026). */
  categoryLine:
    "Invana is the open-source platform for knowledge graphs — model your domain, see it, and ask it questions in plain English. Self-hosted.",
};

/** How it works — five steps, written for a reader who runs a team, not a
 * terminal. Each step carries a plain-language example. */
export const howItWorks: {
  n: string;
  title: string;
  body: string;
  example: string;
  status: Status;
}[] = [
  {
    n: "01",
    title: "Connect",
    body: "Point Invana at the graph databases you already run. Your data stays exactly where it is — nothing is copied, nothing is hosted by us.",
    example: "Neo4j, Memgraph, JanusGraph, Neptune, ArcadeDB — one connection layer for all of them.",
    status: "shipping",
  },
  {
    n: "02",
    title: "Model",
    body: "Describe your world once — what a customer is, what an account is, how they relate. Invana reads your database and drafts this map for you; you correct it and publish. You never start from a blank page.",
    example: "An afternoon of naming things your team already knows, instead of a quarter of workshops.",
    status: "shipping",
  },
  {
    n: "03",
    title: "Explore & ask",
    body: "Anyone can ask a question in plain English and watch the answer land on a visual canvas — with the exact query shown before it runs and the records behind every answer attached. When your data can't answer, Invana says so instead of inventing.",
    example: "“Which suppliers are within two steps of the flagged company?” — no query language required.",
    status: "shipping",
  },
  {
    n: "04",
    title: "Serve your AI",
    body: "The same map becomes safe context for the AI tools your team already uses. An AI assistant sees only the slice it is permitted to see — and can never know more than the person asking.",
    example: "Your assistant answers from your governed data, and cites where every fact came from.",
    status: "building",
  },
  {
    n: "05",
    title: "Govern",
    body: "Every question and every action — by a person or an AI — lands in one record: who asked, what ran, what came back. Changes wait for a human yes.",
    example: "“Show me what your AI did last quarter” becomes a report, not a scramble.",
    status: "building",
  },
];

/** The website feature grid — seven capability groups (platform.md §1).
 * The pointer is the group's lead-in line; statuses come from roadmap.md. */
export interface FeatureGroupEntry {
  name: string;
  line: string;
  status: Status;
}
export interface FeatureGroup {
  id: string;
  name: string;
  pointer: string;
  features: FeatureGroupEntry[];
}
export const featureGroups: FeatureGroup[] = [
  {
    id: "modelling",
    name: "Ontology Modelling",
    pointer: "Write your domain down once; everything else inherits it.",
    features: [
      { name: "Ontology Modeller", line: "A visual ontology editor — define your domain's things, relationships and rules on a canvas. One definition, inherited everywhere.", status: "shipping" },
      { name: "Introspection", line: "Point it at your existing database and get a draft model in minutes. Edit and publish — never start from an empty page.", status: "shipping" },
      { name: "Generative modelling", line: "Describe your domain in plain prose and have a model proposed from it.", status: "shipping" },
      { name: "Industry standards, aligned", line: "Import ISO 27001, FIBO, SNOMED or schema.org and map your concepts to theirs — align, don't replace.", status: "building" },
      { name: "Model versioning", line: "Pin a model version and the same question gets the same answer — decisions stay reproducible when the model moves on.", status: "shipping" },
    ],
  },
  {
    id: "connecting",
    name: "Connecting Data",
    pointer: "The graph databases you already run, behind one layer.",
    features: [
      { name: "One query layer, every graph DB", line: "Neo4j, Memgraph, JanusGraph, Neptune, ArcadeDB — both query dialects behind one client. Nothing you build is tied to a vendor.", status: "shipping" },
      { name: "Your data stays put", line: "Invana connects to the databases you already run. No copies, no hosting, no data leaving your network.", status: "shipping" },
    ],
  },
  {
    id: "exploring",
    name: "Exploring & Asking",
    pointer: "See the graph, question it in plain English, check its working.",
    features: [
      { name: "Ask in plain English", line: "Questions grounded in your model — the generated query is shown before it runs, and read-only is enforced in code.", status: "shipping" },
      { name: "Honest refusal", line: "Outside the model, Invana says “I can't answer that” instead of inventing something plausible.", status: "shipping" },
      { name: "The graph canvas", line: "Explore at real scale — expand from any node, style your domain, save a canvas and come back tomorrow.", status: "shipping" },
      { name: "Answers with receipts", line: "Every answer carries its query, its records and its timings — evidence that survives being pasted into a ticket.", status: "shipping" },
      { name: "Graph analytics as a question", line: "“Who is most connected here?” — centrality, paths and communities, reachable from plain English.", status: "building" },
      { name: "Fact sheets", line: "Open any entity — a customer, a supplier, a project — as a fact sheet: what the domain knows, each fact with its source and its time.", status: "planned" },
    ],
  },
  {
    id: "agents",
    name: "Grounding Agents",
    pointer: "The same ontology, served to your AI as bounded context.",
    features: [
      { name: "Bounded context over MCP", line: "The AI tools you already run get a scoped, governed slice of the model — a stated boundary with evidence, not a pile of retrieved text.", status: "building" },
      { name: "Never more than the person", line: "An AI acting for someone can only see and do what that person could — the answer to the question every security reviewer asks.", status: "building" },
      { name: "Workflows as documents", line: "Procedures as declared steps, not scripts — versioned, reviewable, and recorded step by step by the engine.", status: "building" },
    ],
  },
  {
    id: "governing",
    name: "Governing People & Agents",
    pointer: "One record of who asked, what ran, what changed.",
    features: [
      { name: "One record for people and agents", line: "A person's question and an AI's question are the same record with a different name on it — comparable, auditable, exportable.", status: "shipping" },
      { name: "Approve the change, not the capability", line: "See the exact change on the exact records before it applies — and a stop for everything, in one action.", status: "building" },
    ],
  },
  {
    id: "sharing",
    name: "Sharing Knowledge",
    pointer: "A domain as an artifact you can version, ship, and install.",
    features: [
      { name: "Domain packages", line: "Export a domain — the model, the rules, the mappings — as a versioned package another team can install.", status: "planned" },
      { name: "Install anywhere", line: "An open format: install a package into any fresh deployment and mount your own data through it — no vendor cloud in the loop.", status: "planned" },
    ],
  },
  {
    id: "selfhosting",
    name: "Self-Hosting",
    pointer: "Your infrastructure, your models, nothing leaves.",
    features: [
      { name: "Runs anywhere you do", line: "One command to a working install; fully air-gapped if you need it; credentials encrypted at rest.", status: "shipping" },
      { name: "Local models", line: "Bring your own AI provider — hosted or entirely local, so questions never leave your network.", status: "shipping" },
    ],
  },
];

/** The four commitments (platform.md §1) — plain-voice versions. */
export const commitments = [
  {
    title: "Your data stays yours",
    body: "Invana connects to your databases. It never hosts your data, never copies it out, and runs entirely on your infrastructure — including with local AI models.",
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

/** Who uses it (platform.md §3) — four people, four first mornings. */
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

/** What Invana does not do (platform.md §6) — the honesty section. */
export const notOurs = [
  { title: "Hosted SaaS", why: "Invana is self-hosted, by choice. Your data has no reason to visit us." },
  { title: "Pipelines and ETL", why: "Airbyte, dbt and Fivetran do this well. We take validated data in." },
  { title: "BI dashboards", why: "Metabase and Superset exist. We export; they visualise." },
  { title: "An agent framework", why: "LangGraph, CrewAI and the model SDKs own that, free. Their agents are our clients, not our competitors." },
  { title: "Running your database", why: "The vendors do that. Bring your own." },
  { title: "Acting without a record", why: "Invana grounds decisions and records them. It does not act on your business without a decision, a gate and a record." },
];

/** The five tiers (roadmap.md §1) — architecture in plain words. Tiers are how
 * it is built and in what order; products are what someone opens. */
export const tiers: { code: string; name: string; plain: string; state: string }[] = [
  { code: "T1", name: "Graph Platform", plain: "Connect the databases you run, load data, ask in plain English or a query language, run analytics, and see all of it on a canvas.", state: "Mostly built" },
  { code: "T2", name: "Knowledge", plain: "Turn a modelled graph into a bounded, governed Domain — the agreed source of truth for one part of your business.", state: "Partly built" },
  { code: "T3", name: "Agents", plain: "Named, scoped actors that work on those domains — and serve them to the AI tools you already use.", state: "In build" },
  { code: "T4", name: "Governance", plain: "Record, gate, inventory and retire everything agents do. A human yes before anything changes.", state: "In build" },
  { code: "T5", name: "Decision Intelligence", plain: "Branch a scenario, propagate it through the graph, compare outcomes — before you commit.", state: "Vision" },
];

/** The six products (platform.md §2) — defined by the job each does.
 * Studio is the workspace, not a seventh product. */
export const products6: { id: string; name: string; tier: string; job: string; notItsJob: string }[] = [
  { id: "ingestion", name: "Ingestion", tier: "T1", job: "Where knowledge comes from and how it stays current — bind your databases, import datasets, keep everything fresh.", notItsJob: "Deciding what the data means, or storing it." },
  { id: "modeller", name: "Modeller", tier: "T2", job: "The visual ontology editor — every definition: what things are, how they relate, what the rules are. Written once, inherited everywhere.", notItsJob: "Holding data or executing anything." },
  { id: "explorer", name: "Explorer", tier: "T1", job: "Asking and seeing — plain-English questions with the query in the open, answers on an interactive canvas with their evidence.", notItsJob: "Dashboards and BI — never ours." },
  { id: "domains", name: "Domains", tier: "T2", job: "The boundary and the artifact — a bounded body of knowledge you can version, export as a package, and install elsewhere.", notItsJob: "Authoring the content inside it." },
  { id: "agents", name: "Agents", tier: "T3", job: "Named actors with a scope and a procedure — reviewable like documents, never scripts, revocable in one action.", notItsJob: "Granting itself permission." },
  { id: "governance", name: "Governance", tier: "T4", job: "Where people and agents choose, and the record of it — approvals, the ledger, the register of every agent, the stop for all of it.", notItsJob: "Doing the work, or deciding what is true." },
];

/** Open source and what is paid (platform.md §5 · D19 · D20). */
export const openPaid = {
  licence: "Apache 2.0 — the whole platform, not a permissive client library wrapped around a commercial core.",
  rows: [
    { label: "Open source", body: "All six products — Ingestion · Modeller · Explorer · Domains · Agents · Governance — self-hosted, air-gapped, Apache 2.0." },
    { label: "Paid", body: "Enterprise: SSO/OIDC · role-based access control · teams and orgs · retention policies · compliance exports · SLA and air-gap support." },
    { label: "Paid, later", body: "Certified domain packages · training and certification · OEM embedding." },
    { label: "Never", body: "Hosted SaaS." },
  ],
  principle: "Safety is free, scale is paid. Nothing that makes AI safe to run — the read-only guard, the ledger, approval gates, the kill switch, the agent register — is ever behind a paywall. What is paid is what an organisation needs rather than what a deployment needs: who may do what, how long records are kept, what the auditor gets, and who answers the phone.",
};
