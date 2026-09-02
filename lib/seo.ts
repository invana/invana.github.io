/**
 * SEO — one builder every page calls, and the structured-data shapes.
 *
 * **Why this is a function and not a `<SeoTags />` component.** In the App
 * Router, React does not own `<head>` — Next does. A component rendering
 * `<meta>` tags would be deduplicated against Next's own output, would not be
 * read by the OG/Twitter crawlers that never run JS, and would fight the
 * `metadata` export the framework already merges across segments. So the tags
 * come from `pageMetadata()`, and the one thing that genuinely *is* a component
 * — the JSON-LD `<script>` — lives in `components/site/json-ld.tsx`.
 *
 * What every page gets by calling this, and did not have before (02-09-2026):
 *
 * | | Before | Now |
 * |---|---|---|
 * | `<link rel=canonical>` | **on no page at all** | every page, absolute |
 * | `og:title` / `og:description` | the homepage's, on all 40+ pages | its own |
 * | `og:url` | root only | its own |
 * | `twitter:*` | the homepage's | its own |
 * | RSS discovery | not in `<head>` | `alternates.types` |
 *
 * The canonical is the load-bearing one. The site links
 * `/integrations?category=…` and `/blog?tag=…` itself, and every link shared
 * from LinkedIn or a newsletter comes back with `?utm_*` — without a canonical
 * each of those is a separate URL competing with the page it came from.
 */

import type { Metadata } from "next";
import { hero } from "@/lib/platform";

export const SITE = {
  url: "https://invana.io",
  name: "Invana",
  /** Used for `og:locale`. Not a language-alternates claim — there is one locale. */
  locale: "en_US",
  github: "https://github.com/invana",
  docs: "https://docs.invana.io",
  email: "hi@invana.io",
  /**
   * Search-console / webmaster verification tokens. Empty strings are omitted
   * from `<head>` rather than rendered blank — paste a token here after adding
   * the property in Google Search Console or Bing Webmaster Tools.
   *
   * No X/Twitter handle is set anywhere in this repo, so `twitter:site` and
   * `twitter:creator` are deliberately absent: an invented handle attributes our
   * cards to whoever actually owns it.
   */
  verification: { google: "", bing: "" },
} as const;

/** Site-relative path → absolute URL. Trailing slashes are normalised away so
 *  `/pricing` and `/pricing/` cannot canonicalise to two different strings. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const clean = ("/" + path).replace(/\/+/g, "/").replace(/(.+)\/$/, "$1");
  return `${SITE.url}${clean}`;
}

/** The rendered `<title>`, duplicating the root template `"%s — Invana"`.
 *  OG and Twitter titles do not inherit that template, so the social card would
 *  otherwise say something different from the tab. */
function renderTitle(title?: string | { absolute: string }): string {
  if (!title) return hero.titleTag;
  if (typeof title === "object") return title.absolute;
  return `${title} — ${SITE.name}`;
}

export interface PageSeo {
  /** A string goes through the root's `"%s — Invana"` template; `{ absolute }`
   *  skips it, for titles that already end in the brand. */
  title?: string | { absolute: string };
  description: string;
  /** Site-relative, no query string — this becomes the canonical. */
  path: string;
  /** `article` adds the published/author tags social platforms read. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  /** Overrides the inherited card. Leave unset to use the route's own
   *  `opengraph-image` file, or the root card if it has none. */
  image?: string;
  /** Thin, duplicate or utility pages. Follows links, keeps them out of the index. */
  noindex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  image,
  noindex,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const rendered = renderTitle(title);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      // Feed discovery on every page, not only /blog — this is what a reader
      // adds when they are on the page they liked, not the index.
      types: {
        "application/rss+xml": [
          { url: absoluteUrl("/blog/rss.xml"), title: `${SITE.name} blog` },
        ],
      },
    },
    openGraph: {
      type,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      title: rendered,
      description,
      ...(image ? { images: [{ url: image }] } : {}),
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors,
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: rendered,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* -------------------------------------------------------------------------- */
/* Structured data                                                            */
/*                                                                            */
/* Rendered by <JsonLd />. Two rules hold here, and they are the same claims   */
/* discipline the copy follows:                                               */
/*                                                                            */
/* - **No schema we cannot serve.** `WebSite.potentialAction` (the sitelinks   */
/*   search box) is deliberately absent: our search is a client-side palette   */
/*   with no `?q=` URL behind it, and declaring the action without the         */
/*   endpoint is a broken promise to the crawler.                             */
/* - **No schema we cannot evidence.** No `aggregateRating`, no `review` —     */
/*   there are no ratings, and inventing them is the one structured-data       */
/*   offence that earns a manual action.                                      */
/* -------------------------------------------------------------------------- */

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE.url,
    description: hero.metaDescription,
    email: SITE.email,
    // `logo` is omitted on purpose: there is no logomark in this repo — the
    // wordmark is set in type — and Google's knowledge panel wants a real mark,
    // not the 1200×630 social card. Add it here the day @design ships one.
    sameAs: [SITE.github],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE.name,
    url: SITE.url,
    description: hero.metaDescription,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/**
 * The platform itself. Sits on /platform and /pricing — the two pages a
 * "is there an open-source Palantir-style ontology" search should land on.
 *
 * The offer is the free edition, which genuinely is $0 (D19, Apache 2.0).
 * Enterprise carries no public price, so it is not modelled as a second offer:
 * a `price` we will not honour on a call is worse than no offer at all.
 */
export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE.name,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Knowledge graph / ontology platform",
    operatingSystem: "Linux, macOS, Windows — self-hosted, Docker",
    url: SITE.url,
    description: hero.description,
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    isAccessibleForFree: true,
    publisher: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description:
        "Invana, Apache 2.0 — all six features, self-hosted. Invana Enterprise is a paid licence on the same install.",
    },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description?: string;
  path: string;
  date: string | Date;
  authors?: { name: string }[];
  tags?: string[];
}) {
  const published = new Date(post.date).toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(post.path) },
    datePublished: published,
    dateModified: published,
    keywords: post.tags,
    author: post.authors?.length
      ? post.authors.map((a) => ({ "@type": "Person", name: a.name }))
      : [{ "@type": "Organization", "@id": ORG_ID, name: SITE.name }],
    publisher: { "@id": ORG_ID },
  };
}
