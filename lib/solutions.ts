import type { LucideIcon } from "lucide-react";
import {
  MessageSquareCode,
  Telescope,
  LifeBuoy,
  FlaskConical,
  Siren,
  ShieldAlert,
  FileCheck,
  TrendingUp,
  Radar,
} from "lucide-react";

/**
 * Solutions registry — data derived from .knowledge/solutions.md (which is the
 * editable source; keep the two in sync). Two navigation dimensions:
 * vertical industries and horizontal functions. The solution catalog is the
 * technical implementation layer both dimensions point into; descriptions and
 * patterns come verbatim from .knowledge/usecases.md.
 */

export interface Solution {
  /** URL segment, e.g. "kyc-aml-investigator". */
  slug: string;
  name: string;
  /** Use-case reference in .knowledge/usecases.md, e.g. "UC6". */
  uc: string;
  /** The problem it removes (buyer's view). */
  problem: string;
  /** Verbatim description from .knowledge/usecases.md. */
  description: string;
  /** Agentic patterns from .knowledge/usecases.md. */
  patterns: string[];
  /** Marketing product ids (lib/marketing-products.ts) it stands on. */
  products: string[];
  icon: LucideIcon;
}

export interface IndustrySegment {
  /** Anchor/URL segment, e.g. "banking-financial-services". */
  slug: string;
  name: string;
  /** Hot agentic domains, from .knowledge/solutions.md. */
  domains: string;
  /** Catalog solution slugs serving this segment. */
  solutions: string[];
}

