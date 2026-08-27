# Business strategy — market landscape, wedge, and the $1M path

> Working notes from a strategy discussion (2026-08-20). A pre-decision analysis:
> the landscape, where Invana can win, what a credible $1M-in-12-months path
> looks like, and the open decisions. The condensed single-page strategy file
> (company / why / what / who / channels) will be derived from this once the
> open decisions at the bottom are answered.

---

## 1. The uncomfortable starting point: Invana is currently a platform story, and platforms don't make $1M in year one

The five layers (Modeller, Graph Engine, Agents, Simulation, Studio) and nine use cases are a coherent *vision*. But a buyer with a budget doesn't buy vision — they buy the removal of one painful, measurable problem. Every successful infra company sold a wedge first and revealed the platform later: Databricks sold "managed Spark," Datadog sold "server monitoring," Temporal sold "durable workflow execution." The platform narrative came at $10M+ ARR, not $0.

So the first strategic act is subtraction: pick ONE use case × ONE buyer and let the other eight sit in the roadmap.

## 2. Landscape — where the money and the crowding actually are

Think of the market as three overlapping circles, and be honest about each:

**Circle A — Agent orchestration frameworks.** LangGraph, CrewAI, OpenAI Agents SDK, AutoGen, Temporal, n8n/Gumloop on the low end. This is the most crowded, fastest-commoditizing layer in software right now. The frameworks are free, backed by war chests, and every model provider is pulling orchestration into the model itself. **You cannot win here on "orchestration."** If the pitch leads with "agentic orchestration platform," you are the 40th tab a buyer closes.

**Circle B — Graph databases & knowledge graphs.** Neo4j (~$200M+ revenue, owns the mindshare), TigerGraph, Memgraph, AWS Neptune, plus the new "graph memory for agents" crowd (Zep/Graphiti, WhyHow, Cognee). Also crowded, but here's the interesting shift: **graphs stopped being a database category and became an AI-context category.** Nobody buys a graph DB anymore; they buy "my agents need grounded, explainable context." Neo4j's own growth is now driven by GraphRAG. This is a tailwind for Invana.

**Circle C — Vertical AI workflow automation.** The KYC/AML tools (ComplyAdvantage, Lucinity, Hawk AI), claims automation (Sixfold, Shift Technology), support automation (Decagon, Sierra). These companies are making real money *right now* because they sell an outcome ("reduce false positives 60%") not infrastructure. But each is locked to one vertical.

**Where Invana is actually differentiated: the intersection of A and B, sold with C's language.** Almost nobody credibly offers "agents whose every decision is grounded in an entity-relationship model and whose every step is evidence-linked and auditable." LangGraph agents can't explain themselves. Neo4j can't act. The vertical tools are black boxes. The `.knowledge` docs already sense this — the human-gate/audit/effect-gated-autonomy thread running through everything is the real moat, not orchestration.

**One line of positioning to test:** *"Agents that regulators can read."* Or more broadly: explainable, auditable agentic automation for decisions that matter — where "the graph is why the agent can show its work."

## 3. Competitor analysis — how to actually do it (not a slide, a discipline)

Not a feature-comparison matrix; three questions per competitor:

1. **What does the buyer type into Google before finding them?** (That's the category you're competing in, regardless of what you think you sell.)
2. **What do their churned customers complain about?** Read G2 reviews, Reddit, HN threads. For LangGraph it's "debugging hell, no visibility." For Neo4j it's "we built the graph, then what?" For vertical compliance tools it's "black box, can't customize, can't explain to the regulator." Every complaint is positioning copy.
3. **Where does their pricing break?** Neo4j enterprise starts six figures; the vertical tools charge per-seat/per-alert with big minimums. There's a gap for a mid-market-priced, transparent alternative.

Concretely: pick 6–8 names (LangGraph/LangSmith, Temporal, Neo4j, ComplyAdvantage, Sixfold, Decagon, WhyHow, n8n), and for each write the search term, the complaint, and the pricing break. That one-pager is worth more than any 40-row feature matrix, and it should directly feed the website copy and SEO pages.

## 4. Integrations = distribution, not features

In the data market, integrations are how small companies borrow distribution:

- **Read-side (table stakes):** Postgres/warehouses, Neo4j itself (be the agent layer *on top of* their graph — sell to their installed base instead of fighting them), S3/docs, Kafka/webhooks.
- **Act-side (where trust is earned):** Jira/ServiceNow, Slack/Teams, PagerDuty — because the differentiator (effect-gated actions, human gates) only shows up when the agent *acts*.
- **Marketplace listings as channels:** Neo4j's partner directory, Snowflake/Databricks marketplaces, ServiceNow store. Each listing is free qualified traffic from buyers who've already bought the adjacent thing.

The Trojan-horse insight: **"NL-to-Cypher copilot for your existing Neo4j" (UC1) is a near-zero-friction wedge into every org that already owns a graph** — they've made the investment, they're underusing it, and you're not asking them to migrate anything.

## 5. Target users — pick a beachhead

The docs correctly note enterprises enter through regulated verticals and SMEs through horizontals. But for $1M in 12 months with a tiny team, the math forces the choice:

