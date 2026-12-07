import "server-only";
import fs from "node:fs";
import path from "node:path";
import * as simpleIcons from "simple-icons";
import { queryLanguagesFor, type QueryLanguage } from "./query-languages";
import { connectorCategoryOrder, type ConnectorStatus } from "./connector-meta";

/**
 * Connector content loader. Every connector is one file in
 * `content/connectors/*.json`, mirrored from the `invana` README's
 * *Connectors* table and each connector's `manifest.yaml`.
 */

export type { ConnectorStatus } from "./connector-meta";

/** Who built a connector we did not write. Its absence means Invana did. */
export interface ConnectorProvenance {
  maintainer: string;
  url?: string;
  reviewed?: boolean;
}

export interface Connector {
  slug: string;
  name: string;
  category: string;
  status: ConnectorStatus;
  tagline: string;
  description: string;
  /** A logo file under `public/connectors/`. */
  logo?: string;
  /** A simple-icons title, for a vendor with no logo file. */
  brandIcon?: string;
  website: string;
  /** The pip package; `null` means it is built into the engine. */
  package: string | null;
  protocol: string;
  tags: string[];
  highlights?: { title: string; body: string }[];
  featured?: boolean;
  provenance?: ConnectorProvenance;
  /** Resolved from `brandIcon`: an SVG path drawn in currentColor. */
  glyph?: string;
}

const DIR = path.join(process.cwd(), "content/connectors");

const iconsByTitle = new Map(
  Object.values(simpleIcons as Record<string, { title?: string; path?: string }>)
    .filter((i) => i?.title && i.path)
    .map((i) => [i.title!.toLowerCase(), i.path!])
);

function readAll(): Connector[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const c = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Connector;
      return { ...c, glyph: c.brandIcon ? iconsByTitle.get(c.brandIcon) : undefined };
    });
}

const rank = (c: Connector) => connectorCategoryOrder.indexOf(c.category);

/** Every connector, by category order, then featured first, then by name. */
export function getConnectors(): Connector[] {
  return readAll().sort(
    (a, b) =>
      rank(a) - rank(b) ||
      Number(!!b.featured) - Number(!!a.featured) ||
      a.name.localeCompare(b.name)
  );
}

export function getConnector(slug: string): Connector | undefined {
  return readAll().find((c) => c.slug === slug);
}

export function getCategories(): string[] {
  const present = new Set(readAll().map((c) => c.category));
  return connectorCategoryOrder.filter((c) => present.has(c));
}

export function getQueryLanguages(c: Connector): QueryLanguage[] {
  return queryLanguagesFor(c.tags);
}

export function getRelated(c: Connector, limit = 3): Connector[] {
  return getConnectors()
    .filter((x) => x.slug !== c.slug && x.category === c.category)
    .slice(0, limit);
}
