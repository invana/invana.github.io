import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as simpleIcons from "simple-icons";
import {
  integrationStatusRank,
  type IntegrationStatus,
} from "./integration-status";

const QUERY_LANGUAGE_CATEGORY = "Graph Query Language";

export type {
  IntegrationStatus,
} from "./integration-status";
export {
  integrationStatusOrder,
  integrationStatusLabels,
  integrationStatusMeanings,
  integrationStatusShort,
  integrationStatusRank,
} from "./integration-status";

/**
 * Integrations directory. The JSON files under content/integrations/ are an
 * implementation detail of THIS module — components only call getIntegrations()
 * / getIntegration(). Swapping to a real API later means changing only here.
 *
 * Real brand logos are resolved from simple-icons at build time and attached as
 * a plain `{ path, hex }` (SVG path string), so the client never imports the
 * icon library. Providers without a brand icon fall back to an initial tile.
 */
export interface IntegrationLink {
  label: string;
  url: string;
}
export interface IntegrationBrand {
  path: string;
  hex: string;
}
export interface Integration {
  slug: string;
  name: string;
  category: string;
  status: IntegrationStatus;
  tagline: string;
  description: string;
  logo: string;
  website: string;
  docsUrl?: string;
  tags: string[];
  links: IntegrationLink[];
  setup?: { language: string; code: string };
  /**
   * What this connector actually does, in the integration's own terms. Written
   * per-integration and deliberately absent where we have not run it — the
   * section simply does not render, which is the honest outcome.
   */
  highlights?: { title: string; body: string }[];
  featured?: boolean;
  /** Resolved brand logo (SVG path + hex), if available. */
  brand?: IntegrationBrand;
}

const DIR = path.join(process.cwd(), "content/integrations");

// Index simple-icons by lowercased title once.
const iconsByTitle = new Map(
  Object.values(simpleIcons as Record<string, { title?: string; path?: string; hex?: string }>)
    .filter((i) => i && i.title && i.path)
    .map((i) => [i.title!.toLowerCase(), i])
);

// Map our integration slug → simple-icons title (only where a real icon exists).
const BRAND_TITLE: Record<string, string> = {
  neo4j: "neo4j",
  postgresql: "postgresql",
  "datastax-graph": "datastax",
  spanner: "google cloud spanner",
  anthropic: "anthropic",
  ollama: "ollama",
  "lm-studio": "lm studio",
  "google-gemini": "google gemini",
  mistral: "mistral ai",
};

function brandFor(slug: string): IntegrationBrand | undefined {
  const title = BRAND_TITLE[slug];
  const icon = title ? iconsByTitle.get(title) : undefined;
  return icon?.path && icon.hex ? { path: icon.path, hex: icon.hex } : undefined;
}

function readAll(): Integration[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const data = JSON.parse(
        fs.readFileSync(path.join(DIR, f), "utf8")
      ) as Integration;
      return { ...data, brand: brandFor(data.slug) };
    });
}

export function getIntegrations(): Integration[] {
  return readAll().sort((a, b) => a.name.localeCompare(b.name));
}

export function getIntegration(slug: string): Integration | undefined {
  return readAll().find((i) => i.slug === slug);
}

export function getCategories(): string[] {
  return [...new Set(readAll().map((i) => i.category))].sort();
}

/**
 * Query languages an integration speaks, resolved to real directory entries —
 * a tag only becomes a link when a `Graph Query Language` integration of that
 * slug exists, so this can never invent a page.
 */
export function getQueryLanguages(i: Integration): Integration[] {
  const langs = readAll().filter((x) => x.category === QUERY_LANGUAGE_CATEGORY);
  return langs.filter((l) => i.tags.includes(l.slug));
}

/**
 * Siblings in the same category, best-supported first. Never the page itself.
 *
 * This used to sort by *proximity* to the current item's status, which meant a
 * reader on the one connector that works got offered three that do not, with
 * nothing better ranked above them. Absolute rank instead: whatever is most
 * usable in the category surfaces first, whichever page you arrived from.
 */
export function getRelated(i: Integration, limit = 3): Integration[] {
  return readAll()
    .filter((x) => x.slug !== i.slug && x.category === i.category)
    .sort(
      (a, b) =>
        integrationStatusRank[a.status] - integrationStatusRank[b.status] ||
        a.name.localeCompare(b.name)
    )
    .slice(0, limit);
}
