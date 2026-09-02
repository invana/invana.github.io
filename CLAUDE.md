# Invana website — working notes

Next.js 16 (App Router, RSC) + Fumadocs 16 (**blog MDX only**) + Tailwind v4, built on
the **Invana Design Kit** (`@invana/ui` + `@invana/styling`). Package manager: pnpm.
Run `pnpm dev` (port 3000).

**This is the marketing site — it carries no documentation.** Docs moved to
**docs.invana.io** on 31-08-2026 (founder directive); `/docs/*`, `/opensource`
and `/contributing` were removed and now redirect off-site. Fumadocs stays only
because the blog's MDX pipeline and content components use it.

## Content source of truth — the company plan of record

**Marketing copy comes from the company repo's current plan version**, today
`../company/mvp/08-2026.2/`:

- **`products.md`** (renamed from `platform.md`, 31-08-2026; the *filename*
  stayed after D31 reversed the public vocabulary) — **what exists**: the six
  features, the complete capability matrix with licence and build columns,
  the licence and paid line, permanent exclusions, the standing agenda (§5) and
  the code-verified build evidence (§6). It also holds the ratified hero (§1).
- **`solutions.md`** (new, 31-08-2026) — **what we sell**: the eight verb-first
  solutions, the universal vs industry-triggered split, and the sixteen-industry
  sweep they were derived from.
- **`website-content.md`** — **what we say**: the story, every pitch, the
  personas, claims discipline. Canonical pitch copy, never re-improvise, copy it.
- `roadmap.md` **no longer exists** (removed 31-08-2026, sequencing deliberately
  deferred). Build status now lives in `products.md` §2 status columns and §6.

Decisions live in `../company/decisions/` (through D24). The pre-inversion
`08-2026.1` docs are superseded: `elevator-pitches.md` there is explicitly
**not to be quoted**.

`lib/platform.ts` mirrors `products.md`; `lib/solutions.ts` mirrors
`solutions.md`. The **"08-2026.2" block at the bottom of `lib/platform.ts` is
current** (hero, howItWorks, featureGroups, commitments, people, notOurs); the
exports above it (layers, capabilities, coordinates, rivals, evidence, currents,
useCases, journey) are pre-inversion and survive only because `/platform` and
`/why-invana` still render them — rewrite those pages against the new block,
then delete the legacy exports. **Add to the plan first, then mirror here** —
never invent entries in either lib file.

**Navigation vocabulary (founder directive, 02-09-2026 — D31, reversing the
31-08-2026 line that retired "platform"):** the site sells **one platform with
six features**. The hero already calls Invana an "Open-source platform", so the
page it points at is the Platform; handing the reader six separate *products*
one scroll later is two product models in two scrolls. **The two header menus
are `/platform` and `/solutions`**; `/products` is a 308 redirect. Three
levels, three words, never interchanged:

| Level | Word | What it is |
|---|---|---|
| The whole | **platform** | Invana |
| The six | **feature** | Ingestion · Modeller · Explorer · Domains · Agents · Governance (`features6`) |
| The ~22 | **capability** | the rows inside each feature (`capabilityGroups[].capabilities`) |

