# Agentic AI Use Cases

Nine representative use cases the orchestration platform should be able to express. Together they cover the major agentic patterns: **dynamic plan-and-execute**, **ontology/schema-grounded generation**, **tool use**, **code-as-action (sandboxed execution)**, **multi-agent collaboration & supervisor–worker handoffs**, **agentic RAG**, **conversational clarification (human-as-tool)**, **short/long-term memory**, **reinforcement from feedback (learning loops)**, **human-in-the-loop gates**, **agent harnessing / continuous evaluation**, **ambient event-driven proactivity**, **computer/browser use**, **regulatory audit trails**, and **threshold-based straight-through routing**.

## Pattern coverage map

| Pattern | [UC1](#uc-1-nl-to-cypher-graph-query-copilot) | [UC2](#uc-2-deep-research-agent) | [UC3](#uc-3-self-improving-support-triage-agent) | [UC4](#uc-4-agent-harness--continuous-evaluation--prompt-optimization) | [UC5](#uc-5-incident-response--remediation-agent) | [UC6](#uc-6-kyc--aml-compliance-investigator) | [UC7](#uc-7-insurance-claims-processing-agent) | [UC8](#uc-8-autonomous-data-analyst) | [UC9](#uc-9-ambient-operations-monitor) |
|---|---|---|---|---|---|---|---|---|---|
| Dynamic plan-and-execute | | ✅ | | | ✅ | ✅ | | ✅ | ✅ |
| Schema/ontology-grounded generation | ✅ | | | | | ✅ | | ✅ | |
| Tool use / deterministic tasks | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Code-as-action / sandboxed execution | | | | | | | | ✅ | |
| Multi-agent collaboration | ✅ | ✅ | | ✅ | ✅ | ✅ | ✅ | | ✅ |
| Supervisor–worker delegation / handoffs | | | | | | | | | ✅ |
| Agentic RAG (retrieve–grade–refine) | | ✅ | | | | | | | |
| Conversational clarification (human-as-tool) | | | | | | | | ✅ | |
| Bounded self-correction loops | ✅ | ✅ | | ✅ | ✅ | | ✅ | ✅ | |
| Long-term memory | ✅ | | ✅ | | ✅ | ✅ | | ✅ | ✅ |
| Reinforcement from feedback / outcomes | ✅ | | ✅ | ✅ | ✅ | ✅ | ✅ | | ✅ |
| Human-in-the-loop gates | | | ✅ | ✅ | ✅ | ✅ | ✅ | | ✅ |
| Harnessing / evals / judges | | ✅ | | ✅ | | | | | |
| Effect-gated autonomy | ✅ | | ✅ | | ✅ | ✅ | ✅ | | ✅ |
| Ambient / event-driven proactivity | | | | | ✅ | | | | ✅ |
| Computer / browser use | | | | | | | | | ✅ |
| Regulatory audit trail | | | | | | ✅ | ✅ | | |
| Straight-through / threshold routing | | | ✅ | | | ✅ | ✅ | | |

## Use cases

1. [UC 1. NL-to-Cypher Graph Query Copilot](#uc-1-nl-to-cypher-graph-query-copilot)
2. [UC 2. Deep Research Agent](#uc-2-deep-research-agent)
3. [UC 3. Self-Improving Support Triage Agent](#uc-3-self-improving-support-triage-agent)
4. [UC 4. Agent Harness — Continuous Evaluation & Prompt Optimization](#uc-4-agent-harness--continuous-evaluation--prompt-optimization)
5. [UC 5. Incident Response & Remediation Agent](#uc-5-incident-response--remediation-agent)
6. [UC 6. KYC / AML Compliance Investigator](#uc-6-kyc--aml-compliance-investigator)
7. [UC 7. Insurance Claims Processing Agent](#uc-7-insurance-claims-processing-agent)
8. [UC 8. Autonomous Data Analyst](#uc-8-autonomous-data-analyst)
9. [UC 9. Ambient Operations Monitor](#uc-9-ambient-operations-monitor)

---

## UC 1. NL-to-Cypher Graph Query Copilot

**Description:** A user asks a question in natural language; the agent interprets intent, grounds it against the graph ontology, generates a Cypher query, validates and executes it, and returns an explained result. Failed or corrected queries are stored as learnings, so the agent's query generation improves with every interaction.

**Domain:** Knowledge graphs / data access (Neo4j, Invana)

**Patterns:** schema-grounded generation · self-correction loop · episodic memory · reinforcement from user feedback

```mermaid
flowchart TD
    q(["NL query from user"]) --> intent["Intent Agent<br/>classify: lookup · traversal · aggregate · unknown"]
    intent --> mem[("Memory<br/>past queries · corrections · few-shot exemplars")]
    mem --> ground["Grounding Agent<br/>map entities/relations to ontology terms"]
    onto[("Ontology / graph schema")] --> ground
    ground --> gen["Cypher Generator Agent"]
    gen --> validate{"Static validation<br/>syntax · schema refs · cost guard"}
    validate -->|invalid, ≤3 repairs| gen
    validate -->|valid| exec["Task: execute Cypher<br/>(read-only, row/time limits)"]
    exec -->|error / empty| diagnose["Diagnosis Agent<br/>wrong label? missing rel? relax filters?"]
    diagnose --> gen
    exec -->|rows| explain["Explainer Agent<br/>result → NL answer + query shown"]
    explain --> user(["Answer + Cypher + confidence"])
    user -->|"👍 / 👎 / user edits query"| learn["Learning task<br/>store (NL, cypher, verdict) as exemplar"]
    learn --> mem
```

---

## UC 2. Deep Research Agent

**Description:** Given an open-ended research question, a planner decomposes it into a dynamic graph of research tasks executed by parallel searcher agents; a critic drives iterative re-planning until coverage is sufficient. The final report is synthesized with verified citations only.

**Domain:** Research / knowledge work

**Patterns:** dynamic plan-and-execute · parallel fan-out · evaluator–optimizer loop · re-planning · citation verification

```mermaid
flowchart TD
    q(["Research question"]) --> plan["Planner Agent<br/>emit task DAG: sub-questions + dependencies"]
    plan --> fan["Fan-out: one searcher per sub-question"]
    subgraph searchers ["Parallel Searcher Agents"]
        s1["web search"]
        s2["academic / papers"]
        s3["internal docs / KG"]
    end
    fan --> searchers
    searchers --> merge["Merge + dedupe findings"]
    merge --> critic["Critic Agent<br/>coverage? contradictions? gaps?"]
    critic -->|"gaps found → new sub-questions<br/>(≤ N rounds, budget-capped)"| plan
    critic -->|sufficient| synth["Synthesis Agent<br/>draft report with inline citations"]
    synth --> cite["Citation Verifier<br/>every claim traced to a source"]
    cite -->|unsupported claims| synth
    cite -->|verified| out(["Report + source map + cost summary"])
```

---

## UC 3. Self-Improving Support Triage Agent

**Description:** Incoming tickets are triaged, enriched, and either auto-resolved from a learned playbook or escalated to a human. Every human resolution and satisfaction signal is fed back as a reward, reinforcing which playbook entries and retrieval strategies the agent trusts — the agent measurably improves without retraining the model.

**Domain:** Customer support / ITSM

**Patterns:** long-term semantic memory · reinforcement from outcomes (reward-weighted playbooks) · human escalation · confidence routing

```mermaid
flowchart TD
    t(["Incoming ticket"]) --> triage["Triage Agent<br/>category · severity · sentiment"]
    triage --> retrieve["Retrieve from Memory"]
    pmem[("Playbook Memory<br/>resolution recipes, each with a<br/>reward score from past outcomes")] --> retrieve
    retrieve --> decide{"Confidence × reward<br/>above threshold?"}
    decide -->|yes| act["Resolver Agent<br/>apply playbook via tools<br/>(refund, reset, KB reply)"]
    decide -->|no| human["Human agent<br/>resolves ticket"]
    act --> verify["Verify resolution<br/>+ customer CSAT signal"]
    human --> capture["Capture resolution<br/>as new playbook candidate"]
    verify -->|"reward update:<br/>success ↑ score · reopen ↓ score"| pmem
    capture --> pmem
    verify --> close(["Ticket closed"])
    human --> close
    pmem -.->|"low-score entries decay<br/>and are pruned"| pmem
```

---

## UC 4. Agent Harness — Continuous Evaluation & Prompt Optimization

**Description:** A harness that continuously stress-tests the platform's other agents: it generates adversarial and regression scenarios, replays them against candidate agent versions in a sandbox, scores them with a judge panel, and gates deployment. Failures become new test cases and drive automatic prompt/exemplar optimization — the harness is how agents earn the right to ship.

**Domain:** LLMOps / agent quality engineering

**Patterns:** harnessing · LLM-as-judge panel · scenario generation · regression gating · self-optimization loop

```mermaid
flowchart TD
    trigger(["Trigger: new agent version ·<br/>nightly · production failure"]) --> gen["Scenario Generator Agent<br/>edge cases + mutations of past failures"]
    suite[("Scenario Bank<br/>golden set + regressions + adversarial")] --> runner
    gen --> suite
    suite --> runner["Sandbox Runner<br/>execute candidate agent per scenario<br/>(mocked tools · cost-capped)"]
    runner --> judges
    subgraph judges ["Judge Panel (parallel)"]
        j1["correctness judge"]
        j2["safety / policy judge"]
        j3["cost & latency scorer"]
    end
    judges --> score["Aggregate scores<br/>vs. baseline version"]
    score -->|regression| optimize["Optimizer Agent<br/>rewrite prompt / swap exemplars<br/>from failing traces"]
    optimize --> runner
    score -->|"pass ≥ threshold"| gate{{"Human gate<br/>review scorecard"}}
    gate -->|approve| deploy(["Promote agent version"])
    gate -->|reject| optimize
    runner -->|"new failure modes"| suite
```

---

## UC 5. Incident Response & Remediation Agent

**Description:** On an alert, the agent investigates across observability tools, forms a root-cause hypothesis, and proposes a remediation plan; destructive actions require human approval while read-only diagnostics run autonomously. Every resolved incident is distilled into runbook memory, so recurring incidents are diagnosed faster and eventually auto-remediated.

**Domain:** SRE / DevOps

**Patterns:** effect-gated autonomy (read free, write approved) · human-in-the-loop · tool orchestration · runbook memory · post-incident learning

```mermaid
flowchart TD
    alert(["Alert fires<br/>(Grafana / PagerDuty)"]) --> recall["Recall similar incidents"]
    rmem[("Runbook Memory<br/>past incidents → root causes → fixes")] --> recall
    recall --> investigate["Investigator Agent<br/>read-only tools: logs · metrics ·<br/>traces · recent deploys"]
    investigate --> hypo["Hypothesis Agent<br/>ranked root causes + evidence"]
    hypo -->|"low confidence"| investigate
    hypo --> planfix["Remediation Planner<br/>ordered fix steps, each tagged<br/>read / write / external"]
    planfix --> gate{{"Human gate<br/>approve plan · edit · reject<br/>(auto-approve if runbook score high<br/>and blast radius = low)"}}
    gate -->|approved| execute["Execute fix steps<br/>rollback · restart · scale · config"]
    gate -->|rejected| manual["Hand off to on-call<br/>with full investigation dossier"]
    execute --> verify{"Alert cleared +<br/>SLO recovered?"}
    verify -->|no, ≤2 attempts| planfix
    verify -->|yes| postmortem["Postmortem Agent<br/>distill incident → runbook entry"]
    manual --> postmortem
    postmortem -->|"reinforce: fix worked ↑ ·<br/>fix failed ↓"| rmem
    postmortem --> done(["Incident closed + report"])
```

---

## UC 6. KYC / AML Compliance Investigator

**Description:** A transaction-monitoring alert triggers an agent that assembles an evidence dossier — traversing the entity-relationship graph for ultimate beneficial owners, screening sanctions/PEP lists, and pulling adverse media — then scores the risk and drafts a Suspicious Activity Report for a compliance officer to approve. Every step is evidence-linked and audit-logged, because the regulator reads the trail, not the summary.

**Domain:** Banking / Fintech compliance (regulated)

**Patterns:** entity-graph traversal (ontology/Cypher) · multi-source evidence gathering · mandatory human gate · regulatory audit trail · outcome-reinforced alert scoring

```mermaid
flowchart TD
    alert(["TM alert: suspicious transaction"]) --> recall["Recall similar past cases"]
    cmem[("Case Memory<br/>past alerts → dispositions<br/>(SAR filed vs. false positive)")] --> recall
    recall --> plan["Investigation Planner<br/>evidence checklist for this typology"]
    plan --> gather
    subgraph gather ["Parallel Evidence Agents (read-only)"]
        g1["Graph traversal<br/>UBO resolution · counterparty<br/>network via Cypher"]
        g2["Screening tasks<br/>sanctions · PEP · watchlists"]
        g3["Adverse media agent<br/>news · registries · leaks DBs"]
    end
    gather --> dossier["Dossier Builder<br/>every finding linked to source evidence"]
    dossier --> risk["Risk Scorer Agent<br/>typology match × network risk ×<br/>screening hits, calibrated by case memory"]
    risk -->|"clear false positive<br/>(score below floor)"| autoclose["Auto-close with rationale<br/>(sampled for QA review)"]
    risk -->|suspicious| sar["SAR Drafting Agent<br/>narrative + evidence citations"]
    sar --> gate{{"Compliance officer gate<br/>file · edit · dismiss<br/>(mandatory — never auto-filed)"}}
    gate -->|file| submit["Task: submit SAR<br/>to regulator portal"]
    gate -->|dismiss| record["Record disposition + reason"]
    autoclose --> learn
    submit --> learn
    record --> learn["Learning task<br/>disposition reinforces alert scoring"]
    learn --> cmem
    learn --> audit[("Immutable audit log<br/>who · what · evidence · when")]
```

---

## UC 7. Insurance Claims Processing Agent

**Description:** From first notice of loss, the agent extracts structured facts from documents and photos, checks coverage against the policy rules, scores fraud signals, and settles low-value clean claims straight through — no human touch — while routing everything above threshold to an adjuster with a pre-built assessment. Touchless-claim rate and leakage are the KPIs; adjuster overrides feed back into the routing thresholds.

**Domain:** Insurance / Healthcare claims

**Patterns:** document intelligence · rules + LLM hybrid decisioning · threshold-based straight-through routing · fraud-signal scoring · feedback-tuned thresholds

```mermaid
flowchart TD
    fnol(["FNOL: claim submitted<br/>forms · photos · reports"]) --> extract["Extraction Agent<br/>docs/images → structured claim facts"]
    extract --> validate{"Facts complete<br/>and consistent?"}
    validate -->|"missing info"| request["Request docs from claimant<br/>(bounded wait)"]
    request --> extract
    validate -->|complete| coverage["Coverage Check<br/>deterministic policy-rules task"]
    coverage -->|not covered| deny["Denial Drafter Agent<br/>policy-clause citations"]
    deny --> dgate{{"Human gate<br/>denials always reviewed"}}
    coverage -->|covered| parallel
    subgraph parallel ["Parallel assessment"]
        fraud["Fraud Scorer<br/>signals: history · network ·<br/>photo forensics"]
        estimate["Damage Estimator Agent<br/>photos + repair cost tables"]
    end
    parallel --> route{"Routing decision<br/>value < threshold ∧ fraud low<br/>∧ estimate confident?"}
    route -->|"yes — straight-through"| settle["Task: approve & pay<br/>(effect: external, amount-capped)"]
    route -->|no| adjuster{{"Adjuster gate<br/>pre-built dossier: facts · estimate ·<br/>fraud flags · recommendation"}}
    adjuster -->|approve / adjust amount| settle
    adjuster -->|investigate| siu["Refer to SIU<br/>(special investigations)"]
    dgate --> close
    settle --> close(["Claim closed + explanation to claimant"])
    siu --> close
    adjuster -->|"overrides logged"| tune["Threshold Tuner<br/>override & leakage rates recalibrate<br/>straight-through thresholds"]
    settle -->|"outcome: reopened? leakage?"| tune
    tune -.-> route
```

---

## UC 8. Autonomous Data Analyst

**Description:** A user asks an analytical question in natural language; the agent clarifies ambiguity conversationally, plans the analysis, then writes and executes SQL/Python in a sandbox — inspecting outputs and repairing its own code on errors — until it can answer with charts and a stated methodology. Learned dataset semantics (column meanings, gotchas, definitions confirmed by users) accumulate in memory so later analyses start smarter.

**Domain:** Analytics / BI (any data-owning org)

**Patterns:** code-as-action · sandboxed execution · conversational clarification (human-as-tool) · schema-grounded generation · self-correcting execution loop · dataset-semantics memory

```mermaid
flowchart TD
    q(["NL analytical question"]) --> ambig{"Ambiguous?<br/>metric definition · time range ·<br/>entity meaning"}
    ambig -->|yes| clarify["Ask the user<br/>(human-as-tool, mid-task)"]
    clarify --> q2["Refined question"]
    ambig -->|no| q2
    q2 --> plan["Analysis Planner<br/>steps: query → transform → visualize"]
    smem[("Dataset Memory<br/>column semantics · known gotchas ·<br/>confirmed metric definitions")] --> plan
    schema[("Warehouse schema<br/>+ data catalog")] --> codegen
    plan --> codegen["Code Generator<br/>SQL / Python for current step"]
    codegen --> sandbox["Sandbox Executor<br/>isolated · read-only creds ·<br/>row/time/memory limits"]
    sandbox -->|"error / empty result<br/>(≤3 repairs)"| repair["Repair<br/>read traceback → fix code"]
    repair --> sandbox
    sandbox -->|output| inspect{"Inspect result<br/>answers the question?"}
    inspect -->|"no — next step or replan"| plan
    inspect -->|yes| viz["Visualization + narrative<br/>charts · caveats · methodology"]
    viz --> out(["Answer + charts + code shown"])
    out -->|"user confirms/corrects<br/>a definition"| learn["Store as dataset semantics"]
    learn --> smem
```

---

## UC 9. Ambient Operations Monitor

**Description:** An always-on supervisor agent watches event streams (metrics, tickets, news, portal statuses) and decides for itself what deserves attention — ignoring noise, delegating investigation to specialist worker agents (including a browser agent for portals with no API), and proposing actions before anyone asks. Operator reactions to what it surfaces (acted on vs. dismissed) reinforce its attention policy, so it interrupts less and matters more over time.

**Domain:** Operations / portfolio & vendor monitoring

**Patterns:** ambient event-driven proactivity · supervisor–worker delegation & handoffs · attention policy · computer/browser use · reinforcement from operator feedback · effect-gated actions

```mermaid
flowchart TD
    ev(["Event streams<br/>metrics · tickets · vendor news ·<br/>status pages · email"]) --> sup["Supervisor Agent<br/>continuous triage loop"]
    amem[("Attention Memory<br/>what mattered before · per-source<br/>signal scores · quiet hours")] --> sup
    sup -->|"noise"| drop["Ignore<br/>(logged, not surfaced)"]
    sup -->|"uncertain"| watch["Add to watchlist<br/>re-evaluate on next event"]
    sup -->|"significant → delegate"| workers
    subgraph workers ["Specialist Worker Agents (handoffs)"]
        w1["Metrics Analyst<br/>query dashboards · correlate"]
        w2["Browser Agent<br/>check vendor portal / status page<br/>(no API — computer use)"]
        w3["Context Gatherer<br/>tickets · docs · recent changes"]
    end
    workers -->|"findings handed back"| assess["Supervisor: assess impact<br/>+ draft proposed action"]
    assess -->|"informational"| brief["Surface digest to operator<br/>(batched, not interruptive)"]
    assess -->|"action needed<br/>(external effect)"| gate{{"Operator gate<br/>approve · edit · dismiss"}}
    gate -->|approve| act["Execute action<br/>escalate · notify · open ticket ·<br/>trigger remediation flow (UC5)"]
    brief --> fb
    gate --> fb["Feedback signal<br/>acted ↑ · dismissed ↓ · missed incident ↑↑"]
    act --> fb
    fb -->|"reinforce attention policy"| amem
    amem -.->|"threshold drift review<br/>(periodic harness check, UC4)"| sup
```

