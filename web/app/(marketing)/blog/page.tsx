import Link from "next/link";
import { Badge } from "@/components/dk";
import { getPosts, getAllTags, formatDate } from "@/lib/blog";

export const metadata = { title: "Blog" };

export default async function BlogIndex(props: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await props.searchParams;
  const tags = getAllTags();
  const posts = getPosts().filter((p) =>
    tag ? p.data.tags?.includes(tag) : true
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
      <p className="mt-4 text-muted-foreground">
        Product updates and engineering notes.
      </p>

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

      <ul className="mt-12 flex flex-col divide-y divide-border">
        {posts.map((post) => (
          <li key={post.url} className="py-8">
            <Link href={post.url} className="group block">
              <div className="text-sm text-muted-foreground">
                {formatDate(post.data.date)}
              </div>
              <h2 className="mt-2 text-2xl font-semibold group-hover:text-primary">
                {post.data.title}
              </h2>
              {post.data.description && (
                <p className="mt-2 text-muted-foreground">
                  {post.data.description}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {post.data.tags?.map((t) => (
                  <Badge key={t} variant="secondary" className="text-[11px]">
                    {t}
                  </Badge>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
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
        "rounded-full border px-3 py-1 text-sm transition-colors " +
        (active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground")
      }
    >
      {children}
    </Link>
  );
}