"Product" survives only as an ordinary noun in a sentence ("nothing unbuilt is
dressed as a product") and as the plan-of-record filename `products.md` — the
company repo still files the six there because they are the things that get
built and the founder will organise them as products later. The site does not
borrow that word. Solution names are verb-first and in the customer's voice
("Model your domain"); the technical role ("Ontology editor") is the subhead and
the SEO title, never the heading. No solution is called a "layer".

**Header structure (founder directive, 31-08-2026; the first menu renamed
Products → Platform on 02-09-2026, D31):** four menus — **Platform ·
Solutions · Developers · Company** — plus Pricing and Blog on the left, and on
the right edge a single **Get started** CTA (→ `/get-started`), **search**, the
GitHub icon and the theme toggle. **The `Changelog ↗` and `Docs ↗` buttons were removed from
the right edge** (founder, 31-08-2026): that slot is for the action, not for
outbound reading, and neither destination was lost — Docs stays in the
Developers menu and the Platform Explore rail, Changelog in that rail and the
footer. **"Resources" was removed**; **Integrations
hangs off Platform (logo strip + Explore rail) and Developers**.

**Search — added 01-09-2026 (founder), reversing the 31-08-2026 "there is no
search box" line that stood here.** It is an **icon button immediately right of
the Get started CTA**, not a field: an input there would compete with the CTA,
and the palette it opens is the same width on every viewport. ⌘K / Ctrl-K opens
it from anywhere. `components/site/site-search.tsx` wraps the design kit's
`CommandDialog`; `lib/search.ts` builds the index **server-side from the same
modules the pages render from** (`solutions.ts`, `platform.ts`, `integrations.ts`,
`blog.ts` + a hand-written list of the ten marketing routes), so a destination
cannot exist in the nav and be missing from search. **No crawler, no external
search service, no request per keystroke** — the whole index ships with the
shell and filters in the browser, so nothing a visitor types leaves their
machine. `SearchEntry.keywords` is matched but never rendered; **`Solution.reach`
is internal-only and must never be put in it**, since anything matchable is
effectively published. The mobile sheet mirrors the same destinations in the same order —
they share `developerGroups` / `companyGroups` / the Explore rails so the two
surfaces cannot drift. The company-repo home for this is
`../company/mvp/08-2026.2/sitemap.md` → "Header navigation".

**Developers menu (founder directive, 31-08-2026):** three entries only —
`Docs ↗` · Integrations · **Open source projects ↗** (→ `github.com/invana`).
Platform and Solutions were removed: they are their own header menus, and a
developer opening "Developers" is not looking for the marketing shelf. The
GitHub entry is named for what a visitor is looking for — our open source
projects — not for the site it happens to be hosted on.

**`/get-started` is a page (founder directive, 31-08-2026):** it carries the two
ways in, side by side — **install it yourself** (clone → connect your graph
database → model → ask → serve your agents) and **run a pilot with us** (we
model your first domain and wire your agents; the form itself is `/contact`).
The header CTA and the homepage hero CTA both point at it. The homepage band
that used to own the `#get-started` anchor is now `#open-source` — its content
is "use it / contribute to it", not "start here".

**The changelog is not a page (founder directive, 31-08-2026):** it is written
where the changes are made — `CHANGELOG.md` in `invana/invana` — and every
surface links out to it (`/changelog` 308-redirects there). A changelog kept in
marketing HTML goes stale against the code; one kept next to the code cannot.

- **Internal vocabulary never ships.** Go-to-market and planning language — how
  something sells, who the buyer is, reach or segment labels ("sells
  everywhere", "needs a domain"), effort and sequencing, competitor reasoning,
  "the wedge", and derivation notes about how a list was produced — belongs in
  the company repo, never on a page. **When a plan document and a page share a
  table, the page gets the customer-facing half only.** Fields that carry such
  vocabulary are marked INTERNAL in the lib files (`Solution.reach`) and must
  never be rendered. (Founder directive, 31-08-2026, after "Sells everywhere" /
  "Needs a domain" shipped as public menu headings.)

Positioning guardrails that copy must hold (08-2026.2 products.md §4, D19, D20):

- **The hero is ratified, one home, verbatim** — tagline "An ontology-governed
  operating system for humans and AI agents.", description "Open-source
  platform to model and build knowledge graphs your AI agents use as grounded
  context and your people can audit.", kickers "Open source ·
  Self-hosted · Governed"
  (all three revised 02-09-2026; "Governed AI" is barred as a kicker — it names
  the AI-governance category we do not ship). Never re-word it; changes happen in
  the company repo first.
  - **The description takes no opening article.** The h1 opens "An…"; "An/A/The +
    noun phrase" directly beneath repeats the frame and the two blocks stutter
    (founder, 02-09-2026). Do not restore "An", and do not "fix" the fragment —
    headline register is deliberate. The definitional "Invana is an open-source
    platform…" belongs in the repo description and org README, not here: this
    string is the OG/Twitter description and the unfurl title already says
    "Invana".
  - **The privacy fact is NOT in the description** — it was, for part of
    02-09-2026 (*"on your own infrastructure"*), and the founder traded it for
    the two verbs in the final wording. Know the cost: `hero.description` is also
    the OG/Twitter string and a share card renders title + description only, so
    an unfurl says nothing about self-hosting; the fact now lives only in the
    *Self-hosted* kicker, which share cards do not render. If it is ever bought
    back, the agreed placement is the em-dash tail *"— on your own
    infrastructure."* — never inside the verb chain. Barred in it: *private* / *privacy* (a
    category we would have to defend), *self-hosted* (the chip 40px above it — a
    verbatim echo makes the strip look pointless), and an unqualified *"nothing
    leaves your network"*, which is **false** once a hosted provider is bound
    (`nl.explain` sends rows to the provider). Provider choice is a qualifier,
    not the value proposition; the claim that would earn hero space — restricted
    data cannot reach a provider below its trust level — is 🔨 and waits.
  - **`-governed`, never `-powered`.** "Ontology-powered operating system" is
    Palantir's exact string and is barred, along with *ontology-driven* /
    *ontology-based* / *powered by your ontology*. The ontology is the boundary,
    not the engine — that one word is the whole distance between the sentences.
  - **Which hero string feeds which surface** is the table above `hero` in
    `lib/platform.ts` — the `<title>` comes from `titleTag` (≤60 chars), not from
    the tagline. Never write either string inline.
- **Lead with the platform, agents second.** The 08-2026.2 inversion: the graph
  platform (model · explore · ask) is the story; agents and governance are what
  it grows into. Gatehouse framing is withdrawn — no flight-recorder hero, no
  standalone governance product on the site.
- **Vocabulary:** hero says "humans and AI agents"; body copy says "people and
  agents". Never "build AI agents with Invana" — always *ground / scope /
  govern / serve*; framework agents are clients, not competitors. Never
  "profiling" (GDPR-loaded) — the entity-page feature is **Fact sheets**. Never
  Zep/Graphiti memory language ("gathers and remembers facts", temporal facts) —
  facts are statements with receipts; memory, when it comes, is governed recall
  from the record. Never Palantir's sentences ("ontology-powered operating
  system"); Palantir is a comparison-page search term only. Watch the Graphiti
  gap: never drift toward "build … for AI agents".
- **Non-technical first.** The homepage reader may be a C-suite or PM visitor
  who knows what a knowledge graph is but not Cypher: plain-language examples
  before jargon; "MCP" appears with a gloss ("the AI tools your team already
  uses"), query-language names live in developer contexts.
- **No accuracy claim ships unmeasured** (mechanism claims only) until the P0
  benchmark publishes. **No competitor named** until comparison pages ship (P5).
- **Nothing unbuilt is claimed as built.** Every capability carries a `Status`
  (`shipping` / `building` / `planned` / `never`); the homepage keeps the honest
  built-vs-missing table. The domain MCP endpoint is `building` (ships P1);
  per-agent MCP, approvals, packages are later phases.
- **Ontology colours** (the storyboard device) are the `--ont-*` custom
  properties in `app/globals.css` — content semantics, defined once there;
  reference only via `var(--ont-*)` / the `.ont-chip` class.

**Simulation is out of the plan** (founder directive, 31-08-2026 — D24;
supersedes the 28-08-2026 split). *"Remove simulation, we only want to do impact
analysis but not simulation yet."* Scenario branching — branch a domain,
propagate, compare — is **not a capability, not a product and not a roadmap
entry**; it appears on no surface, and `v2`/"later" framing for it is gone too.
**Impact analysis** ("what breaks if this fails") stays and ships: a blast-radius
question is a multi-hop traversal the grounded asking path already answers, and
it is Explorer's, not a product of its own. Consequences already applied: four
tiers not five, **eight solutions not nine** (*Test before you commit* removed),
and Simulate's non-simulation features moved to Governance.

**The six features (08-2026.2, founder decision 29-08-2026; called *products*
until D31, 02-09-2026):** Ingestion ·
Modeller · Explorer · Domains · Agents · Governance — defined by the job each
does; **Studio is the workspace, not a seventh**. Tiers (T1–T5) are
architecture, not navigation. `lib/marketing-products.ts` still carries the
pre-inversion four (Modeller · Graph Engine · Agents · Studio) — rewrite it
against products.md §2, then retire the old registry.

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

- **Documentation is not written here at all.** Docs live at **docs.invana.io**
  (founder directive, 31-08-2026) — this repo is the marketing site. Never add a
  `/docs` route or a `content/docs` tree back; link out instead.
- New marketing pages that stand in for future content get a short "coming soon"
  line, never invented copy.
- Marketing copy should come from the user / the existing site, not be invented.

## SEO — `lib/seo.ts` + `components/site/json-ld.tsx` (built 02-09-2026)

**Every page calls `pageMetadata({ title, description, path })`.** It returns the
canonical, the per-page OG and Twitter tags, the RSS alternate and (when asked)
the article tags. A new page that writes a bare `export const metadata = {}`
object ships with no canonical and unfurls as the homepage — which is exactly
what all 40+ pages did before this existed.

**It is not a `<SeoTags />` component, deliberately.** Next owns `<head>` in the
App Router: a component emitting `<meta>` is deduplicated against the
framework's own output and is never seen by the OG crawlers, which run no JS.
The only real component is `<JsonLd />`, because structured data is a `<script>`
in the body.

Rules that hold whoever edits next:

- **Never set `alternates.canonical` in `app/layout.tsx`.** Metadata inherits
  down the segment tree, so a canonical there becomes every page's canonical
  until overridden. Canonicals are per page, from `pageMetadata()`, nowhere else.
- **No schema we cannot serve.** `WebSite.potentialAction` (sitelinks search box)
  is absent because our search is a client-side palette with no `?q=` URL.
- **No schema we cannot evidence.** No `aggregateRating`, no `review` — the one
  structured-data offence that earns a manual action.
- **No invented handles.** There is no X/Twitter account, so `twitter:site` and
  `twitter:creator` stay absent.
- **A breadcrumb schema must match the visible breadcrumb** — same trail, same
  labels.
- **Internal vocabulary never ships — schema included.** A schema field is
  published text; `Solution.reach` is barred there for the same reason it is
  barred from the page.
- **`keywords` meta is not used.** Google has ignored it since 2009; the only
  thing it reliably does is publish your target terms to competitors.
- **AI crawlers are allowed** in `robots.ts` — see the note there.

Two placeholders waiting on @design / the founder: the generated favicon
(`app/icon.tsx`, the wordmark's initial — `Organization.logo` is omitted from
the schema until a real mark exists) and `SITE.verification`, which renders
nothing until a Search Console token is pasted in.

## Design system (non-negotiable)

- All UI from `@invana/ui`; all colors/type/spacing from `@invana/styling` tokens.
  **No hardcoded hex or arbitrary Tailwind values.**
- `@invana/ui` ships no `"use client"` directives → import design-kit components
  in Server Components via the `@/components/dk` boundary, not `@invana/ui` directly.
- `@invana/ui` has **no form fields at all** — no Input, Textarea, Checkbox
  **or Select**. (`RichSelect` is a Popover-based control for app chrome and
  `SearchInput` is a composed widget; neither is a native form field.) They live
  in **`@invana/forms`**, which **is installed here as of 01-09-2026** (0.0.19,
  with `react-hook-form` and `@hookform/resolvers` alongside it; `@invana/ui`
  and `@invana/styling` were bumped 0.0.14 → 0.0.19 in the same change).
  **Forms are built with it, not by hand** — declare the fields as a
  `FieldConfig[]` and let `ObjectField` render them.
  `components/marketing/contact-form.tsx` is the reference implementation. The
  old hand-styled-native-field rule is **retired**; if a form needs a field the
  kit lacks, add it to the kit rather than reintroducing native inputs here.
  - Its dist must be scanned for classes in `globals.css`
    (`@source "../node_modules/@invana/forms/dist"`) — without that a new form
    renders unstyled.
  - It ships **no `"use client"` banners**, exactly like `@invana/ui`, so it can
    only be imported from a client component (or through a `@/components/dk`
    style shim).
  - Validation goes through a **zod schema + `zodResolver`**, because
    `FieldConfig` carries no per-field rules. `FormMessage` then renders the
    error under the field it belongs to — better than the browser tooltip the
    native `required` attribute gave us.
  - **Five known upstream gaps, all worked around and written up at the bottom
    of `contact-form.tsx`** — read that note before fighting one again:
    `FieldConfig.placeholder` is silently dropped for every non-text field type;
    `ObjectFieldProps.control` is typed such that a typed RHF `Control` needs a
    cast; `SelectTrigger` is `h-9 shadow-sm` against `Input`'s shadowless `h-10`
    at `size="md"`; `CheckboxGroupField`'s horizontal orientation does not wrap;
    and the missing `"use client"` banner above.
- The **`appearance-none` rule still binds any native form control that
  survives** — the kit's own components already handle it. A native `<select>`
  keeps the OS's rounding, fill and chevron and ignores
  `background`/`border-radius`/most of `border` until `appearance: none` is set;
  Safari does the same to `type="search"`. This bit us on 01-09-2026 — squaring
  the form fields left the three contact-form selects wearing macOS's rounded
  button beside square inputs. Moving to `@invana/forms` is what removed it.
- Marketing type scale is centralized in `app/globals.css` under `.marketing`
  (redefines `--text-*`). Don't sprinkle `text-lg`/`leading-*` per element.
- **The homepage hero owns the first screen** (founder, 02-09-2026: *"why model
  anything is showing in the landing page view"*). It carries
  `min-h-[calc(100svh-3.5rem)]` — the viewport less the `h-14` header, in `svh`
  so a phone's collapsing URL bar cannot pull the next band up into the fold.
  **Anything added to the hero is taken out of the fold:** the right column
  already runs ~584px, so check 1280×720 and 1440×700 before adding a line. The
  min-height is a floor, never a cap — phones and tablets stack past it and
  flow, which is the intended behaviour. **No scroll cue at the foot** — one was
  drafted and cut the same night (founder: *"this is not needed"*).
- **The header rail switches at `lg`, not `md`.** Four dropdowns plus Pricing
  and Blog against the CTA and three icons needs ~1000px; at `md` the clusters
  collided and pushed the theme toggle off the right edge of an 830px tablet.
  Tablets get the same sheet as phones (the `Get started` CTA stays visible from
  `sm` up). Adding a header menu means re-checking 1024px.

## Conventions

- Central registries / content loaders: `lib/platform.ts`, `lib/solutions.ts`,
  `lib/marketing-products.ts`, `lib/blog.ts`, `lib/integrations.ts`. Content
  lives behind these modules so the source (JSON/MDX) can be swapped.
  (`lib/products.ts`, `lib/source.ts`, `lib/projects.ts` and `lib/layout.shared.tsx`
  were deleted with the docs / `/opensource` cut on 31-08-2026.)
- **Off-site destinations:** `https://docs.invana.io` (docs) and
  `https://github.com/invana` (code). `/docs/*`, `/opensource` and
  `/contributing` are redirects in `next.config.mjs`, not pages.
- **Never commit unless the user explicitly asks.**
