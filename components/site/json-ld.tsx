/**
 * The one piece of SEO markup that really is a component.
 *
 * Meta and link tags belong to Next's `metadata` export (see `lib/seo.ts` for
 * why). JSON-LD does not: it is a `<script>` in the body, React renders it, and
 * Google reads it from the served HTML. Every page here is a server component,
 * so it is in the first byte — no hydration required.
 *
 * `<` is escaped inside the payload. The strings come from our own content
 * modules today, but a `</script>` appearing in any of them would otherwise
 * close the tag early and turn the rest of the JSON into markup.
 *
 * **Why several nodes become one `@graph` and not a bare array (02-09-2026).**
 * Two callers hand this component more than one schema — the root layout
 * (Organization + WebSite) and a blog post (BlogPosting + BreadcrumbList) — and
 * the obvious serialisation, a top-level JSON array, is the one JSON-LD shape
 * that has no `@context` of its own. Google tolerates it; a good deal of other
 * structured-data code does not, and reaches straight for `doc["@context"]` —
 * which on an array is `undefined`, and the read after it throws. That is
 * exactly the `undefined is not an object (evaluating 'r["@context"]
 * .toLowerCase')` a reader-side script threw on this page. The `@graph` form is
 * the canonical multi-entity document, it is what the `@id` cross-references in
 * `lib/seo.ts` were already written for, and it hands every consumer the
 * context it looks for first. So: one node ships as itself, several ship inside
 * one context.
 */

/** The single context every schema in `lib/seo.ts` declares. */
const SCHEMA_CONTEXT = "https://schema.org";

/** `@context` is hoisted to the document, so it must not repeat on each node. */
function withoutContext(node: object): Record<string, unknown> {
  const rest = { ...(node as Record<string, unknown>) };
  delete rest["@context"];
  return rest;
}

export function JsonLd({ schema }: { schema: object | object[] }) {
  const nodes = Array.isArray(schema) ? schema : [schema];
  if (nodes.length === 0) return null;
  const doc =
    nodes.length === 1
      ? nodes[0]
      : { "@context": SCHEMA_CONTEXT, "@graph": nodes.map(withoutContext) };
  const payload = JSON.stringify(doc).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
