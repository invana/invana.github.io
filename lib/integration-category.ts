/**
 * Category slugs for the `?category=` filter param. Shared by the directory
 * (which writes them) and the detail breadcrumb (which links back with one), so
 * the two cannot drift. Kept out of `lib/integrations.ts` because that module is
 * `server-only` and the directory is a Client Component.
 */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolves a `?category=` value back to its real name, or null if unknown. */
export function categoryFromSlug(
  slug: string | null,
  categories: string[]
): string | null {
  if (!slug) return null;
  return categories.find((c) => categorySlug(c) === slug) ?? null;
}
