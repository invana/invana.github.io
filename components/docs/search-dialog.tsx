"use client";

import { usePathname } from "next/navigation";
import DefaultSearchDialog from "fumadocs-ui/components/dialog/search-default";
import type { SharedProps } from "fumadocs-ui/contexts/search";

/**
 * Search scoped to the active product+version. Derives the tag from the URL
 * (/docs/<product>/<version>/...) and filters Orama results to that tag, so
 * search on the 0.2 docs never returns 0.1 (or Canvas) pages.
 */
export default function ScopedSearchDialog(props: SharedProps) {
  const pathname = usePathname();
  const match = pathname.match(/^\/docs\/([^/]+)\/([^/]+)/);
  const tag = match ? `${match[1]}/${match[2]}` : undefined;

  return <DefaultSearchDialog {...props} defaultTag={tag} api="/api/search" />;
}
