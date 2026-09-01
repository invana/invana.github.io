import { ImageResponse } from "next/og";
import { getPost, getPosts, formatDate } from "@/lib/blog";

/**
 * A card per post, rather than the site card on all of them.
 *
 * A post is the one page type that gets shared as itself — the homepage card
 * under a post's link tells a reader nothing about what they are about to open,
 * and it is the same image they have already scrolled past three times. Same
 * furniture as the root card (`app/opengraph-image.tsx`) so a feed of Invana
 * links reads as one publisher: brand row, headline, meta row.
 *
 * Colours are literals — Satori resolves no CSS custom properties.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slugs[0] }));
}

export default async function BlogOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.data.title ?? "Invana";
  const author = post?.data.authors?.[0]?.name;
  const date = post ? formatDate(post.data.date) : "";

  /* The headline is the only variable-length thing on the card, and Satori has
     no ellipsis: it overflows the box instead of clipping. Long titles step
     down a size rather than colliding with the meta row. */
  const fontSize = title.length > 64 ? 52 : title.length > 40 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#191b1c",
          color: "#d9d9d9",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#66e29a" }}>
            Invana
          </div>
          <div style={{ fontSize: 20, color: "#8b9490" }}>Blog</div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            color: "#f2f4f3",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        {/* One interpolation per node: Satori requires an explicit `display` on
            any element with more than one child, and `· {author}` is two (a
            string and an expression). Joining them keeps each node single. */}
        <div style={{ display: "flex", gap: 12, fontSize: 22, color: "#8b9490" }}>
          <div>{date}</div>
          {author ? <div>{`· ${author}`}</div> : null}
        </div>
      </div>
    ),
    { ...size },
  );
}
