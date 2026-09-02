/**
 * Platform content registry — the single source of truth for the marketing
 * site's platform story: the ratified hero, the five how-it-works steps, the
 * seven capability groups, the six features, the commitments, the personas,
 * the honest boundary and the open-vs-paid line.
 *
 * Mirrors the company plan of record `mvp/08-2026.2/products.md`. Do not invent
 * entries here; add them to the plan first, then mirror them.
 *
 * TRIMMED 01-09-2026: the pre-inversion exports (layers, capabilities,
 * capabilityGroups, coordinates, rivals, evidence, currents, useCases, journey,
 * startingLine, ecosystem) are gone. They described the four-layer L1-L4 story
 * that D9 and the 08-2026.2 inversion replaced, and the only thing still
 * importing them was a component nothing rendered. Recoverable from git.
 *
 * NAME REUSED, DIFFERENT SHAPE: `capabilityGroups` below is NOT the deleted
 * pre-inversion export of the same name. It is the 02-09-2026 rename of
 * `featureGroups` — when the six became *features* of the platform (D31), the
 * things inside them could no longer also be called features. Old export:
 * four L1-L4 layers. New export: seven groups of capabilities, six of them
 * owned by one of the six features.
 *
 * Scenario simulation is OUT (founder directive, 31-08-2026: "remove
 * simulation, we only want to do impact analysis but not simulation yet").
 * Branch / propagate / compare is not a capability, not a feature and not a
 * roadmap entry - it does not appear on any surface until it is decided again.
 * Impact analysis - "what breaks if this fails" - stays and ships, because a
 * blast-radius question is a multi-hop traversal the grounded asking path
 * already answers. See company/mvp/08-2026.2/products.md §2.
 */

/* -------------------------------------------------------------------------- */
/* Status vocabulary                                                          */
/*                                                                            */
/* Build status: what exists in the code. Deliberately distinct from the      */
/* integration SUPPORT levels in `lib/integration-status.ts`, which answer a   */
/* different question ("have we run this against a live instance?"). The two   */
/* render as visibly different chips so a reader who has learned one does not  */
/* misread the other - see StatusChip vs IntegrationStatusChip.                */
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

/* ========================================================================== */
/* 08-2026.2 — the current plan of record                                     */
/*                                                                            */
/* Everything below mirrors `company/mvp/08-2026.2/products.md` (§1 hero,     */
/* How it works, the capability grid, §2 the six features, §5 open vs paid). */
/* Statuses live in products.md §2 and move only on code evidence recorded    */
/* in §6 — never here first.                                                  */
/* ========================================================================== */

/**
 * The ratified hero (products.md §1 — one home; do not re-word here).
 *
 * Four strings because there are four surfaces with four different limits — not
 * four ways of saying the same thing:
 *
 *   tagline       h1                        the claim
 *   description   hero subhead + OG card    ~2 lines
 *   titleTag      <title>                   =<60 chars, or Google truncates
 *   metaDescription  <meta name="description"> ~160 chars, carries the long tail
 *
 * (metaDescription was `categoryLine` until 02-09-2026 — the old name said what
 * the string once was, not what it feeds.)
 *
 * They repeat "ontology", "knowledge graph" and "AI agents" deliberately: each
 * surface is indexed on its own. Wording history, the term-placement plan and
 * the reason "operating system" is ours to say all live in website-content.md
 * §1 — do not restate any of it here.
 */
