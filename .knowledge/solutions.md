# Solutions

How Invana's website should present *solutions* — derived from
[usecases.md](usecases.md) (the workflow shapes) and the task-orchestration
roadmap (the platform capabilities that make them credible), with the
industries map merged in below (who adopts them and why). Those docs are written from the
platform's point of view; this one reframes them from the buyer's point of
view.

## What counts as a solution

A solution is **a use-case shape × an industry entry point × the Invana
products it stands on**. A workflow qualifies when it passes the adoption
predictor:

1. **High volume of semi-structured cases** — tickets, alerts, claims, filings,
   questions.
2. **Heavy manual review load on a team** — people spend real per-case effort.
3. **Tolerance for a human gate on the tail** — the hard 10% can go to a
   person; the platform must route it there honestly.

Regulated verticals add a fourth requirement that Invana treats as baseline
everywhere: **human gates, audit trails, and effect-gated autonomy are not
nice-to-haves** — they are why the automation can be trusted at all.

## The common anatomy (every solution has this shape)

All nine use cases in usecases.md reduce to the same loop, and it maps 1:1
onto Invana's five layers — this is the story every solution page should tell:

| Stage of the loop | What happens | Invana layer / product |
|---|---|---|
| **Trigger** | A case arrives: alert, ticket, question, claim, event stream | Agents (ambient/event-driven or on-demand) |
| **Ground** | The case is grounded in the real world: entities, relationships, schema, policy | Modeller + Graph Engine |
| **Investigate** | Read-only agents gather evidence in parallel — tools, graph traversal, documents, browser | Agents (plan-and-execute, fan-out, workers) |
| **Weigh** | Strategies compared, risk scored, thresholds applied — *before* anything touches the real world | Simulation |
| **Decide** | Clean cases go straight through; the tail hits a human gate; destructive effects always gated | Agents (effect-gated autonomy, human gates) |
| **Act & record** | Approved actions execute; every step is evidence-linked and reversible | Audit + Reversibility layers |
| **Learn** | Outcomes reinforce what worked — playbooks, runbooks, exemplars, thresholds | Learning layer (memory + reinforcement) |
| **See** | Humans explore the case graph, the run, and the audit trail visually | Studio |

## Solution catalog

The nine use cases, reframed as sellable solutions. "Products" lists what each
one stands on; "Entry points" cross-references the by-industry view below.

| Solution | Problem it removes | Products | Entry points (verticals · horizontals) |
|---|---|---|---|
| **Graph query copilot** (UC1) | Analysts wait on graph specialists to write Cypher/Gremlin | Modeller · Graph Engine · Agents · Studio | Any data-owning org · Data & analytics |
| **Deep research agent** (UC2) | Days of manual research per question, unverifiable citations | Agents | Legal, Healthcare & Life Sciences, Real Estate · Procurement |
| **Self-improving support triage** (UC3) | Ticket backlog; institutional knowledge trapped in senior agents | Agents | Retail & E-commerce · Customer support, HR |
| **Agent quality harness** (UC4) | Agents ship on vibes; regressions reach production | Agents · Simulation | Media (judges) · Software engineering, Marketing |
| **Incident response & remediation** (UC5) | On-call toil; the same incident diagnosed from scratch every time | Agents · Graph Engine (topology) | Telecom, Energy & Utilities · Software engineering & IT |
| **KYC / AML investigator** (UC6) | Compliance analysts drowning in alerts, 95% false positives | Modeller · Graph Engine · Agents | Banking & Financial Services · Compliance, risk & audit |
| **Claims straight-through processing** (UC7) | Every claim touched by hand; leakage vs. delay trade-off | Agents · Simulation (thresholds) | Insurance, Healthcare, Public Sector · Finance & accounting, Back-office document ops |
| **Autonomous data analyst** (UC8) | BI queue; ambiguous questions answered with wrong assumptions | Agents · Modeller (semantics memory) | Any data-owning org · Data & analytics |
| **Ambient operations monitor** (UC9) | Nobody watches everything; alert fatigue buries the real signal | Agents · Studio | Manufacturing, Logistics, Energy, Travel · Back-office document ops (browser use) |

Notes on product mapping:

- **Agents appears in every row** — it is the orchestration engine underneath
  all solutions, which is why the source docs read as "mostly for agents."
  Solutions are how Agents becomes concrete.
- **Modeller / Graph Engine** carry the rows where grounding in an
  entity-relationship world model is the differentiator (UC1, UC6, UC8) — the
  graph is *why Invana's* version of these agents can explain themselves.
- **Simulation** carries the rows where weighing-before-acting is the value
  (UC4's sandbox replay, UC7's threshold routing) — and is the natural home of
  the existing supply-chain-risk use case on the site.
- **Studio** is the human window into any of them; it headlines where seeing
  the graph *is* the product (UC1, UC9 digests).

## By-industry view (secondary navigation)

The same catalog sliced by who adopts it. Two rules worth honoring on the site:

- **Enterprise vs. SME entry differs**: enterprises land in regulated verticals
  (banking, insurance, healthcare) where audit/gates are baseline; SMEs enter
  through horizontals (support, sales, finance ops) and buy **products, not
  platforms**. Solution pages should lead with the outcome, not the platform.
- The **horizontal functions are the SME entry points** — support triage (UC3)
  and back-office document ops (UC7-shaped) are the highest-volume doors.

### Vertical industries

