import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as simpleIcons from "simple-icons";
import {
  integrationStatusRank,
  type IntegrationStatus,
} from "./integration-status";
import {
  integrationKindOrder,
  type IntegrationKind,
} from "./integration-kind";
import { queryLanguagesFor, type QueryLanguage } from "./query-languages";

/**
 * A category with no explicit `kind` in its JSON resolves through here, so the
 * twenty-one entries written before kinds existed did not all need editing.
 * An unlisted category falls back to `connector`.
 */
const KIND_BY_CATEGORY: Record<string, IntegrationKind> = {
  "LLM Providers": "model-provider",
  "Datasets & standards": "dataset",
};

export type {
  IntegrationStatus,
} from "./integration-status";
export type { IntegrationKind } from "./integration-kind";
export {
  integrationStatusOrder,
  integrationStatusLabels,
  integrationStatusMeanings,
  integrationStatusShort,
  integrationStatusRank,
  statusMeaning,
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
/**
 * Who authors the thing we ship or adapt — NOT who owns the product we connect
 * to. Neo4j is Neo4j’s; the Neo4j connector is ours, so that entry carries no
 * provenance. An entry carries one only when the code or the asset itself comes
 * from somebody else, and then the page says so, names them, and links them.
 *
 * Absence means Invana wrote it. Presence is the disclosure, not a disclaimer:
 * it informs the reader and credits the author. It does not move liability
 * anywhere — what we ship inside an install is still ours to review, sandbox
 * and pin (founder, 02-09-2026: *"so that we dont want to take the credit, or
 * liabilty and well informing the user"*).
 */
export interface IntegrationProvenance {
  /** The organisation or project that maintains it. */
  maintainer: string;
  url?: string;
  /** True only where we have actually read the source we ship. */
  reviewed?: boolean;
}
export interface Integration {
  slug: string;
  name: string;
  /** Entity type. Defaults from `category` when the JSON omits it. */
  kind: IntegrationKind;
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
  /** Set only when somebody other than us builds it. See the interface above. */
  provenance?: IntegrationProvenance;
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
      return {
        ...data,
        kind: data.kind ?? KIND_BY_CATEGORY[data.category] ?? "connector",
        brand: brandFor(data.slug),
      };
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
 * Kinds actually present in the directory, in display order — so the rail can
 * never offer a filter that matches nothing.
 */
export function getKinds(): IntegrationKind[] {
  const present = new Set(readAll().map((i) => i.kind));
  return integrationKindOrder.filter((k) => present.has(k));
}

/**
 * Query languages an entry speaks, resolved from its tags against the static
 * table in `lib/query-languages.ts`. These used to resolve to directory entries
 * of their own and link to internal pages; a language is a property of a
 * database, not a thing you connect, so the link now goes to the language’s
 * own spec site.
 */
export function getQueryLanguages(i: Integration): QueryLanguage[] {
  return queryLanguagesFor(i.tags);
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