export const hero = {
  tagline: "An ontology-governed operating system for humans and AI agents.",
  /* "on your own infrastructure" added 02-09-2026 (founder). Not decoration:
     this string is also the OG/Twitter description, and an unfurl renders
     title + description only — no kickers — so every pasted link was silent on
     the one fact a privacy-minded reader needs. Same argument that kept
     "Open-source" here. Deliberately NOT the word "self-hosted": that chip sits
     40px above it on the page, and a verbatim echo makes the strip look
     pointless. Barred in this string: "private"/"privacy" (a category we would
     have to defend) and an unqualified "nothing leaves your network" (false the
     moment a hosted provider is bound — website-content.md §1).
     Revised 02-09-2026 (final): "open-source" now modifies a noun of its own —
     "platform" — because "Open-source knowledge graphs" bound the adjective to
     the graphs, which are the customer's, not ours. "on your own
     infrastructure" and "answer by answer" were traded for the two verbs; the
     self-hosting fact is back to living only in the kicker, which unfurls do
     not render. "platform" is retired as a menu/page/doc name only, not as an
     ordinary noun in a sentence. No opening article: the tagline above opens
     "An", and a second article-plus-noun-phrase beneath it repeats the frame. */
  description:
    "Open-source platform to model and build knowledge graphs your AI agents use as grounded context and your people can audit.",
  kickers: ["Open source", "Self-hosted", "Governed"],
  titleTag: "Invana — Ontology-governed OS for humans and AI agents",
  metaDescription:
    "Open-source, self-hosted ontology and knowledge graph platform for governed AI agents — model your domain, ask in plain English, serve bounded context over MCP.",
};

/** How it works — five steps, written for a reader who runs a team, not a
 * terminal. Each step carries a plain-language example. */
/**
 * The three questions the `why-model` band opens on.
 *
 * They were the first three sentences of a five-clause standfirst (founder,
 * 02-09-2026 — the same "too much text" call as the cells below them). As
 * chips they are read in a glance and the sentence under them only has to
 * carry the consequence.
 */
export const whyModelQuestions = [
  "Who owns what?",
  "What depends on what?",
  "What moved where?",
];

/**
 * The `why-model` band's three cells.
 *
 * They replaced two prose paragraphs (founder, 02-09-2026: "instead of soo
 * much text … add them as highlighting points or text in few boxes … more
 * readable instantly"). Same three claims in the same order the prose made
 * them — what it is, why it stays true, who it serves — one per cell so the
 * band is scannable at a glance.
 */
export const whyModel: { title: string; body: string }[] = [
  {
    title: "Written down once",
    body: "What a customer is. What an account is. How they connect. What the rules are.",
  },
  {
    title: "Live, not a wiki page",
    body: "Not a diagram that goes stale — the definition every answer is checked against.",
  },
  {
    title: "One model, two audiences",
    body: "People explore it and ask in plain English. AI tools get context they cannot step outside of.",
  },
];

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
    /* The example named five engines as though all five worked. Neo4j is the
       one we have run end to end; the rest sit on the open connector SPI and
       are marked `planned` in the feature grid and on /integrations. */
    example: "Neo4j today — with Memgraph, JanusGraph, Neptune and ArcadeDB on the same open connector SPI.",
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

/** The website capability grid — seven groups (products.md §2).
 * The pointer is the group's lead-in line; statuses come from products.md §2
 * and move only on the code evidence recorded in its §6. */