export const solutions: Solution[] = [
  {
    slug: "graph-query-copilot",
    name: "Graph query copilot",
    uc: "UC1",
    problem: "Analysts wait on graph specialists to write Cypher/Gremlin",
    description:
      "A user asks a question in natural language; the agent interprets intent, grounds it against the graph ontology, generates a Cypher query, validates and executes it, and returns an explained result. Failed or corrected queries are stored as learnings, so the agent's query generation improves with every interaction.",
    patterns: [
      "schema-grounded generation",
      "self-correction loop",
      "episodic memory",
      "reinforcement from user feedback",
    ],
    products: ["ontology", "graph-engine", "agents", "studio"],
    icon: MessageSquareCode,
  },
  {
    slug: "deep-research-agent",
    name: "Deep research agent",
    uc: "UC2",
    problem: "Days of manual research per question, unverifiable citations",
    description:
      "Given an open-ended research question, a planner decomposes it into a dynamic graph of research tasks executed by parallel searcher agents; a critic drives iterative re-planning until coverage is sufficient. The final report is synthesized with verified citations only.",
    patterns: [
      "dynamic plan-and-execute",
      "parallel fan-out",
      "evaluator–optimizer loop",
      "re-planning",
      "citation verification",
    ],
    products: ["agents"],
    icon: Telescope,
  },
  {
    slug: "support-triage",
    name: "Self-improving support triage",
    uc: "UC3",
    problem:
      "Ticket backlog; institutional knowledge trapped in senior agents",
    description:
      "Incoming tickets are triaged, enriched, and either auto-resolved from a learned playbook or escalated to a human. Every human resolution and satisfaction signal is fed back as a reward, reinforcing which playbook entries and retrieval strategies the agent trusts — the agent measurably improves without retraining the model.",
    patterns: [
      "long-term semantic memory",
      "reinforcement from outcomes",
      "human escalation",
      "confidence routing",
    ],
    products: ["agents"],
    icon: LifeBuoy,
  },
  {
    slug: "agent-quality-harness",
    name: "Agent quality harness",
    uc: "UC4",
    problem: "Agents ship on vibes; regressions reach production",
    description:
      "A harness that continuously stress-tests the platform's other agents: it generates adversarial and regression scenarios, replays them against candidate agent versions in a sandbox, scores them with a judge panel, and gates deployment. Failures become new test cases and drive automatic prompt/exemplar optimization — the harness is how agents earn the right to ship.",
    patterns: [
      "harnessing",
      "LLM-as-judge panel",
      "scenario generation",
      "regression gating",
      "self-optimization loop",
    ],
    products: ["agents", "simulation"],
    icon: FlaskConical,
  },
  {
    slug: "incident-response",
    name: "Incident response & remediation",
    uc: "UC5",
    problem:
      "On-call toil; the same incident diagnosed from scratch every time",
    description:
      "On an alert, the agent investigates across observability tools, forms a root-cause hypothesis, and proposes a remediation plan; destructive actions require human approval while read-only diagnostics run autonomously. Every resolved incident is distilled into runbook memory, so recurring incidents are diagnosed faster and eventually auto-remediated.",
    patterns: [
      "effect-gated autonomy",
      "human-in-the-loop",
      "tool orchestration",
      "runbook memory",
      "post-incident learning",
    ],
    products: ["agents", "graph-engine"],
    icon: Siren,
  },
  {
    slug: "kyc-aml-investigator",
    name: "KYC / AML investigator",
    uc: "UC6",
    problem: "Compliance analysts drowning in alerts, 95% false positives",
    description:
      "A transaction-monitoring alert triggers an agent that assembles an evidence dossier — traversing the entity-relationship graph for ultimate beneficial owners, screening sanctions/PEP lists, and pulling adverse media — then scores the risk and drafts a Suspicious Activity Report for a compliance officer to approve. Every step is evidence-linked and audit-logged, because the regulator reads the trail, not the summary.",
    patterns: [
      "entity-graph traversal",
      "multi-source evidence gathering",
      "mandatory human gate",
      "regulatory audit trail",
      "outcome-reinforced alert scoring",
    ],
    products: ["ontology", "graph-engine", "agents"],
    icon: ShieldAlert,
  },
  {
    slug: "claims-processing",
    name: "Claims straight-through processing",
    uc: "UC7",
    problem: "Every claim touched by hand; leakage vs. delay trade-off",
    description:
      "From first notice of loss, the agent extracts structured facts from documents and photos, checks coverage against the policy rules, scores fraud signals, and settles low-value clean claims straight through — no human touch — while routing everything above threshold to an adjuster with a pre-built assessment. Touchless-claim rate and leakage are the KPIs; adjuster overrides feed back into the routing thresholds.",
    patterns: [
      "document intelligence",
      "rules + LLM hybrid decisioning",
      "threshold-based straight-through routing",
      "fraud-signal scoring",
      "feedback-tuned thresholds",
    ],
    products: ["agents", "simulation"],
    icon: FileCheck,
  },
  {
    slug: "autonomous-data-analyst",
    name: "Autonomous data analyst",
    uc: "UC8",
    problem:
      "BI queue; ambiguous questions answered with wrong assumptions",
    description:
      "A user asks an analytical question in natural language; the agent clarifies ambiguity conversationally, plans the analysis, then writes and executes SQL/Python in a sandbox — inspecting outputs and repairing its own code on errors — until it can answer with charts and a stated methodology. Learned dataset semantics (column meanings, gotchas, definitions confirmed by users) accumulate in memory so later analyses start smarter.",
    patterns: [
      "code-as-action",
      "sandboxed execution",
      "conversational clarification",
      "schema-grounded generation",
      "self-correcting execution loop",
      "dataset-semantics memory",
    ],
    products: ["agents", "ontology"],
    icon: TrendingUp,
  },
  {
    slug: "ambient-operations-monitor",
    name: "Ambient operations monitor",
    uc: "UC9",
    problem: "Nobody watches everything; alert fatigue buries the real signal",
    description:
      "An always-on supervisor agent watches event streams (metrics, tickets, news, portal statuses) and decides for itself what deserves attention — ignoring noise, delegating investigation to specialist worker agents (including a browser agent for portals with no API), and proposing actions before anyone asks. Operator reactions to what it surfaces (acted on vs. dismissed) reinforce its attention policy, so it interrupts less and matters more over time.",
    patterns: [
      "ambient event-driven proactivity",
      "supervisor–worker delegation",
      "attention policy",
      "computer/browser use",
      "reinforcement from operator feedback",
      "effect-gated actions",
    ],
    products: ["agents", "studio"],
    icon: Radar,
  },
];

