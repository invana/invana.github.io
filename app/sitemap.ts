import type { MetadataRoute } from "next";
import { solutions } from "@/lib/solutions";
import { getIntegrations } from "@/lib/integrations";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

/**
 * Data-driven sitemap for the marketing site. Documentation is not part of this
 * site (31-08-2026) — it lives at docs.invana.io and ships its own sitemap, and
 * the changelog lives in the repo.
 *
 * The 23 integration pages and the blog posts were missing (01-09-2026). The
 * connector pages are the ones most likely to be found cold from search — "does
 * X work with a knowledge graph" — so leaving them out of the sitemap while
 * worrying about how they were rendered was the wrong way round.
 *
 * **`priority` and `lastModified` added 02-09-2026.** Priority is a relative
 * hint *within one site* — it says nothing to Google about ranking, only about
 * where to spend crawl budget when it cannot fetch everything, which is exactly
 * the situation a 40-page site with three real posts is in. `lastModified` is
 * only set where a real date exists (the posts): a build-time `new Date()` on
 * every URL tells the crawler the whole site changed on every deploy, which is
 * how a sitemap teaches Google to stop trusting its own dates.
 *
 * URLs go through `absoluteUrl()` so the sitemap cannot drift from the
 * canonicals — one base, one normalisation, in lib/seo.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = (
    [
      ["/", 1.0],
      ["/products", 0.9],
      ["/solutions", 0.9],
      ["/pricing", 0.8],
      ["/get-started", 0.8],
      ["/why-invana", 0.7],
      ["/integrations", 0.7],
      ["/blog", 0.6],
      ["/about", 0.5],
      ["/contact", 0.5],
    ] as const
  ).map(([path, priority]) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly" as const,
    priority,
  }));

  const solutionPages = solutions.map((s) => ({
    url: absoluteUrl(`/solutions/${s.id}`),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const integrationPages = getIntegrations().map((i) => ({
    url: absoluteUrl(`/integrations/${i.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const blogPages = getPosts().map((p) => ({
    url: absoluteUrl(p.url),
    lastModified: new Date(p.data.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...solutionPages,
    ...integrationPages,
    ...blogPages,
  ];
}
