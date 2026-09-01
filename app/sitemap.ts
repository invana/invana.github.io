import type { MetadataRoute } from "next";
import { solutions } from "@/lib/solutions";
import { getIntegrations } from "@/lib/integrations";
import { getPosts } from "@/lib/blog";

const BASE = "https://invana.io";

/**
 * Data-driven sitemap for the marketing site. Documentation is not part of this
 * site (31-08-2026) — it lives at docs.invana.io and ships its own sitemap, and
 * the changelog lives in the repo.
 *
 * The 23 integration pages and the blog posts were missing (01-09-2026). The
 * connector pages are the ones most likely to be found cold from search — "does
 * X work with a knowledge graph" — so leaving them out of the sitemap while
 * worrying about how they were rendered was the wrong way round.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/products",
    "/solutions",
    "/why-invana",
    "/integrations",
    "/blog",
    "/pricing",
    "/get-started",
    "/about",
    "/contact",
  ].map(
    (path) => ({ url: `${BASE}${path}`, changeFrequency: "weekly" as const }),
  );

  const solutionPages = solutions.map((s) => ({
    url: `${BASE}/solutions/${s.id}`,
    changeFrequency: "weekly" as const,
  }));

  const integrationPages = getIntegrations().map((i) => ({
    url: `${BASE}/integrations/${i.slug}`,
    changeFrequency: "monthly" as const,
  }));

  const blogPages = getPosts().map((p) => ({
    url: `${BASE}${p.url}`,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...staticRoutes,
    ...solutionPages,
    ...integrationPages,
    ...blogPages,
  ];
}
