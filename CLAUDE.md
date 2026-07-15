# Invana website — working notes

Next.js 16 (App Router, RSC) + Fumadocs 16 (docs only) + Tailwind v4, built on
the **Invana Design Kit** (`@invana/ui` + `@invana/styling`). Package manager: pnpm.
Run `pnpm dev` (port 3000). Docs live under `/docs/{product}/{version}/...`.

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

- Central registries / content loaders: `lib/products.ts`, `lib/source.ts`,
  `lib/blog.ts`, `lib/integrations.ts`, `lib/use-cases.ts`, `lib/projects.ts`.
  Content lives behind these modules so the source (JSON/MDX) can be swapped.
- Docs versions: real folders under `content/docs/<product>/<version>/`; `latest`
  is a runtime redirect. Each version needs an `index.mdx` + `meta.json`.
- **Never commit unless the user explicitly asks.**
