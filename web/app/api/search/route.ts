import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Orama search over all docs, with each page tagged `<product>/<version>` so the
// client can scope results to the version being viewed.
export const { GET } = createFromSource(source, {
  buildIndex(page) {
    const [product, version] = page.slugs;
    return {
      id: page.url,
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      structuredData: page.data.structuredData,
      tag: product && version ? `${product}/${version}` : undefined,
    };
  },
});
