import type { MetadataRoute } from "next";
import { getConnectors } from "@/lib/connectors";
import { absoluteUrl } from "@/lib/seo";

/**
 * Data-driven sitemap: the marketing pages and one page per connector.
 * `lastModified` is left unset: a build-time date on every URL tells crawlers
 * the whole site changed on every deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = (
    [
      ["/", 1.0],
      ["/platform", 0.9],
      ["/developers", 0.8],
      ["/developers/connectors", 0.8],
      ["/pricing", 0.8],
      ["/about", 0.5],
      ["/contact", 0.5],
    ] as const
  ).map(([path, priority]) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly" as const,
    priority,
  }));

  const connectorPages = getConnectors().map((c) => ({
    url: absoluteUrl(`/developers/connectors/${c.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...connectorPages];
}
