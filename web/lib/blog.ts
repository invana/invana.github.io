import { loader } from "fumadocs-core/source";
import { blog } from "@/.source/server";

/** Blog content pipeline. Posts live at content/blog/*.mdx. */
export const blogSource = loader({
  baseUrl: "/blog",
  source: blog.toFumadocsSource(),
});

export function getPosts() {
  return blogSource
    .getPages()
    .slice()
    .sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
    );
}

export function getPost(slug: string) {
  return blogSource.getPage([slug]);
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  for (const post of blogSource.getPages())
    for (const tag of post.data.tags ?? []) set.add(tag);
  return [...set].sort();
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
