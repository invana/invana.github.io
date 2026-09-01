# Invana — Homepage content export

> Exported from `app/(marketing)/page.tsx` and its section components, in page order.
> Content source of truth: the company plan of record `mvp/08-2026.1` (positioning **D9**,
> spearhead **D14**, competitive response **D15**) via `lib/platform.ts`.
> Supersedes the pre-D9 five-layer homepage (Context · Simulation · Learning · Audit ·
> Reversibility) — Simulation, Learning and Reversibility are roadmap capabilities of the
> Decisions layer (L4), not peer layers.

---

## Hero

*Kickers:* Open source · Self-hosted · MCP-native · Bring your own graph DB

<!-- "No SaaS" was the fifth kicker until 01-09-2026; removed by D27 (a promise
     about what will never exist, made in month one). "Self-hosted" already says
     what the visitor needs. -->


# Agents you can audit. Knowledge they can **trust.**

Invana is the open-source, self-hosted layer between your data and everyone's agents. It turns the graph databases you already run into **governed knowledge domains agents can reason over** — and turns agent behaviour into decisions you can audit, gate, and reverse.

**CTAs:** [Become a design partner](/contact) · [See the full feature map](/platform) · [GitHub](https://github.com/invana)

> Building in the open. Nothing here is a promise dressed as a product — every capability is marked shipping, in build, or planned.

### Decision ledger panel

```
LEDGER · atlas: kyc-aml                                              LIVE
09:41:02  agent:risk-analyst asks "exposure to sanctioned UBOs?"  ALLOWED
          ├ translate · schema-grounded → Cypher                VALIDATED
          ├ guard · mutation check before execution             READ-ONLY
          ├ execute · neo4j://prod · 112 records · 240 ms              OK
          └ answer · 112 node ids attached as provenance        TRACE 7F3A
09:44:51  agent:sanctions-watch asks "what changed since Friday?"
                                                          CANNOT ANSWER
09:52:18  agent:ops-bot proposes write · merge 3 Party nodes
                                                      AWAITING APPROVAL
```

Every answer carries its query · Refusal is an outcome · Writes wait for a human

*The product in one screen: bounded context in, receipts out. Nothing leaves your infrastructure — not the graph, not the trace, not the ledger.*

---

## § The wall

# Everyone is piloting agents. Almost nobody gets them to production.

The blocker is not model capability. It is that nobody can explain, audit or control what an agent actually did — and no compliance function signs off on a system that cannot show its work.

| Figure | Meaning | Source |
|---|---|---|
| **62%** | of organisations are piloting AI agents | Camunda · Gravitee, 2026 |
| **23%** | reach production — explainability and observability are the stated gates | Camunda · Gravitee, 2026 |
| **Aug 2026** | EU AI Act logging obligations became enforceable — decision records are now a legal artefact | EU AI Act |
| **~$368M** | total venture capital in the entire agent memory and context category — the least-funded lane on the map | Market sweep, Aug 2026 |

### The trust wall — Agents cannot show their work

Frameworks log tokens and latency. None of that answers "on what evidence, and who approved it". Whoever makes agent answers inspectable sells the missing production ingredient.

### Graph grounding — GraphRAG went mainstream

Microsoft, Neo4j, AWS and Google are committed, and regulation makes knowledge graphs a compliance need. Enterprises already own graph databases — and under-use them.

### The pipe — MCP won, ungoverned

MCP is the standard agent-to-data pipe, with documented gaps: fragmented auth, thin audit. A bounded, token-scoped, provenance-stamped MCP surface is the piece nobody shipped.

> Retrieval tools give an agent recall. Observability tools give you a log. Neither gives you a **decision** — a record of what was asked, on what evidence, under which policy, approved by whom.

---

## § The stack — Four layers. Yours stays yours.

Model your knowledge as graphs. Bind it into bounded context. Build and deploy agents on it. Govern every decision they make. The database stays where it is — Invana never hosts your data.

**L1 · Knowledge Graph** — Your data, in the databases you already run.
Bring your own graph database — Neo4j first-class, the Gremlin family next. Connect, test, introspect. No migration, no copy, no hosting: Invana never holds your data.
*Where others stop:* Graph vendors store and query. They market trustworthy AI and stop at retrieval — a database cannot act, and it cannot explain a decision.

**L2 · Context** — A bounded domain agents are allowed to reason over.
The Atlas: an ontology, instructions, skills and provenance — versioned, packageable, served over MCP. Questions are translated against your model, grounded, and refused when they cannot be answered.
*Where others stop:* Memory tools give agents recall. Catalogs list data. Neither models meaning, and neither bounds what an agent is permitted to know.

**L3 · Agents** — Agents as modelled entities, not scripts.
Persona, skills, policies and model binding stored as data — versioned, reviewable, diffable. Each agent deployable as its own MCP endpoint behind a scoped token any client can call.
*Where others stop:* Orchestration frameworks define agents in code. We do not compete with them — their agents become clients of our context over MCP.

**L4 · Decisions** — The record, and the control.
Every ask and answer recorded with its rationale, generated query, records and timings. Read-only enforced in code. Approval gates on anything that writes. Later: governed recall, learning, reversibility.
*Where others stop:* Observability platforms log traces for developers. Governance startups record events. Recording is not gating — we account, and we hold the action until a human says yes.

> **One rule holds the stack together:** every capability ships with both a human surface (Studio) and a machine surface (API, MCP, CLI). If a person can do it in the browser, an agent can do it over MCP — under the same policy, into the same ledger.

→ [The full capability map, status by status](/platform)

---

## § Build status — Building in the open means telling you what isn't built

Verified against the source tree, not from memory. If you are evaluating Invana today, evaluate the left column.

**Real today — you can run it**

- The synchronous asking path end to end: English, schema-grounded translation, read-only validation guard, execution, persisted rationale and query and timings, audit event
- Clarifying questions, with options drawn from the graph itself
- The modeller: drafts, publish, introspection-seeded models, generative sessions
- Explorer: canvas, sessions, node expansion, canvas history
- Auth, encrypted model-provider bindings, skills, 62 audited action types with a live tail
- The Neo4j connector, tested against a live database, on a full connector SPI

**Not there yet — in the plan, not in the tree**

- Agent entities and policies
- Durable orchestration — designed, not yet written
- The MCP server and scoped tokens
- Schedules, and datasets and the stitcher wired to background jobs
- The Gremlin-family connector packages
- Studio test coverage — the harness starts with this plan

---

## § Ships first — A self-hosted flight recorder for your AI agents

You do not have to adopt a platform to get the governance. Point any MCP client at it and it mounts the servers you already use — every tool call recorded, and the ones that matter held for your approval.

1. **Zero rewrite** — A forward proxy that imports your existing client config and passes through everything it does not need to understand. stdio and HTTP transports.
2. **Every call, kept** — Each tool call and its result written to a ledger. SQLite by default, Postgres when you outgrow it.
3. **Allow, deny, or ask** — Simple matchers per server, per tool, per pattern. No policy language to learn on day one.
4. **Tap to approve** — A push to your phone, the call and its arguments in front of you, approve or reject. Either way it lands in the ledger.

**What you see the next morning** — A timeline and a daily digest: what your agents did, what they touched, and what they were stopped from doing. The thing you actually open every day — not a dashboard you configure once and forget.

**Why it is a separate product** — Governance should not require a knowledge-graph project first. This is the smallest useful piece of the Decisions layer, shipped standalone — and when you outgrow it, the same ledger and the same approval machinery are what the platform is built on.

*Launches ahead of the platform · Name under final review*

---

## § Why Invana — Four coordinates nobody else holds together

The AI landscape has good products in every band. Invana is not a better version of any of them — it occupies the seam between two of them that nobody else holds: the governed handoff from data to agents.

1. **Bring your own graph database** — We connect to the database you already run. We never host it, never copy it, never lock it. Your data does not move in order to use us.
2. **Self-hosted open source** — The whole stack runs on your infrastructure, including the model if you want it local. Self-hosting is the full product under Apache 2.0, not a trimmed demo of a paid tier.
3. **MCP-native, but bounded** — Not raw tool access with a token stapled on. A modelled domain, scoped per agent, with provenance in every single response.
4. **Decisions as a product surface** — The ledger and the gates are the thing you adopt, not a log file you inherit. Recording is table stakes; holding the action is the product.

→ [How we compare to every neighbouring category](/why-invana)

---

## § Who this is for — Four people, four different first sentences

If none of these is you, Invana probably is not yet.

- **P1 · Data engineer** — "We built the graph. It is under-used." → Bind it, model it, publish it, share it in Studio — then export the whole domain as a package your other teams install.
- **P2 · AI platform engineer** — "Compliance is blocking our agent launch." → An MCP endpoint per agent, provenance in every response, a scoped token you can revoke, and an audit trail your reviewers can actually read.
- **P3 · Domain analyst** — "Every real question needs an engineer." → Ask in English, watch the query being built, see the subgraph, open the trace — and schedule the question so tomorrow's answer finds you.
- **P4 · Homelab & OSS builder** — "I want a private brain for my agents." → The whole stack on one machine with a local model. Install community domain packs. No account, nothing phoning home.

### Where it earns its place first

| Use case | Who buys | The question |
|---|---|---|
| Grounded context for production agents *(the horizontal story)* | AI platform and engineering leadership | Add an MCP endpoint, keep your stack, get receipts — the launch blocker removed without a re-platform. |
| The open ontology-and-agents stack *(the alternative story)* | Mid-market and regulated organisations priced out or locked out | Everything the closed stack does, on your own hardware, under a licence you can read. |
| KYC / AML and entity risk *(first vertical packaging)* | Financial crime, compliance and investigations | Which of our counterparties are within four ownership hops of a sanctioned entity — and show me the path. |
| Incident & dependency intelligence | Platform and SRE teams | If this service degrades, which customer-facing journeys break, and who owns each one? |
| Supply-chain risk mapping | Operations and procurement risk | Where are we exposed at tier three, through suppliers we never contracted with directly? |
| Claims & fraud *(once gated write-back matures)* | Insurance operations | Which open claims share an address, a device and a repairer — with the write held for a human? |

---

## § Built on your stack, not ours — Invana connects to what you already run

*(PoweredBy: graph databases · open query languages · any LLM)*

---

## § Design partners

# If you run a graph database that is under-used, or you have agents stuck in pilot because nobody can explain what they did — that is the conversation we want.

A small number of design partners get preview access, direct influence over roadmap sequencing, and help modelling their first domain. In exchange we want honest feedback and a reference.

**CTAs:** [Talk to us about a pilot](/contact) · [Read the code](/opensource)
