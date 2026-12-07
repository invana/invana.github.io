/**
 * Everything a developer can open from this site, in menu order: the
 * Developers menu, the /developers hub, the footer and search all read this
 * list, so they cannot drift apart.
 *
 * Only live destinations are listed. The REST API reference is served by each
 * install at `/api/docs`; it joins here once a hosted copy exists, and so does
 * the Python SDK reference.
 */

export const DOCS_URL = "https://docs.invana.io";
export const GITHUB_URL = "https://github.com/invana";
export const CHANGELOG_URL = "https://github.com/invana/invana/blob/main/CHANGELOG.md";

export interface DeveloperResource {
  href: string;
  title: string;
  desc: string;
  external: boolean;
}

export const developerResources: DeveloperResource[] = [
  {
    href: "/developers/connectors",
    title: "Connectors",
    desc: "Graph databases, LLM providers, SQL, files, tools and any MCP server.",
    external: false,
  },
  {
    href: "/developers#quickstart",
    title: "Quickstart",
    desc: "Run Invana from source: the engine, Studio and a graph database.",
    external: false,
  },
  {
    href: DOCS_URL,
    title: "Documentation",
    desc: "Install, model, explore and ask: the documentation site.",
    external: true,
  },
  {
    href: "https://invana.github.io/canvas",
    title: "Canvas Storybook",
    desc: "The graph canvas library, its components and its API, live.",
    external: true,
  },
  {
    href: "https://invana.github.io/design-kit",
    title: "Design kit Storybook",
    desc: "The components and tokens every Invana screen is built from.",
    external: true,
  },
  {
    href: GITHUB_URL,
    title: "Open source projects",
    desc: "Every repo we build in the open: read the code, open an issue, send a patch.",
    external: true,
  },
  {
    href: CHANGELOG_URL,
    title: "Changelog",
    desc: "What changed in each release, kept beside the code.",
    external: true,
  },
];
