import type { MetadataRoute } from "next";
import { solutions } from "@/lib/solutions";

const BASE = "https://invana.io";

/**
 * Data-driven sitemap for the marketing site. Documentation is not part of this
 * site (31-08-2026) — it lives at docs.invana.io and ships its own sitemap, and
 * the changelog lives in the repo. As blog / integrations / use-cases gain
 * content, add their loaders here.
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

  return [...staticRoutes, ...solutionPages];
}
