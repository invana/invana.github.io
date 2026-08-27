# Invana website — working notes

Next.js 16 (App Router, RSC) + Fumadocs 16 (docs only) + Tailwind v4, built on
the **Invana Design Kit** (`@invana/ui` + `@invana/styling`). Package manager: pnpm.
Run `pnpm dev` (port 3000). Docs live under `/docs/{product}/{version}/...`.

## Content source of truth — the company plan of record

**Marketing copy comes from the company repo's current plan version**, today
`../company/mvp/08-2026.1/` — `mvp.md` (the plan and build status), `landscape.md`
(the capability universe), `market-players.md` (the competitive read) and
`elevator-pitches.md` (**canonical pitch copy — never re-improvise a pitch, copy it**).
Decisions live in `../company/decisions/`.

`lib/platform.ts` is the site's mirror of that plan: the four layers, the full
capability map with build status, the landscape read, personas, use cases and the
journey. **Add to the plan first, then mirror here** — never invent entries in
`lib/platform.ts`.

Positioning guardrails that copy must hold (decisions D9 / D14 / D15):

- **Palantir is a comparison and a search term, never our identity.** It appears
  once, as a row in the landscape table. "Open-source Palantir" is not a product claim.
- **Gatehouse framing is mechanism-first** — "a self-hosted flight recorder for your
  AI agents." Never lead with "firewall", "HITL" or "audit trail".
- **No competitor in the open ontology-and-agents lane is named** until the
  comparison page ships with launch (D15). The landscape row stays category-level.
- **Nothing unbuilt is claimed as built.** Every capability carries a `Status`
  (`shipping` / `building` / `planned` / `never`), and the homepage publishes the
  honest built-vs-missing table.

**Simulation is not a product** (founder call, 28-08-2026). Scenario branching —
model a change, compare strategies — is the long-term ambition, not something a
buyer can name, install or pay for in the next few quarters, so it is marked `v2`
in `lib/platform.ts` and appears in no product registry. The near-term half,
**impact analysis** ("what breaks if this fails"), *is* shipping: a blast-radius
question is a multi-hop traversal the grounded asking path already answers. Keep
the two separate in copy — do not re-merge them under one word.

Marketing products are therefore: Modeller · Graph Engine · Agents · Studio.

**Layers vs products — say it this way:** *the four layers are what Invana does;
products are what you clone.* Layers are buyer-facing and lead the Platform menu;
products are developer-facing and live under Developers. Never present products
as the buying unit — that was the pre-D9 duality.

**Pre-launch trim (28-08-2026).** Removed: `/solutions` (+9), `/use-cases` (+3),
`/api-reference`, `/cookbooks`. The first two claimed outcomes with no
deployments behind them; the last two were stubs. Cookbooks return when they are
recipes actually run end to end — a cookbook written before anyone has used the
product is a solutions page with a code block. All recoverable from git.

**Integration support levels.** `content/integrations/*.json` each carry a
`status`, rendered as the same chips as `/platform`. Listing an integration is
**not** a claim that it works:

| Status | Means | Today |
|---|---|---|
| `supported` | tested by us against a live instance | Neo4j · Cypher · Anthropic · OpenAI · Ollama |
| `compatible` | standard driver or OpenAI-compatible endpoint, untested by us | Azure OpenAI · Groq · LM Studio · Mistral |
| `planned` | on the roadmap, on the existing connector SPI | JanusGraph · Neptune · Memgraph · ArcadeDB · Gremlin |
| `requested` | no roadmap; SPI is open, prioritised by demand | the remaining 9 |

Never promote an integration to `supported` without having run it. The vocabulary
lives in `lib/integration-status.ts`, deliberately separate from
`lib/integrations.ts` — that module is `server-only` and the browser is a Client
Component.

**Not listed but in the plan:** OpenRouter (base-URL config on the OpenAI
adapter). Add a page once it is verified.

**Dead pre-D9 components**, kept but unused and marked with a header note:
`components/marketing/how-it-works.tsx` and `model-build-deploy.tsx`. Both carry
pre-D9 copy; rewrite before reviving either.

## Legacy content source — `.knowledge/`

**All website content must be implemented from the docs in `.knowledge/`.**
They set the context, vision, and mission for the site; when writing or
restructuring any site content (use cases, solutions, industries, product
messaging, roadmap/changelog), ground it in these docs rather than inventing
copy. (Copied docs come from `../task-orchestration`, which remains their
editing source; `system-design.md` referenced by them lives there too.)

- `.knowledge/usecases.md` — nine agentic use cases + the agentic-pattern
  coverage map (plan-and-execute, human gates, effect-gated autonomy, memory,
  reinforcement, audit trails, …).
- `.knowledge/solutions.md` — the buyer's-view synthesis. **Not built into the
  site.** The Solutions and Use-cases sections it drove were removed pre-launch
  (28-08-2026): with no deployments, an industries/functions taxonomy claimed
  real-world outcomes we cannot point at. The honest version is the six use
  cases on the homepage, framed as *questions a vector database cannot answer* —
  a capability claim, not a customer claim. Revive Solutions when there are
  named references to put on it.

## Content authoring rules

- **Do NOT write documentation content unless explicitly asked.** New docs pages
  (e.g. developer guides under `content/docs/**`) should be created as **blank
  stubs** — frontmatter (`title`, `description`) plus a single
  `<Callout>…coming soon.</Callout>` placeholder. Same for new marketing pages
  that stand in for future content (a short "coming soon" line, no invented copy).
- Marketing copy should come from the user / the existing site, not be invented.

## Design system (non-negotiable)

- All UI from `@invana/ui`; all colors/type/spacing from `@invana/styling` tokens.
  **No hardcoded hex or arbitrary Tailwind values.**
- `@invana/ui` ships no `"use client"` directives → import design-kit components
  in Server Components via the `@/components/dk` boundary, not `@invana/ui` directly.
- `@invana/ui` has **no form fields** (Input/Textarea/Checkbox); those live in
  `@invana/forms` (not installed). Use native fields styled with tokens for now.
- Marketing type scale is centralized in `app/globals.css` under `.marketing`
  (redefines `--text-*`). Don't sprinkle `text-lg`/`leading-*` per element.

## Conventions

- Central registries / content loaders: `lib/platform.ts`, `lib/products.ts`,
  `lib/source.ts`, `lib/blog.ts`, `lib/integrations.ts`, `lib/projects.ts`.
  Content lives behind these modules so the source (JSON/MDX) can be swapped.
- Docs versions: real folders under `content/docs/<product>/<version>/`; `latest`
  is a runtime redirect. Each version needs an `index.mdx` + `meta.json`.
- **Never commit unless the user explicitly asks.**