/** Vertical industries — the enterprise entry points. */
export const verticals: IndustrySegment[] = [
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    domains:
      "KYC/AML investigation, fraud triage, credit underwriting, loan processing, regulatory reporting, reconciliation, wealth-advisory copilots",
    solutions: ["kyc-aml-investigator"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    domains:
      "Claims processing (FNOL → settlement), underwriting, policy servicing, fraud/SIU referral, subrogation",
    solutions: ["claims-processing"],
  },
  {
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    domains:
      "Prior authorization, clinical documentation, revenue-cycle management, patient intake & scheduling, drug-discovery research agents, pharmacovigilance, clinical-trial matching",
    solutions: ["deep-research-agent", "claims-processing"],
  },
  {
    slug: "legal",
    name: "Legal",
    domains:
      "Contract review & redlining, due diligence, e-discovery, legal research, compliance monitoring, IP portfolio management",
    solutions: ["deep-research-agent"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    domains:
      "Customer service, product catalog enrichment, dynamic pricing, demand forecasting, returns processing, marketplace seller support",
    solutions: ["support-triage"],
  },
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    domains:
      "Supply chain disruption response, predictive maintenance triage, quality-inspection workflows, procurement/sourcing, production planning, technical documentation Q&A",
    solutions: ["ambient-operations-monitor"],
  },
  {
    slug: "logistics-transportation",
    name: "Logistics & Transportation",
    domains:
      "Shipment exception handling, route/load optimization, customs documentation, carrier negotiation, freight audit",
    solutions: ["ambient-operations-monitor"],
  },
  {
    slug: "telecom",
    name: "Telecom",
    domains:
      "Network incident response, customer care & retention, order fallout resolution, field-service dispatch",
    solutions: ["incident-response"],
  },
  {
    slug: "energy-utilities",
    name: "Energy & Utilities",
    domains:
      "Grid/asset monitoring, outage response, regulatory compliance filings, trading-desk research, field inspection reporting",
    solutions: ["ambient-operations-monitor"],
  },
  {
    slug: "public-sector",
    name: "Public Sector / Government",
    domains:
      "Benefits eligibility processing, permit/license workflows, citizen service desks, procurement review, casework triage",
    solutions: ["claims-processing"],
  },
  {
    slug: "real-estate-construction",
    name: "Real Estate & Construction",
    domains:
      "Lease abstraction, property management ops, bid/tender analysis, project document control, zoning/permit research",
    solutions: ["deep-research-agent"],
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    domains:
      "Content localization, rights & royalties management, content moderation, personalized content assembly",
    solutions: ["agent-quality-harness"],
  },
  {
    slug: "education",
    name: "Education",
    domains:
      "Tutoring/learning companions, admissions & enrollment processing, grading assistance, curriculum generation",
    solutions: [],
  },
  {
    slug: "travel-hospitality",
    name: "Travel & Hospitality",
    domains:
      "Booking/rebooking agents, disruption handling, concierge services, revenue management",
    solutions: ["ambient-operations-monitor"],
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    domains:
      "Agronomy advisory, subsidy/compliance paperwork, supply coordination (earlier stage)",
    solutions: [],
  },
];

/** Horizontal functions — cross-industry, the SME entry points. Ordered. */
export const horizontals: IndustrySegment[] = [
  {
    slug: "customer-support",
    name: "Customer support & service",
    domains:
      "Ticket triage & resolution, voice agents, chat deflection — the single biggest deployment area and where most SMEs start",
    solutions: ["support-triage"],
  },
  {
    slug: "sales-revops",
    name: "Sales & RevOps",
    domains:
      "Lead enrichment/qualification, outbound (SDR agents), CPQ/quoting, CRM hygiene, meeting follow-ups",
    solutions: [],
  },
  {
    slug: "marketing",
    name: "Marketing",
    domains:
      "Campaign generation, SEO/content production, personalization, brand-compliance review",
    solutions: ["agent-quality-harness"],
  },
  {
    slug: "software-engineering-it",
    name: "Software engineering & IT",
    domains:
      "Coding agents, SRE/incident response, QA automation, IT helpdesk, security operations (SOC triage)",
    solutions: ["agent-quality-harness", "incident-response"],
  },
  {
    slug: "finance-accounting",
    name: "Finance & accounting",
    domains:
      "AP/AR automation, invoice processing, expense auditing, month-end close, reconciliation, FP&A analysis",
    solutions: ["claims-processing"],
  },
  {
    slug: "hr-recruiting",
    name: "HR & recruiting",
    domains:
      "Candidate screening/scheduling, onboarding, HR helpdesk, performance-cycle support",
    solutions: ["support-triage"],
  },
  {
    slug: "procurement",
    name: "Procurement",
    domains:
      "Supplier discovery, RFP drafting/analysis, contract compliance, spend analysis",
    solutions: ["deep-research-agent"],
  },
  {
    slug: "data-analytics",
    name: "Data & analytics",
    domains:
      "NL-to-SQL/BI copilots, NL-to-graph-query, data-quality monitoring, pipeline incident response",
    solutions: ["graph-query-copilot", "autonomous-data-analyst"],
  },
  {
    slug: "compliance-risk-audit",
    name: "Compliance, risk & audit",
    domains:
      "Policy monitoring, control testing, audit evidence gathering — heaviest in regulated verticals",
    solutions: ["kyc-aml-investigator"],
  },
  {
    slug: "back-office-document-ops",
    name: "Back-office document operations",
    domains:
      "Any workflow that is documents in → decisions out: order entry, form processing, data entry into legacy portals via browser agents",
    solutions: ["claims-processing", "ambient-operations-monitor"],
  },
];

export function listSolutions(): Solution[] {
  return solutions;
}

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

/** Segments (vertical + horizontal) that reference a given solution. */
export function segmentsForSolution(slug: string): {
  verticals: IndustrySegment[];
  horizontals: IndustrySegment[];
} {
  return {
    verticals: verticals.filter((v) => v.solutions.includes(slug)),
    horizontals: horizontals.filter((h) => h.solutions.includes(slug)),
  };
}
