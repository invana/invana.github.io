import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,

  /**
   * Pages removed on 31-08-2026 (founder directive): documentation left this
   * site for docs.invana.io, and /opensource + /contributing + /changelog were
   * cut — the code, the contribution terms and the release history live on
   * GitHub, where a developer looks. The old URLs are indexed, so they redirect
   * rather than 404.
   *
   * The docs redirect is temporary (307) on purpose: it lands on the docs
   * site's root until docs.invana.io's URL structure is settled, at which point
   * this becomes a per-page permanent map.
   */
  async redirects() {
    return [
      { source: "/docs", destination: "https://docs.invana.io", permanent: false },
      {
        source: "/docs/:path*",
        destination: "https://docs.invana.io",
        permanent: false,
      },
      {
        source: "/opensource",
        destination: "https://github.com/invana",
        permanent: true,
      },
      {
        source: "/contributing",
        destination: "https://github.com/invana/invana",
        permanent: true,
      },
      {
        source: "/changelog",
        destination: "https://github.com/invana/invana/blob/main/CHANGELOG.md",
        permanent: true,
      },

      /**
       * Renamed on 31-08-2026: "platform" is retired as a navigation label and
       * a page name. Both of these used to be served as pages containing a
       * `<meta http-equiv="refresh">` — a WCAG 2.2.1 failure (an unannounced
       * timed page change) that also drops the referrer and is a weaker signal
       * to crawlers than a 308. Real HTTP redirects instead.
       */
      { source: "/platform", destination: "/products", permanent: true },

      /**
       * Cypher and Gremlin were directory entries until 02-09-2026, when query
       * languages became a tag on the databases that speak them rather than
       * cards of their own (founder: a language is not something you bring).
       * Both pages were in the sitemap and `/integrations/cypher` was one of
       * the five `supported` pages, so they redirect to the databases view
       * where the languages are now surfaced, rather than 404.
       */
      ...["cypher", "gremlin"].map((slug) => ({
        source: `/integrations/${slug}`,
        destination: "/integrations?kind=connector&category=databases",
        permanent: true,
      })),

      /**
       * The pre-inversion four product pages (Modeller · Graph Engine · Agents
       * · Studio). Enumerated rather than wildcarded on purpose: real
       * per-product pages for the six return later, and a `/products/:slug`
       * catch-all would silently swallow them.
       */
      ...["modeller", "graph-engine", "agents", "studio"].map((slug) => ({
        source: `/products/${slug}`,
        destination: "/products#products",
        permanent: true,
      })),
    ];
  },
};

export default withMDX(config);
