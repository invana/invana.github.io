/** A query language a connector speaks, resolved from its tag to a name and spec site. */
export interface QueryLanguage {
  name: string;
  url: string;
}

export const queryLanguages: Record<string, QueryLanguage> = {
  cypher: { name: "Cypher", url: "https://opencypher.org" },
  gremlin: {
    name: "Gremlin",
    url: "https://tinkerpop.apache.org/gremlin.html",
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