export interface CapabilityEntry {
  name: string;
  line: string;
  status: Status;
}
export interface CapabilityGroup {
  id: string;
  name: string;
  pointer: string;
  /**
   * The platform feature that owns this group of capabilities, or null where
   * the group is not one of the six.
   *
   * Added 01-09-2026. This page used to present six things and then seven
   * "capabilities" as two parallel lists with no stated relationship, and the
   * two used near-synonymous names (Modeller / Ontology Modelling, Explorer /
   * Exploring & Asking). A reader could not tell whether that was six things
   * renamed or thirteen things. It is six features plus self-hosting, which is
   * how all of them run rather than a feature of its own — so say that.
   *
   * Derived from each feature's job in products.md §2; not a new claim.
   */
  feature: string | null;
  capabilities: CapabilityEntry[];
}
export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "modelling",
    name: "Ontology Modelling",
    pointer: "Write your domain down once; everything else inherits it.",
    feature: "Modeller",
    capabilities: [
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
    pointer: "The graph database you already run, behind one layer.",
    feature: "Ingestion",
    /* SPLIT 01-09-2026. This was one row — "One query layer, every graph DB:
       Neo4j, Memgraph, JanusGraph, Neptune, ArcadeDB" — marked `shipping`,
       while the connector packages for the Gremlin family are not written
       (they are the "missing" list's fifth entry, and every other surface
       says so: /integrations marks all four Planned, and the homepage diagram
       caption reads "Neo4j is the connector we have run end to end"). A
       Shipping chip on the page headed "honestly marked" is the one place the
       status system cannot afford to be wrong. Two rows, two honest statuses. */
    capabilities: [
      { name: "One query layer — Neo4j today", line: "Connect over Bolt and ask through one client, so nothing you build is tied to a database vendor.", status: "shipping" },
      { name: "Every other engine, on the same SPI", line: "Memgraph, JanusGraph, Neptune and ArcadeDB behind the same open connector interface — both query dialects, one client.", status: "planned" },
      { name: "Your data stays put", line: "Invana connects to the databases you already run. No copies, no hosting, no data leaving your network.", status: "shipping" },
    ],
  },
  {
    id: "exploring",
    name: "Exploring & Asking",
    pointer: "See the graph, question it in plain English, check its working.",
    feature: "Explorer",
    capabilities: [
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
    feature: "Agents",
    capabilities: [
      { name: "Bounded context over MCP", line: "The AI tools you already run get a scoped, governed slice of the model — a stated boundary with evidence, not a pile of retrieved text.", status: "building" },
      { name: "Never more than the person", line: "An AI acting for someone can only see and do what that person could — the answer to the question every security reviewer asks.", status: "building" },
      { name: "Workflows as documents", line: "Procedures as declared steps, not scripts — versioned, reviewable, and recorded step by step by the engine.", status: "building" },
    ],
  },
  {
    id: "governing",
    name: "Governing People & Agents",
    pointer: "One record of who asked, what ran, what changed.",
    feature: "Governance",
    capabilities: [
      { name: "One record for people and agents", line: "A person's question and an AI's question are the same record with a different name on it — comparable, auditable, exportable.", status: "shipping" },
      { name: "Approve the change, not the capability", line: "See the exact change on the exact records before it applies — and a stop for everything, in one action.", status: "building" },
    ],
  },
  {
    id: "sharing",
    name: "Sharing Knowledge",
    pointer: "A domain as an artifact you can version, ship, and install.",
    feature: "Domains",
    capabilities: [
      { name: "Domain packages", line: "Export a domain — the model, the rules, the mappings — as a versioned package another team can install.", status: "planned" },
      { name: "Install anywhere", line: "An open format: install a package into any fresh deployment and mount your own data through it — no vendor cloud in the loop.", status: "planned" },
    ],
  },
  {
    id: "selfhosting",
    name: "Self-Hosting",
    pointer: "Your infrastructure, your models, nothing leaves.",
    feature: null,
    capabilities: [
      { name: "Runs anywhere you do", line: "One command to a working install; fully air-gapped if you need it; credentials encrypted at rest.", status: "shipping" },
      { name: "Local models", line: "Bring your own AI provider — hosted or entirely local, so questions never leave your network.", status: "shipping" },
    ],
  },
];

/** The four commitments (products.md §1) — plain-voice versions. */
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

/** What Invana does not do (products.md §4) — the honesty section.
 *
 * These are SCOPE boundaries only. "Hosted SaaS" was a row here until
 * 01-09-2026 and was removed by D27: how Invana is delivered is stated in the
 * present tense (self-hosted) on /pricing, never as a promise about what will
 * never exist. Do not re-add it, and do not add a row hinting the other way. */
export const notOurs = [
  { title: "Pipelines and ETL", why: "Airbyte, dbt and Fivetran do this well. We take validated data in." },
  { title: "BI dashboards", why: "Metabase and Superset exist. We export; they visualise." },
  { title: "An agent framework", why: "LangGraph, CrewAI and the model SDKs own that, free. Their agents are our clients, not our competitors." },
  { title: "Running your database", why: "The vendors do that. Bring your own." },
  { title: "Acting without a record", why: "Invana grounds decisions and records them. It does not act on your business without a decision, a gate and a record." },
];

