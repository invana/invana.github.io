import { loader } from "fumadocs-core/source";
import type * as PageTree from "fumadocs-core/page-tree";
import { docs } from "@/.source/server";

/**
 * One docs source for all products/versions. Content is stored at
 * content/docs/<product>/<version>/... so page URLs are /docs/<product>/<version>/...
 * Scoping the sidebar + search to the active product+version is done below.
 */
export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

/** The full page tree contains every product+version; scope it to one subtree. */
export function getScopedTree(
  product: string,
  version: string
): PageTree.Root {
  const prefix = `/docs/${product}/${version}`;

  // The version folder is the one holding pages under /docs/<product>/<version>.
  // (Fumadocs keeps the index page as a normal child with url === prefix rather
  // than hoisting it to folder.index, so we match on child page urls.)
  const isVersionFolder = (folder: PageTree.Folder): boolean =>
    folder.children.some(
      (c) =>
        c.type === "page" &&
        (c.url === prefix || c.url.startsWith(`${prefix}/`))
    );

  const find = (nodes: PageTree.Node[]): PageTree.Folder | undefined => {
    for (const node of nodes) {
      if (node.type !== "folder") continue;
      if (isVersionFolder(node)) return node;
      const nested = find(node.children);
      if (nested) return nested;
    }
    return undefined;
  };

  const folder = find(source.pageTree.children);
  return {
    name: folder?.name ?? product,
    children: folder?.children ?? [],
  };
}

/** Tag used to scope Orama search to a product+version. */
export function searchTag(product: string, version: string): string {
  return `${product}/${version}`;
}
