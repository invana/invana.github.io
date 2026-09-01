import Link from "next/link";
import { notFound } from "next/navigation";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Badge } from "@/components/dk";
import { PageRails } from "@/components/marketing/section";
import { getPost, getPosts, formatDate } from "@/lib/blog";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, blogPostingSchema, breadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slugs[0] }));
}

/**
 * A post is the most-shared page on the site and it was the least described:
 * title and description only, so every post inherited the homepage's og:title,
 * had no canonical, and told LinkedIn and Google nothing about when it was
 * written or by whom. `type: "article"` is what carries the date and the byline.
 */
export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.data.title,
    description: post.data.description ?? "",
    path: post.url,
    type: "article",
    publishedTime: new Date(post.data.date).toISOString(),
    authors: post.data.authors?.map((a) => a.name),
    tags: post.data.tags,
  });
}

export default async function BlogPost(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const MDX = post.data.body;
  return (
    <div className="relative">
      {/* BlogPosting is what makes a post eligible for an article result rather
          than a plain blue link; BreadcrumbList is what replaces the bare URL
          under the title in the SERP with Invana › Blog › this post. */}
      <JsonLd
        schema={[
          blogPostingSchema({
            title: post.data.title,
            description: post.data.description,
            path: post.url,
            date: post.data.date,
            authors: post.data.authors,
            tags: post.data.tags,
          }),
          breadcrumbSchema([
            { name: "Invana", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.data.title, path: post.url },
          ]),
        ]}
      />
      <PageRails />
      <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/blog"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← All posts
      </Link>
      <div className="mt-8 text-sm text-muted-foreground">
        {formatDate(post.data.date)}
        {post.data.authors?.[0] ? ` · ${post.data.authors[0].name}` : ""}
      </div>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        {post.data.title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.data.tags?.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>
        <div className="prose mt-8">
          <MDX components={defaultMdxComponents} />
        </div>
      </article>
    </div>
  );
}