/** The six platform features (products.md §2) — defined by the job each does.
 * Studio is the workspace, not a seventh.
 *
 * PUBLIC VOCABULARY (founder directive, 02-09-2026): on the site these six are
 * **features of one platform**, not products. The hero calls Invana an
 * "Open-source platform", so the page it points at cannot then hand the reader
 * six separate products — that is two product models in two scrolls. The plan
 * of record still files them under `products.md` because they are the things
 * that get built and will be organised as products later; the site does not
 * borrow that word. This reverses the 31-08-2026 line that retired "platform"
 * as a page name — see `decisions/2026-09-02-d31-platform-and-six-features.md`.
 *
 * INTERNAL, NEVER RENDERED: the T1–T5 tier each one sits on. Tiers are build
 * order and go-to-market sequencing — internal vocabulary that does not ship
 * (founder directive, 31-08-2026: "I don't want to see any such internal notes
 * in the entire website"). The mapping lives in
 * `company/mvp/08-2026.2/products.md` §2 and stays there. */
export const features6: { id: string; name: string; job: string; notItsJob: string }[] = [
  { id: "ingestion", name: "Ingestion", job: "Where knowledge comes from and how it stays current — bind your databases, import datasets, keep everything fresh.", notItsJob: "Deciding what the data means, or storing it." },
  { id: "modeller", name: "Modeller", job: "The visual ontology editor — every definition: what things are, how they relate, what the rules are. Written once, inherited everywhere.", notItsJob: "Holding data or executing anything." },
  { id: "explorer", name: "Explorer", job: "Asking and seeing — plain-English questions with the query in the open, answers on an interactive canvas with their evidence.", notItsJob: "Dashboards and BI — never ours." },
  { id: "domains", name: "Domains", job: "The boundary and the artifact — a bounded body of knowledge you can version, export as a package, and install elsewhere.", notItsJob: "Authoring the content inside it." },
  { id: "agents", name: "Agents", job: "Named actors with a scope and a procedure — reviewable like documents, never scripts, revocable in one action.", notItsJob: "Granting itself permission." },
  { id: "governance", name: "Governance", job: "Where people and agents choose, and the record of it — approvals, the ledger, the register of every agent, the stop for all of it.", notItsJob: "Doing the work, or deciding what is true." },
];

/** Open source and what is paid (products.md §3 · D19 · D20). */
export const openPaid = {
  licence: "Apache 2.0 — the whole platform, not a permissive client library wrapped around a commercial core.",
  rows: [
    { label: "Invana — open source", body: "All six features — Ingestion · Modeller · Explorer · Domains · Agents · Governance — self-hosted, air-gapped, Apache 2.0, free." },
    { label: "Invana Enterprise — paid", body: "Everything in the open-source edition, plus the organisation layer: SSO/OIDC · role-based access control · teams and orgs · retention policies · compliance exports · SLA and air-gap support. A licence on the same install, not a fork." },
    { label: "Paid, later", body: "Certified domain packages · training and certification · OEM embedding." },
    // Was `{ label: "Never", body: "Hosted SaaS." }` until 01-09-2026 — D27
    // withdrew the "never" promise, D28 set the two-edition shape and the
    // managed option. State the delivery model, not a forecast, and keep the
    // managed line to one sentence: no price, no SLA number, no signup flow.
    { label: "How it is delivered", body: "Self-hosted, both editions — you run it on your own infrastructure. Or, for Enterprise, we can host and operate it for you." },
  ],
  principle: "Safety is free, scale is paid. Nothing that makes AI safe to run — the read-only guard, the ledger, approval gates, the kill switch, the agent register — is behind a paywall. What is paid is what an organisation needs rather than what a deployment needs: who may do what, how long records are kept, what the auditor gets, and who answers the phone.",
};