| Path | Deal size | Deals needed | Sales cycle | Verdict |
|---|---|---|---|---|
| Enterprise KYC/AML (UC6) | $100–250k | 5–8 | 9–18 months, procurement, security reviews | Too slow to start *unless you have warm access* |
| Mid-market ops/incident (UC5) or claims at insurtechs/TPAs (UC7) | $25–60k | 20–40 | 2–4 months | **The realistic core** |
| SME self-serve support triage (UC3) | $2–5k/yr | 300–500 | Self-serve, but needs polished product + volume marketing | Too much surface area for year one |

Recommendation: **mid-market, regulated-adjacent, via UC6-or-UC7-shaped design partnerships.** Specifically: fintechs, insurtechs, TPAs, and compliance teams at mid-size banks — companies with the regulated pain but without the 18-month procurement wall. India + SEA fintech is actually an advantage if that's the network: RBI/MAS compliance pressure is real, budgets exist, and you can be on-site.

The honest year-one revenue mix: **3–5 design partners at $50–100k each (part product, part paid pilot/services) gets to $300–500k, plus expansion and 10–15 smaller mid-market deals gets toward $1M.** Design-partner revenue is "impure" ARR, but it buys the case studies with KPIs (touchless-claim rate, false-positive reduction, MTTR) that make year two repeatable. Pure product-led $1M in year one for an infra product is a lottery ticket; don't plan on it.

## 6. Marketing strategy & channels — mapped to how this buyer actually buys

The buyer (head of compliance ops / claims ops / platform engineering) doesn't click ads. They: ask peers, read one or two trusted practitioners on LinkedIn, Google very specific pains, and evaluate via a demo they can poke at. So:

1. **Website = credibility + one conversion action.** Not a feature tour. Home page answers "agents you can audit" in five seconds; one flagship solution page per beachhead use case with the KPI in the headline ("cut false-positive alert review by X%"); an interactive demo or sandbox (the Studio visual is the unfair demo asset — a graph investigation *looks* impressive in a way a chat log never will); one CTA: book a working session, not "request demo."
2. **Founder-led LinkedIn (the #1 channel, honestly).** 2–3 posts/week in a tight lane: how agentic automation should work in regulated workflows — audit trails, human gates, why black-box AI fails compliance. Document the building of Invana in public. This is where mid-market Indian/SEA fintech buyers actually live. Target: every post is something a compliance-ops lead would forward to their boss.
3. **Blog/SEO for high-intent long-tail.** Not thought-leadership essays — pages matching searches like "NL to Cypher," "AI agent audit trail," "KYC alert triage automation," "LangGraph vs X for regulated workflows," "reduce AML false positives." Comparison pages ("Invana vs building on LangGraph") convert disproportionately because the searcher is already in a bake-off. 12 months of this compounds into the cheapest pipeline.
4. **Open source as top-of-funnel.** There's graph OSS history under the Invana name — use it. An open-source NL-to-graph-query copilot (UC1) that works on anyone's Neo4j is a GitHub-star magnet and a lead list: everyone who stars/forks it owns a graph and has the problem. OSS the wedge, sell the platform (audit, gates, simulation, learning loops are the paid tier).
5. **Borrowed audiences.** Neo4j community (NODES conference, their podcast, partner directory), fintech/compliance communities and webinars, one well-made "anatomy of an AI-run KYC investigation" video. A small company rents audiences before it owns one.
6. **Outbound, but surgical.** 20 hand-picked accounts in the beachhead, personalized with an actual mini-demo on their public data ("here's your company's entity graph from public registries, here's what our agent flags"). Ten of those beat 1,000 cold emails.

**The funnel, explicitly:** LinkedIn + OSS + SEO → interactive demo / OSS copilot install → working session → 4–6 week paid pilot with a named KPI → annual contract. Every channel feeds one of those entry doors; anything that doesn't, cut.

## 7. What the single strategy MD file should contain (when written)

The full list, but with the discipline of forced choices: one-line company answer ("why we exist" in ≤20 words), the wedge decision (which UC, which vertical, and *what we're explicitly NOT doing in year one*), ICP defined tightly enough to disqualify people, the competitor one-pager (search term / complaint / pricing break per rival), positioning statement + 3 message pillars (auditability, graph-grounded explainability, human-gated autonomy), channel plan with one owner and one metric per channel, the funnel stages with conversion assumptions, and the $1M math as a table (deals × price × close rate → required pipeline → required top-of-funnel). If the file can't fit on ~2 pages, we haven't decided enough.

---

## Open decisions (only the founder can make these)

1. **Where's the unfair access?** Warm relationships in fintech/compliance, insurance, or SRE/platform teams? The beachhead should follow the network, not the TAM slide. The analysis says compliance/claims; the Rolodex may say otherwise, and the Rolodex wins.
2. **What's actually built today vs. vision?** The GTM for "working UC1 copilot + graph engine" is very different from "everything is 6 months out." Design partners forgive roughness; self-serve doesn't.
3. **Services-flavored revenue in year one: acceptable?** Yes → $1M realistic. Purist product ARR only → $1M unlikely, but cleaner story for fundraising.
4. **OSS wedge: yes or no?** It's the cheapest distribution given the history, but it's a commitment — a neglected repo is worse than none.

Next concrete step once these are answered: a proper web-research pass on the 6–8 competitors to fill in the pricing/complaints/positioning table with current data, then draft the condensed strategy file with real numbers.