| Industry | Hot agentic domains | Solutions |
|---|---|---|
| **Banking & Financial Services** | KYC/AML investigation, fraud triage, credit underwriting, loan processing, regulatory reporting, reconciliation, wealth-advisory copilots | KYC / AML investigator (UC6) |
| **Insurance** | Claims processing (FNOL → settlement), underwriting, policy servicing, fraud/SIU referral, subrogation | Claims straight-through processing (UC7) |
| **Healthcare & Life Sciences** | Prior authorization, clinical documentation/scribing, revenue-cycle management (coding, billing, denials), patient intake & scheduling, drug-discovery research agents, pharmacovigilance, clinical-trial matching | Deep research agent (UC2), Claims straight-through processing (UC7) |
| **Legal** | Contract review & redlining, due diligence, e-discovery, legal research, compliance monitoring, IP portfolio management | Deep research agent (UC2) |
| **Retail & E-commerce** | Customer service, product catalog enrichment, dynamic pricing, demand forecasting, returns processing, marketplace seller support | Self-improving support triage (UC3) |
| **Manufacturing & Industrial** | Supply chain disruption response, predictive maintenance triage, quality-inspection workflows, procurement/sourcing, production planning, technical documentation Q&A | Ambient operations monitor (UC9) |
| **Logistics & Transportation** | Shipment exception handling, route/load optimization, customs documentation, carrier negotiation, freight audit | Ambient operations monitor (UC9) |
| **Telecom** | Network incident response, customer care & retention, order fallout resolution, field-service dispatch | Incident response & remediation (UC5) |
| **Energy & Utilities** | Grid/asset monitoring, outage response, regulatory compliance filings, trading-desk research, field inspection reporting | Ambient operations monitor (UC9) |
| **Public Sector / Government** | Benefits eligibility processing, permit/license workflows, citizen service desks, procurement review, casework triage | Claims straight-through processing (UC7, same shape) |
| **Real Estate & Construction** | Lease abstraction, property management ops, bid/tender analysis, project document control, zoning/permit research | Deep research agent (UC2) |
| **Media & Entertainment** | Content localization, rights & royalties management, content moderation, personalized content assembly | Agent quality harness (UC4, judges) |
| **Education** | Tutoring/learning companions, admissions & enrollment processing, grading assistance, curriculum generation | — |
| **Travel & Hospitality** | Booking/rebooking agents, disruption handling, concierge services, revenue management | Ambient operations monitor (UC9) |
| **Agriculture** | Agronomy advisory, subsidy/compliance paperwork, supply coordination *(earlier stage)* | — |

### Horizontal functions (cross-industry — the SME entry points)

| # | Function | Agentic domains | Solutions |
|---|---|---|---|
| 1 | **Customer support & service** | Ticket triage & resolution, voice agents, chat deflection — the single biggest deployment area and where most SMEs start | Self-improving support triage (UC3) |
| 2 | **Sales & RevOps** | Lead enrichment/qualification, outbound (SDR agents), CPQ/quoting, CRM hygiene, meeting follow-ups | — |
| 3 | **Marketing** | Campaign generation, SEO/content production, personalization, brand-compliance review | Agent quality harness (UC4, judges) |
| 4 | **Software engineering & IT** | Coding agents (the most mature category), SRE/incident response, QA automation, IT helpdesk, security operations (SOC triage) | Agent quality harness (UC4), Incident response & remediation (UC5) |
| 5 | **Finance & accounting** | AP/AR automation, invoice processing, expense auditing, month-end close, reconciliation, FP&A analysis — very strong SME pull via accounting-platform integrations | Claims straight-through processing (UC7, same shape) |
| 6 | **HR & recruiting** | Candidate screening/scheduling, onboarding, HR helpdesk, performance-cycle support | Self-improving support triage (UC3) |
| 7 | **Procurement** | Supplier discovery, RFP drafting/analysis, contract compliance, spend analysis | Deep research agent (UC2) |
| 8 | **Data & analytics** | NL-to-SQL/BI copilots, NL-to-graph-query, data-quality monitoring, pipeline incident response | Graph query copilot (UC1), Autonomous data analyst (UC8) |
| 9 | **Compliance, risk & audit** | Policy monitoring, control testing, audit evidence gathering — cross-industry but heaviest in regulated verticals | KYC / AML investigator (UC6) |
| 10 | **Back-office document operations** | The quiet giant: any workflow that is "documents in → decisions out" — order entry, form processing, data entry into legacy portals via browser agents | Claims straight-through processing (UC7), Ambient operations monitor (UC9, browser use) |

### Where agentic AI helps teams the most

- **Enterprise teams** feel the most relief in **banking, insurance, and
  healthcare** — high-volume regulated document workflows where agents take
  clear, measurable per-case effort off people's plates — plus **software
  engineering agents** across every industry.
- **SME adoption** concentrates almost entirely in the horizontals — support,
  sales, marketing, bookkeeping — adopted as **products, not platforms**.
- **Regulated verticals** (banking, insurance, healthcare, public sector) are
  where human gates, audit trails, and effect-gated autonomy stop being
  nice-to-haves and become the baseline requirement.

## Website implications

- **Solutions nav** = the catalog above (by use case), with an industries
  index as a secondary dimension — not the current three placeholder use cases.
- **Solution page anatomy**: problem → the workflow diagram (each UC ships a
  mermaid flow in usecases.md — use them) → the common-anatomy table scoped to
  this solution → which products it stands on (link to product pages) → the
  human-gate/audit story → KPI(s) named in the UC (e.g. touchless-claim rate,
  leakage, time-to-resolution).
- **KPIs are part of the copy**: the source docs name measurable outcomes per
  use case; solution pages should state them rather than generic benefits.
- Existing site use cases fold in: fraud-detection → UC6's shape,
  knowledge-graph-explorer → UC1, supply-chain-risk → Simulation + UC9.
