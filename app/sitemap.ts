import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { solutions } from "@/lib/solutions";
import { source } from "@/lib/source";

const BASE = "https://invana.io";

/**
 * Data-driven sitemap. Static sections + every concrete doc page (from the
 * Fumadocs source) + each product's `/latest` landing. As blog / integrations /
 * use-cases gain content, add their loaders here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/products",
    "/solutions",
    "/why-invana",
    "/integrations",
    "/docs",
    "/blog",
    "/changelog",
    "/contributing",
    "/opensource",
    "/pricing",
    "/about",
    "/contact",
  ].map(
    (path) => ({ url: `${BASE}${path}`, changeFrequency: "weekly" as const }),
  );

  const solutionPages = solutions.map((s) => ({
    url: `${BASE}/solutions/${s.id}`,
    changeFrequency: "weekly" as const,
  }));

  const productLatest = products.map((p) => ({
    url: `${BASE}/docs/${p.id}/latest`,
    changeFrequency: "weekly" as const,
  }));

  const docPages = source.getPages().map((page) => ({
    url: `${BASE}${page.url}`,
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...solutionPages, ...productLatest, ...docPages];
}
