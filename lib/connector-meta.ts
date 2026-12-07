/**
 * Connector vocabulary that the browser needs too: support statuses, the
 * category order and the category URL slugs.
 *
 * Kept apart from `lib/connectors.ts`, which is `server-only` because it reads
 * `content/connectors/*.json` from disk, while the directory is a Client
 * Component.
 *
 * The categories are the README's (*Connectors* table), so the site and the
 * product name the same groups.
 */

export type ConnectorStatus = "supported" | "compatible";

export const connectorStatusOrder: ConnectorStatus[] = ["supported", "compatible"];

export const connectorStatusLabels: Record<ConnectorStatus, string> = {
  supported: "Supported",
  compatible: "Compatible",
};

export const connectorStatusMeanings: Record<ConnectorStatus, string> = {
  supported: "Ships with Invana, and is tested by us.",
  compatible:
    "Works through a connector that ships with Invana, over a standard protocol. We have not tested it ourselves — tell us if you do.",
};

export const connectorCategoryOrder = [
  "Graph databases",
  "LLM providers",
  "SQL databases",
  "Files",
  "Tools",
  "MCP servers",
];

export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoryFromSlug(
  slug: string | null,
  categories: string[]
): string | null {
  if (!slug) return null;
  return categories.find((c) => categorySlug(c) === slug) ?? null;
}
