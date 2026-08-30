import type { Status } from "./platform";

/* ========================================================================== */
/* Mirrors `company/mvp/08-2026.2/solutions.md` — the nine solutions, the     */
/* universal vs industry-triggered split (§3), and the sixteen-industry sweep */
/* (§4). Add to the plan first, then mirror here — never invent entries.      */
/*                                                                            */
/* The naming rule (solutions.md §1): if the name is a thing we built it is a */
/* product or a feature; if it is something the customer can now do it is a   */
/* solution. Solutions are verb-first, in the customer's voice. `role` is the */
/* technical name — it sells worse and it gets found better, so it renders as */
/* the subhead and the SEO title, never as the heading.                       */
/* ========================================================================== */

/** INTERNAL ONLY — never rendered on a public surface.
 * Universal = sells with no vertical work; domain = needs a Domain package to
 * become concrete. This is go-to-market vocabulary: it belongs in the plan and
 * in this file, not in anything a visitor reads. */
export type SolutionReach = "universal" | "domain";

export interface Solution {
  /** URL slug — /solutions/<id> */
  id: string;
  /** The solution name: verb-first, what the customer can now do. */
  name: string;
  /** The technical role it plays — subhead and SEO title, never the heading. */
  role: string;
  /** One line, for cards and the nav. */
  line: string;
  /** The longer statement, for the page lead. */
  body: string;
  /** Products and features it is delivered with (products.md §2). */
  deliveredWith: string[];
  /** Capabilities products.md §2 does not yet list — shown as an honest gap. */
  gaps?: string[];
  /** INTERNAL ONLY — see SolutionReach. Never render this. */
  reach: SolutionReach;
  status: Status;
  /** Industries that pull this one hardest (solutions.md §4). */
  industries: string[];
}

