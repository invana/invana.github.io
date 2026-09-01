/**
 * Query languages.
 *
 * These used to be directory entries of their own — a `Graph Query Language`
 * category sitting in the same filter rail as Databases and LLM Providers,
 * which read as a peer of things you can actually connect. It is not one: a
 * query language is not something you bring, it is something a database
 * speaks. So Cypher and Gremlin stopped being cards on 02-09-2026 (founder:
 * *"query language need not be kind, its just a tag on databases"*) and became
 * what they always were — a tag, resolved here to a name and the language's own
 * spec site.
 *
 * Keyed by the tag string already present in the integration JSON, so no entry
 * had to be re-tagged. A tag with no row here stays an ordinary tag.
 *
 * Client-safe on purpose: `lib/integrations.ts` is `server-only` and the
 * directory is a Client Component.
 */
export interface QueryLanguage {
  name: string;
  url: string;
}

export const queryLanguages: Record<string, QueryLanguage> = {
  cypher: { name: "Cypher", url: "https://opencypher.org" },
  opencypher: { name: "openCypher", url: "https://opencypher.org" },
  gremlin: {
    name: "Gremlin",
    url: "https://tinkerpop.apache.org/gremlin.html",
  },
  gql: { name: "GQL", url: "https://www.gqlstandards.org" },
  ngql: {
    name: "nGQL",
    url: "https://docs.nebula-graph.io/master/3.ngql-guide/1.nGQL-overview/1.overview/",
  },
  gsql: {
    name: "GSQL",
    url: "https://docs.tigergraph.com/gsql-ref/current/intro/",
  },
  sql: { name: "SQL", url: "https://en.wikipedia.org/wiki/SQL" },
};

/** The languages a set of tags names, in tag order, deduplicated by name. */
export function queryLanguagesFor(tags: string[]): QueryLanguage[] {
  const seen = new Set<string>();
  const out: QueryLanguage[] = [];
  for (const t of tags) {
    const lang = queryLanguages[t];
    if (lang && !seen.has(lang.name)) {
      seen.add(lang.name);
      out.push(lang);
    }
  }
  return out;
}
