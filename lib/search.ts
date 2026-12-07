import { features } from "@/lib/platform";
import { getConnectors } from "@/lib/connectors";
import { developerResources } from "@/lib/developers";

/**
 * The header search index.
 *
 * Built on the server from the same modules the pages render from, so a
 * destination cannot exist in the nav and be missing from search, or survive
 * here after its page is deleted. There is no crawler and no external service:
 * the whole index ships with the shell and filters in the browser.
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

const pages: SearchEntry[] = [
  {
    href: "/",
    title: "Home",
    desc: "The ontology-governed operating system for humans and AI agents.",
    group: "Pages",
    keywords: "overview start ontology knowledge graph operating system",
  },
  {
    href: "/platform",
    title: "Platform",
    desc: "The five core features, each marked as built today.",
    group: "Pages",
    keywords: "features governed access graph database ontology editor assistant boards observability",
  },
  {
    href: "/developers",
    title: "Developers",
    desc: "Quickstart, connectors, docs, Storybooks and the code.",
    group: "Pages",
    keywords: "install setup quickstart clone docker run from source api cli python",
  },
  {
    href: "/pricing",
    title: "Pricing",
    desc: "Two editions, both self-hosted. The open-source one is free; what Enterprise adds.",
    group: "Pages",
    keywords: "cost licence license apache 2.0 open source enterprise sso free editions hosted managed",
  },
  {
    href: "/about",
    title: "About",
    desc: "The purpose and the vision because of which we exist.",
    group: "Pages",
    keywords: "company story founder mission",
  },
  {
    href: "/contact",
    title: "Contact",
    desc: "Get in touch with us.",
    group: "Pages",
    keywords: "email talk to us pilot partner support",
  },
];

export function buildSearchIndex(): SearchEntry[] {
  return [
    ...pages,
    ...features.map((f) => ({
      href: `/platform#${f.id}`,
      title: f.title,
      desc: f.blurb,
      group: "Platform",
    })),
    ...getConnectors().map((c) => ({
      href: `/developers/connectors/${c.slug}`,
      title: c.name,
      desc: c.tagline,
      group: "Connectors",
      keywords: `${c.category} ${c.protocol} ${c.tags.join(" ")}`,
    })),
    ...developerResources
      .filter((r) => r.external)
      .map((r) => ({ href: r.href, title: `${r.title} ↗`, desc: r.desc, group: "Developers" })),
  ];
}