export const solutions: Solution[] = [
  {
    id: "model-your-domain",
    name: "Model your domain",
    role: "Ontology editor",
    line: "Write down what your world means, once — instead of leaving it in six people's heads.",
    body: "Point Invana at a database you already run and it drafts the model from what is actually there. Refine it on a canvas, publish it, version it. From then on it is the definition of record: the same names, rules and boundaries whether a person is exploring or an agent is asking.",
    deliveredWith: [
      "Modeller — introspection drafts the model from your database",
      "Modeller — generative modelling from a prose description",
      "Modeller — draft → publish, so work in progress never affects live answers",
      "Modeller — versions and migrations: same question, same answer when the model moves on",
      "Modeller — validation against the database as it actually is",
    ],
    reach: "universal",
    status: "shipping",
    industries: ["Every industry — this is the entry point"],
  },
  {
    id: "adopt-your-industry-standard",
    name: "Adopt your industry's standard",
    role: "Standards adapter",
    line: "Map your data onto the published standard your industry already speaks.",
    body: "Some industries do not want to author a model — they want to adopt the one their regulator, exchange or profession already publishes, and map their own names onto it. Invana imports the standard, aligns your vocabulary to it without replacing it, and shows you the coverage gap.",
    deliveredWith: [
      "Modeller — industry standards aligned: FIBO · SNOMED / FHIR · GS1 · IAB · ISO 27001 · schema.org",
      "Modeller — map your names to theirs rather than replacing them, with a coverage check",
      "Modeller — Lenses: every imported standard becomes a named, citable viewpoint",
    ],
    reach: "domain",
    status: "building",
    industries: [
      "Audit, assurance & compliance advisory",
      "Banking & capital markets (FIBO)",
      "Healthcare (SNOMED / FHIR)",
      "Supply chain & logistics (GS1)",
      "Media & advertising (IAB)",
    ],
  },
  {
    id: "resolve-your-entities",
    name: "Resolve your entities",
    role: "Entity resolution engine",
    line: "Know when two records are the same real-world thing — and see why.",
    body: "One customer across six accounts. One patient across three systems. One asset the scanner, the CMDB and the cloud inventory each call something different. Invana proposes the match with the evidence attached, and a person reviews it on the canvas before anything is merged.",
    deliveredWith: [
      "Ingestion — Stitcher maps dataset types onto model concepts",
      "Ingestion — every node carries its source record",
      "Explorer — merge and split reviewed on the canvas, with the evidence beside it",
    ],
    gaps: ["A matching engine — not yet a feature row in the plan"],
    reach: "domain",
    status: "planned",
    industries: [
      "Banking & insurance",
      "Healthcare (the master patient index job)",
      "Retail & e-commerce",
      "Supply chain",
      "Public sector & civic",
      "Cybersecurity",
    ],
  },
  {
    id: "ground-your-agents",
    name: "Ground your agents",
    role: "Bounded-context server",
    line: "The AI tools your team already uses answer from your model — or say they can't.",
    body: "The published model becomes a scoped, governed slice served to the agents you already run. The query is shown before it runs, every answer carries the records it came from, and a question outside the model comes back unanswered rather than invented. An agent can never know more than the person it acts for.",
    deliveredWith: [
      "Agents — a deployment MCP endpoint, read-only",
      "Agents — per-agent endpoints with scoped, revocable tokens",
      "Explorer — one guarded path for every read, in English or in the query language",
      "Governance — grants at the grain of your model",
    ],
    reach: "universal",
    status: "building",
    industries: ["Every industry", "Software & platform engineering first"],
  },
  {
    id: "trace-impact",
    name: "Trace impact",
    role: "Blast-radius analyzer",
    line: "See what breaks, what is exposed, and what connects to what.",
    body: "The question retrieval cannot answer: not what looks similar, but what is actually connected, and how far it reaches. Which products use this part. Who supplies the supplier. What loses power if this asset fails. What a compromised credential can touch. The affected set arrives with the path that connects it.",
    deliveredWith: [
      "Explorer — traversal and the algorithm querysets, in both Cypher and Gremlin",
      "Explorer — the answer on an interactive canvas, with its records",
      "Ingestion — one query layer over every graph database you run",
    ],
    reach: "domain",
    status: "shipping",
    industries: [
      "Manufacturing & supply chain",
      "Energy & utilities",
      "Telecom",
      "Banking (counterparty exposure)",
      "Software & platform engineering",
      "Cybersecurity (attack paths)",
    ],
  },
  {
    id: "remember-what-was-decided",
    name: "Remember what was decided",
    role: "Decision memory",
    line: "What was asked, what was decided, and how it turned out — with provenance.",
    body: "Not conversation recall. The record: who asked, what ran, what came back, on which version of the model, and what the outcome was. It survives the analyst who leaves and the quarter that ends, and it answers the question every reviewer asks — why did we decide that, last time?",
    deliveredWith: [
      "Governance — one append-only record for people and agents",
      "Governance — a declared outcome measure, set before anyone knew the answer",
      "Governance — provenance and retention",
    ],
    gaps: ["Scoped recall served over the agent endpoint — not yet a feature row in the plan"],
    reach: "universal",
    status: "building",
    industries: [
      "Every regulated industry",
      "Audit & assurance",
      "Cybersecurity (alert disposition history)",
    ],
  },
  {
    id: "coordinate-your-agents",
    name: "Coordinate your agents",
    role: "Shared world model",
    line: "Many agents, one governed picture — instead of passing context between them.",
    body: "Multi-agent systems today coordinate by stuffing context into each other's prompts. The governed model is the alternative: one world every agent reads from, and eventually writes back to under approval, so they share a picture rather than a summary of one.",
    deliveredWith: [
      "Agents — an agent is a spec: identity, scope, model binding, a flow of tasks",
      "Agents — workflows as declared documents, never arbitrary code",
      "Domains — the boundary the shared picture lives inside",
      "Governance — approval on the change, not the capability",
    ],
    gaps: ["A write task class, validated against the published model — not yet a feature row in the plan"],
    reach: "universal",
    status: "planned",
    industries: ["Every industry running more than one agent"],
  },
  {
    id: "govern-your-agents",
    name: "Govern your agents",
    role: "Operating model for agents",
    line: "What they may know, what they may decide alone, who approves, and how you stop them.",
    body: "Grants at the grain of your model rather than opaque tool names. An autonomy dial that is granted rather than assumed and revocable in one action. Approval on the exact diff before a change applies. Every agent registered, retirable, and stoppable — and one record covering people and agents alike.",
    deliveredWith: [
      "Governance — grants: domain → type → relationship → property, with deny-lists",
      "Governance — effective scope is the agent's grant ∩ the requester's",
      "Governance — the autonomy dial, approval gates and an approvals queue",
      "Governance — every agent on one page: owner, scope, last activity, retirement",
      "Governance — the kill switch: per agent, per domain, or deployment-wide",
    ],
    reach: "universal",
    status: "building",
    industries: [
      "Every industry deploying agents",
      "Security teams as the buyer, in any industry",
    ],
  },
  {
    id: "test-before-you-commit",
    name: "Test before you commit",
    role: "Scenario engine",
    line: "Branch the world, propagate the change, and compare — before anything is real.",
    body: "A scenario as a copy-on-write view of your domain, never a mutation of the live graph. Change the rule, fail the supplier, raise the limit — then see what moves, side by side with the reasoning that produced each outcome.",
    deliveredWith: [
      "Simulate — branch a domain as a copy-on-write view",
      "Simulate — propagate impact through the graph",
      "Simulate — compare branches, each with its reasoning",
    ],
    reach: "domain",
    status: "planned",
    industries: [
      "Supply chain",
      "Energy & utilities",
      "Banking (limits and exposure)",
      "Manufacturing",
    ],
  },
];

