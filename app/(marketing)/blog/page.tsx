import Link from "next/link";
import { Badge } from "@/components/dk";
import { PageHead, PageRails } from "@/components/marketing/section";
import { getPosts, getAllTags, formatDate } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Product updates and engineering notes from the people building Invana — modelling, grounding and governing knowledge graphs in the open.",
  path: "/blog",
});

export default async function BlogIndex(props: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await props.searchParams;
  const tags = getAllTags();
  const posts = getPosts().filter((p) =>
    tag ? p.data.tags?.includes(tag) : true
  );

  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Blog"
        title="Product updates and engineering notes"
        lead="Written as things ship. The release history itself lives next to the code, in the repo's CHANGELOG."
      >
        {/* Tag filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          <TagChip active={!tag} href="/blog">
            All
          </TagChip>
          {tags.map((t) => (
            <TagChip key={t} active={tag === t} href={`/blog?tag=${t}`}>
              {t}
            </TagChip>
          ))}
        </div>
      </PageHead>

      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ul className="flex max-w-3xl flex-col divide-y divide-border">
            {posts.map((post) => (
              <li key={post.url} className="py-8 first:pt-0">
                <Link href={post.url} className="group block">
                  <div className="text-sm text-muted-foreground">
                    {formatDate(post.data.date)}
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold group-hover:text-primary">
                    {post.data.title}
                  </h2>
                  {post.data.description && (
                    <p className="mt-2 max-w-2xl text-foreground">
                      {post.data.description}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {/* text-xs, not the old text-[11px]: the marketing scale's
                        smallest step is 0.78rem and nothing should go under it. */}
                    {post.data.tags?.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function TagChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        "rounded-control border px-3 py-1 text-sm transition-colors " +
        (active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground")
      }
    >
      {children}
    </Link>
  );
}
