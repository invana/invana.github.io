import { getPosts } from "@/lib/blog";
import { solutions } from "@/lib/solutions";
import { features6 } from "@/lib/platform";
import { getIntegrations } from "@/lib/integrations";

/**
 * The header search index.
 *
 * Built on the server from the same modules the pages render from, so a
 * destination cannot exist in the nav and be missing from search, or survive
 * here after its page is deleted. There is no crawler and no external service:
 * the site is small enough that the whole index ships with the shell.
 *
 * INTERNAL VOCABULARY: `Solution.reach` is internal-only (company repo,
 * founder directive 31-08-2026) and must never reach `keywords` — keywords are
 * matched, and anything matchable is effectively published.
 */
export interface SearchEntry {
  href: string;
  title: string;
  desc?: string;
  /** The heading it is listed under in the palette. */
  group: string;
  /** Matched but never rendered — the words people actually type. */
  keywords?: string;
}

const DOCS_URL = "https://docs.invana.io";
const GITHUB_URL = "https://github.com/invana";

/** The marketing routes, in the order someone would meet them. */
const pages: SearchEntry[] = [
  {
    href: "/",
    title: "Home",
    desc: "An ontology-governed operating system for humans and AI agents.",
    group: "Pages",
    keywords: "overview start hero ontology knowledge graph operating system",
  },
  {
    href: "/platform",
    title: "Platform",
    desc: "The six features, and the full capability map with build status.",
    group: "Pages",
    keywords: "products features matrix what is built ingestion modeller explorer domains agents governance",
  },
  {
    href: "/solutions",
    title: "Solutions",
    desc: "What you can do with Invana, as outcomes.",
    group: "Pages",
    keywords: "use cases outcomes",
  },
  {
    href: "/why-invana",
    title: "Why Invana",
    desc: "How we compare — recall versus bounded context.",
    group: "Pages",
    keywords: "compare comparison alternative rag retrieval memory bounded context honest refusal",
  },
  {
    href: "/pricing",
    title: "Pricing",
    desc: "Two editions, both self-hosted. The open-source one is free; what Enterprise adds.",
    group: "Pages",
    keywords: "cost licence license apache 2.0 open source enterprise sso free editions hosted managed",
  },
  {
    href: "/integrations",
    title: "Integrations",
    desc: "The databases and tools Invana connects to.",
    group: "Pages",
    keywords: "connect neo4j memgraph janusgraph neptune arcadedb cypher gremlin mcp",
  },
  {
    href: "/about",
    title: "About",
    desc: "The purpose and the vision because of which we exist.",
    group: "Pages",
    keywords: "company story founder mission",
  },
  {
    href: "/blog",
    title: "Blog",
    desc: "Writing from the team.",
    group: "Pages",
    keywords: "posts articles writing news",
  },
  {
    href: "/get-started",
    title: "Get started",
    desc: "Install it yourself, or run a pilot with us.",
    group: "Pages",
    keywords: "install setup demo trial pilot docker clone download",
  },
  {
    href: "/contact",
    title: "Contact",
    desc: "Get in touch with us.",
    group: "Pages",
    keywords: "email talk to us design partner support",
  },
];

/** Off-site, and marked as such — the palette is not allowed to imply a route. */
const elsewhere: SearchEntry[] = [
  {
    href: DOCS_URL,
    title: "Docs ↗",
    desc: "Install, model, query — the documentation site.",
    group: "Elsewhere",
    keywords: "documentation guide reference api tutorial",
  },
  {
    href: GITHUB_URL,
    title: "GitHub ↗",
    desc: "Every repo we build in the open.",
    group: "Elsewhere",
    keywords: "code source repository issues contribute",
  },
];

export function buildSearchIndex(): SearchEntry[] {
  return [
    ...pages,
    ...solutions.map((s) => ({
      // No per-solution route exists — /solutions is one page with anchors.
      href: `/solutions#${s.id}`,
      title: s.name,
      desc: s.line,
      group: "Solutions",
      // `role` is the public subhead, and `industries` is plain industry names
      // — both are safe to match on, even though neither the industry list nor
      // any per-solution page renders them now. `reach` is not safe, and is
      // deliberately absent.
      keywords: `${s.role} ${s.industries.join(" ")}`,
    })),
    ...features6.map((f) => ({
      // No per-feature route exists — /platform is one page with band anchors.
      href: "/platform#features",
      title: f.name,
      desc: f.job,
      group: "Platform",
    })),
    ...getIntegrations().map((i) => ({
      href: `/integrations/${i.slug}`,
      title: i.name,
      group: "Integrations",
    })),
    ...getPosts().map((p) => ({
      href: p.url,
      title: p.data.title,
      desc: p.data.description,
      group: "Blog",
    })),
    ...elsewhere,
  ];
}