export const solutionArc =
  "model → adopt → resolve → ground → trace → remember → coordinate → govern → test";

/** The sixteen-industry sweep the shelf was derived from (solutions.md §4).
 * A solution earns its place by recurring here, not by being mentioned once. */
export const industrySweep: { industry: string; question: string; actsAs: string }[] = [
  { industry: "Banking & capital markets", question: "What is our exposure to this counterparty, through everything?", actsAs: "Exposure analyzer · entity resolver · FIBO adapter" },
  { industry: "Insurance", question: "Is this claimant connected to prior claims?", actsAs: "Link analyzer · entity resolver" },
  { industry: "Healthcare providers", question: "Is this the same patient? What does this code mean?", actsAs: "Entity resolver · SNOMED / FHIR adapter" },
  { industry: "Pharma & life sciences", question: "What connects this target, compound, trial and paper?", actsAs: "Research knowledge model · context server" },
  { industry: "Manufacturing", question: "Which products use this part?", actsAs: "BOM impact analyzer" },
  { industry: "Supply chain & logistics", question: "Who supplies my supplier?", actsAs: "Multi-tier dependency analyzer · GS1 adapter" },
  { industry: "Energy & utilities", question: "What loses power if this asset fails?", actsAs: "Network impact analyzer" },
  { industry: "Telecom", question: "What services ride this circuit?", actsAs: "Dependency analyzer" },
  { industry: "Retail & e-commerce", question: "One customer across channels — and what counts as a category?", actsAs: "Entity resolver · definition authority" },
  { industry: "Media & advertising", question: "Whose taxonomy are we using?", actsAs: "IAB adapter · definition authority" },
  { industry: "Legal", question: "What connects these parties, contracts and obligations?", actsAs: "Link analyzer · obligation model" },
  { industry: "Public sector & civic", question: "Which programmes touch this person or place?", actsAs: "Entity resolver · link analyzer" },
  { industry: "Software & platform engineering", question: "Who owns this service, and what depends on it?", actsAs: "Dependency analyzer · context server for coding agents" },
  { industry: "Cybersecurity", question: "Is this the same asset? What can this credential reach?", actsAs: "Entity resolver · attack-path analyzer · agent governance" },
  { industry: "Audit, assurance & compliance", question: "Does this client's data actually satisfy the framework?", actsAs: "Standards adapter · evidence trail · decision memory" },
  { industry: "Climate & public-interest research", question: "Where did this claim come from?", actsAs: "Provenance trail · link analyzer" },
];
