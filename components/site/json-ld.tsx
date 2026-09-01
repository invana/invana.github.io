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
 */

export function JsonLd({ schema }: { schema: object | object[] }) {
  const payload = JSON.stringify(schema).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
