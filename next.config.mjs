import fs from "node:fs";

/**
 * Dev only: `content/connectors/*.json` is read with `fs` at render time, so Next's
 * module watcher never sees an edit — the page stayed stale, or 500'd on a
 * half-saved file, until a manual reload. Touching `lib/connectors.ts` when
 * `content/` changes makes Next recompile it and hot-reload the open page.
 */
function watchContent() {
  if (globalThis.__invanaContentWatch) return;
  globalThis.__invanaContentWatch = true;
  let timer;
  fs.watch("content", { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const now = new Date();
      fs.utimesSync("lib/connectors.ts", now, now);
    }, 150);
  });
}

if (process.argv.includes("dev")) watchContent();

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
       * Renamed TWICE. On 31-08-2026 "platform" was retired as a navigation
       * label and a page name, and /platform 308'd to /products. On 02-09-2026
       * (D31) the founder reversed it: the hero calls Invana an "Open-source
       * platform", so the page that hero points at is the Platform, and the six
       * things on it are its features rather than six separate products. The
       * redirect flips with it.
       *
       * Both directions have been live and indexed, so /products keeps a 308
       * rather than 404ing. Before either of these, both URLs were served as
       * pages containing a `<meta http-equiv="refresh">` — a WCAG 2.2.1 failure
       * (an unannounced timed page change) that also drops the referrer and is
       * a weaker signal to crawlers than a 308. Real HTTP redirects instead.
       */
      { source: "/products", destination: "/platform", permanent: true },

      /**
       * Pages removed on 07-12-2026, when the site moved to the README's five
       * core features: integrations became connectors under /developers, and
       * /get-started became the /developers quickstart. Indexed, so they redirect.
       */
      { source: "/get-started", destination: "/developers#quickstart", permanent: true },
      { source: "/pricing", destination: "/platform#open-source", permanent: true },
      { source: "/solutions", destination: "/platform", permanent: true },
      { source: "/why-invana", destination: "/platform", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/integrations", destination: "/developers/connectors", permanent: true },
      { source: "/integrations/openai", destination: "/developers/connectors/openai-compatible", permanent: true },
      ...["neo4j", "memgraph", "arcadedb", "janusgraph", "anthropic", "ollama", "lm-studio", "postgresql"].map(
        (slug) => ({
          source: `/integrations/${slug}`,
          destination: `/developers/connectors/${slug}`,
          permanent: true,
        })
      ),
      { source: "/integrations/:path*", destination: "/developers/connectors", permanent: true },

      /**
       * The pre-inversion four product pages (Modeller · Graph Engine · Agents
       * · Studio). Enumerated rather than wildcarded on purpose: real
       * per-feature pages for the six return later, and a `/products/:slug`
       * catch-all would silently swallow them.
       *
       * The bare `/products` rule above does not shadow these: a source with
       * no wildcard matches that path exactly. Destination follows the rename.
       */
      ...["modeller", "graph-engine", "agents", "studio"].map((slug) => ({
        source: `/products/${slug}`,
        destination: "/platform",
        permanent: true,
      })),
    ];
  },
};

export default config;
