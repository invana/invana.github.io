# Invana — Homepage content export

> Exported from `app/(marketing)/page.tsx` and its section components, in page order.

---

## Hero

**Invana**

# Build operating systems that learn and evolve.

Invana helps scientists and engineers build operating systems that audit every decision, **learn from experience,** and weigh performance, impact, and strategy before they act.

- 🟢 Under active development
- [View on GitHub](https://github.com/invana)

**CTAs:**

- [Get Started](/docs/invana/latest)
- [View Solutions](/solutions)

```
▲ ~ pip install invana
```

Built for the people solving humanity's hardest problems. [Why we exist →](/about)

---

## The Layers

*(tab strip + panel well)*

### 01 · Context — Ontology-driven systems model

An ontology-driven systems model — entities, relationships, rules — that grounds every decision in your real system. No black boxes.

### 02 · Simulation — Weigh a change before you commit

Model a change, compare strategies, and calculate the performance and impact of each — before any decision touches the real world.

### 03 · Learning — Reinforced learnings from every outcome

Systems learn from experience. Reinforced learnings turn every outcome — success or mistake — into a better next decision.

### 04 · Audit — Every decision leaves a trail

Every automated decision is recorded — what was decided, on what evidence, and why — as a first-class, queryable trail.

### 05 · Reversibility — Undo any automated action

Snapshot state and undo any automated action. A decision made is always a decision you can take back.

---

## The challenge & our answer

### The Problem

Most systems answer questions. They don't understand impact.

- AI systems operate as black boxes
- No way to weigh a change before acting
- Systems repeat the same mistakes
- Hard to trace why a decision was made

### Invana's Answer

Turn your data into a living, explainable system.

- Ground every decision in an ontology-driven context layer
- Compare strategies — performance and impact — before you commit
- Reinforce learnings from every outcome — successes and mistakes alike
- Audit and reverse any automated decision

---

## The flow

# Model, build, deploy.

Model your systems once. Build agents against them. Deploy with gates, audit trails, and feedback loops.

### 01 · Model *your systems*

Define the ontology — entities, relationships, rules — that grounds every decision in your real system.

- An ontology-driven systems model. No black boxes.
- The format all data enters Invana through.
- Schema-grounded queries and generation — agents speak your ontology.

**With:** [Modeller](/products/modeller) · [Graph Engine](/products/graph-engine)

### 02 · Build *your agents*

Compose agents against the model — they plan, use tools, remember, and learn from feedback.

- Dynamic plan-and-execute with multi-agent collaboration.
- Short- and long-term memory, reinforced by outcomes.
- Compare strategies — performance and impact — before you commit.

**With:** [Agents](/products/agents) · [Simulation](/products/simulation)

### 03 · Deploy *into production*

Run agents live with gated autonomy — and a window into every decision they make.

- Effect-gated autonomy: reads run free, writes wait for approval.
- Human-in-the-loop gates and threshold-based straight-through routing.
- Audit and reverse any automated decision.

**With:** [Agents](/products/agents) · [Studio](/products/studio)

---

## And the plumbing

*The capabilities the layers are built on.*

### Graph integration

Connect your own graph database (Neo4j, JanusGraph, ArcadeDB) using Gremlin, Cypher, or SQL.

### Unified query engine

Query your graph through one abstraction, independent of the underlying query language.

### Interactive graph UI

Explore, visualize, and manipulate your graph and simulations in real time.

---

## Built on your stack, not ours

*Invana connects to what you already run.*

**Powered By**

### [Graph Databases](/integrations)

Bring your own — Neo4j, JanusGraph, or ArcadeDB. No migration required.

### [Open Query Languages](/integrations)

Gremlin, Cypher, and SQL, unified behind one backend-independent query layer.

### [Any LLM](/integrations)

Anthropic, OpenAI, Ollama, and more power natural-language querying over your graph.

---

## How It Works

*Six steps from connection to explainable insight.*

### 01 · 🔌 Connect Your Graph Database

**What you do**

- Provide connection details (URL, credentials)
- Select a query interface: Gremlin (JanusGraph, Neptune), Cypher (Neo4j, Memgraph), or SQL (ArcadeDB)

**What Invana does**

- Establishes connection via connector
- Introspects schema (labels, edges, properties)
- Builds an internal metadata model
- Prepares query translation (IR → native query)

### 02 · 🧩 Define Your Ontology

**What you do**

- Create entity types (e.g. Country, Organization)
- Define relationships (ALLY_OF, OWNS, DEPENDS_ON)
- Add properties (GDP, risk_score) and constraints

**What Invana does**

- Maps ontology → graph schema
- Validates incoming/query data against the ontology
- Enables semantic, meaning-aware queries

**Why it matters**

- Standardizes your data model
- Enables consistent simulations
- Makes queries more expressive and explainable

### 03 · 🔎 Query Your Graph

**What you do**

- Query via UI / API (filters, patterns, relationships)

**What Invana does**

- Converts the query → Query IR (internal representation)
- Translates IR → Gremlin / Cypher / SQL
- Executes on your graph database

**Why it matters**

- Backend-independent querying
- A clean abstraction over graph complexity

### 04 · ⚙️ Run Simulations

**What you do**

- Modify entities or relationships (e.g. remove an alliance, add a dependency)
- Create a scenario (branch)

**What Invana does**

- Creates a GraphDelta (change set)
- Applies changes on a virtual graph state (not your data)
- Runs impact propagation across relationships

**Examples**

- Remove alliance → see geopolitical impact
- Add supplier → see supply-chain changes

*Safe experimentation before real-world action.*

### 05 · 📊 Analyze Impact

**What Invana does**

- Traverses affected nodes and edges
- Calculates influence / dependency spread
- Generates tables, ranked entities, and affected subgraphs

**In the UI**

- Click a row → see graph context
- Filter → results update instantly
- Compare scenarios side-by-side

### 06 · 🔍 Explain Results

**What Invana does**

- Tracks execution steps: traversal paths, rules applied, simulation changes
- "Why this result?" → path-based explanation
- "What changed?" → before vs after diff
- Decision trace (step-by-step reasoning)
