import {
  defineDocs,
  defineConfig,
  frontmatterSchema,
} from "fumadocs-mdx/config";
import { z } from "zod";

// Documentation is NOT part of this site (founder directive, 31-08-2026): it
// lives at docs.invana.io. invana.github.io is the marketing site, and the blog
// is the only MDX collection left here.

// Blog — MDX with extended frontmatter. Rendered with plain Next + design-kit
// (no Fumadocs chrome); see lib/blog.ts and app/(marketing)/blog.
export const blog = defineDocs({
  dir: "content/blog",
  docs: {
    schema: frontmatterSchema.extend({
      date: z.string().date().or(z.date()),
      authors: z
        .array(z.object({ name: z.string(), title: z.string().optional() }))
        .default([]),
      tags: z.array(z.string()).default([]),
    }),
  },
});

export default defineConfig();
