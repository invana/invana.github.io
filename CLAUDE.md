# Invana website — working notes

Next.js 16 (App Router, RSC) + Tailwind v4, built on the **Invana Design Kit**
(`@invana/ui` + `@invana/styling`). Package manager: pnpm. Run `pnpm dev` (port 3000).
Fumadocs remains only for `RootProvider` (theme) and its CSS preset; the blog
and its MDX pipeline were removed on 07-12-2026.

**This is the marketing site — it carries no documentation.** Docs live at
**docs.invana.io**; `/docs/*`, `/opensource`, `/contributing` and `/changelog`
redirect off-site (`next.config.mjs`).

## Content source of truth — the product

**Copy mirrors the `invana` repo, never the other way round** (founder,
07-12-2026). Change the source first, then mirror it here.

| Source in `invana/invana` | Mirrored in | What |
|---|---|---|
| `README.md` › Core features, Use it your way | `lib/platform.ts` | the five core features, their status, the four ways in |
| `README.md` › Run from source, What is running | `app/(marketing)/developers/page.tsx` | the quickstart |
| `README.md` › Connectors + each `manifest.yaml` | `content/connectors/*.json` | one file per connector |
| `studio/packages/auth/src/SignInPage.tsx` | `lib/platform.ts` | the tagline and each feature's one-line blurb |
| `FEATURES` in `@invana/ui` (design-kit; Studio's Welcome wizard draws the same) | `components/marketing/feature-band.tsx` | each feature's three numbered pointers and its example on `/platform` |

The `company/` plan docs (`mvp/08-2026.2/`) and `.knowledge/` are **no longer
sources** for this site.

## Site tree

| Route | What |
|---|---|
| `/` | hero, the five core features, Use it your way, Connects to, open source, pilot CTA |
| `/platform` | each core feature in full, Use it your way, the open-source line |
| `/developers` | hub of developer resources (`lib/developers.ts`) + the quickstart (`#quickstart`) |
| `/developers/connectors` · `/[slug]` | the connector directory and one page per connector |
| `/about` · `/contact` | as named; `/contact` is the pilot programme intake |

Header: **Platform · Developers · Company**, then the **Get started**
CTA (→ `/developers#quickstart`), search, the GitHub star button and the theme
toggle. The Developers menu, the `/developers` hub, the footer and search all
read `lib/developers.ts`; list a resource there only once it is live.

The hero's weekly commit and line counts are fetched **live from the visitor's
browser** on every load (founder, 07-12-2026), never at build:
`components/marketing/repo-activity.tsx`. It is the site's only third-party call
from the browser.

## Vocabulary

- **No Enterprise or paid edition** is mentioned anywhere until it launches
  (founder, 07-12-2026). `/pricing` was removed and redirects to `/platform`.

- **Connector**, never *integration*: the package that connects Invana to a kind
  of system. A **connection** is one configured instance (Studio › Settings ›
  Connections). Same words as the product.
- **LLM**, not *AI*, for models and providers. The hero keeps "humans and AI agents".
- **`-governed`, never `-powered`** ("ontology-powered" is Palantir's string).
- **No competitor named** and **no accuracy claim** on any page.
- **Nothing unbuilt is claimed as built.** Features carry the README's status
  (`available` ✅ / `partial` 🟡); connectors carry a support status.

## Connector support levels

`content/connectors/*.json`, statuses in `lib/connector-meta.ts`:

| Status | Means | Today |
|---|---|---|
| `supported` | ships with Invana, tested by us | everything in the README's Connectors table |
| `compatible` | works through a shipped connector over a standard protocol, untested by us | third-party remote MCP servers (`mcp-*`) |

Never promote a connector to `supported` without having run it. Logos are
copied from Studio's `@invana-studio/connector-icons` into `public/connectors/`;
third-party MCP servers use a simple-icons glyph (`brandIcon`).

## Content authoring rules

- **Documentation is not written here at all.** Docs live at **docs.invana.io**
  (founder directive, 31-08-2026) — this repo is the marketing site. Never add a
  `/docs` route or a `content/docs` tree back; link out instead.
- New marketing pages that stand in for future content get a short "coming soon"
  line, never invented copy.
- Marketing copy comes from the product (see *Content source of truth*), never invented.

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
- **The header rail switches at `lg`, not `md`.** The menus
  against the CTA and three icons needed ~1000px; at `md` the clusters
  collided and pushed the theme toggle off the right edge of an 830px tablet.
  Tablets get the same sheet as phones (the `Get started` CTA stays visible from
  `sm` up). Adding a header menu means re-checking 1024px.

## Conventions

- Content loaders: `lib/platform.ts`, `lib/connectors.ts` (server-only) +
  `lib/connector-meta.ts` (client-safe), `lib/developers.ts`, `lib/search.ts`.
- **Off-site destinations** are constants in `lib/developers.ts`.
- **Never commit unless the user explicitly asks.**
