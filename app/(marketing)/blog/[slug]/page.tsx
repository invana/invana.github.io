import Link from "next/link";
import { notFound } from "next/navigation";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Badge } from "@/components/dk";
import { PageRails } from "@/components/marketing/section";
import { getPost, getPosts, formatDate } from "@/lib/blog";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slugs[0] }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.data.title, description: post.data.description };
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
