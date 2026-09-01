import type { MetadataRoute } from "next";
import { absoluteUrl, SITE } from "@/lib/seo";

/**
 * Open to everything, deliberately — including the AI crawlers.
 *
 * `@strategy`, 02-09-2026: an open-source company whose distribution problem is
 * being found has nothing to gain from blocking GPTBot, ClaudeBot, PerplexityBot
 * or CCBot. Being the answer when someone asks an assistant "what is an
 * open-source ontology platform" is the same channel as being the blue link,
 * and this site publishes nothing we would not hand a stranger. Revisit only if
 * gated content ever lands here — there is none today.
 *
 * `?tag=` and `?category=` are not disallowed either: the canonical tags
 * collapse them onto the page they filter (lib/seo.ts), which keeps the crawl
 * and passes the signal, where a `Disallow` would throw both away.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE.url,
  };
}
