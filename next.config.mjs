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
    ];
  },
};

export default withMDX(config);
