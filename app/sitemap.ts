import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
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
    "/why-invana",
    "/platform",
    "/blog",
    "/integrations",
    "/use-cases",
    "/contact",
    "/about",
    "/pricing",
    "/opensource",
    "/contributing",
  ].map(
    (path) => ({ url: `${BASE}${path}`, changeFrequency: "weekly" as const }),
  );

  const productLatest = products.map((p) => ({
    url: `${BASE}/docs/${p.id}/latest`,
    changeFrequency: "weekly" as const,
  }));

  const docPages = source.getPages().map((page) => ({
    url: `${BASE}${page.url}`,
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...productLatest, ...docPages];
}
