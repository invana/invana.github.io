/**
 * Central product registry — the single source of truth for products and their
 * version histories. Adding a product or cutting a version = editing this file
 * (plus adding the matching content under content/docs/<id>/<version>/).
 *
 * "latest" is a runtime alias resolved to `latest` below — never a folder.
 */
export type VersionStatus = "stable" | "beta" | "eol";

export interface ProductVersion {
  /** Version segment used in the URL and on disk, e.g. "0.2". */
  version: string;
  status?: VersionStatus;
  releasedAt?: string;
}

export interface Product {
  /** URL segment, e.g. "invana". */
  id: string;
  name: string;
  description?: string;
  /** Ordered newest → oldest. */
  versions: ProductVersion[];
  /** Which concrete version "/latest" resolves to. */
  latest: string;
}

export const products: Product[] = [
  {
    id: "invana",
    name: "Invana Core",
    description:
      "The ontology-driven data operating system — model, query, and simulate graphs.",
    latest: "0.2",
    versions: [
      { version: "0.2", status: "stable", releasedAt: "2026-05-01" },
      { version: "0.1", status: "eol", releasedAt: "2025-11-01" },
    ],
  },
  {
    id: "canvas",
    name: "Invana Canvas",
    description:
      "The visualization surface — explore and manipulate graphs in real time.",
    latest: "0.2",
    versions: [
      { version: "0.2", status: "beta", releasedAt: "2026-06-01" },
      { version: "0.1", status: "stable", releasedAt: "2026-01-01" },
    ],
  },
];

export function listProducts(): Product[] {
  return products;
}

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/** Resolve a possibly-aliased version ("latest") to a concrete version id. */
export function resolveVersion(productId: string, version: string): string | undefined {
  const product = getProduct(productId);
  if (!product) return undefined;
  if (version === "latest") return product.latest;
  return product.versions.some((v) => v.version === version) ? version : undefined;
}

export function isValidVersion(productId: string, version: string): boolean {
  return resolveVersion(productId, version) !== undefined;
}

export function getVersionMeta(
  productId: string,
  version: string
): ProductVersion | undefined {
  return getProduct(productId)?.versions.find((v) => v.version === version);
}
