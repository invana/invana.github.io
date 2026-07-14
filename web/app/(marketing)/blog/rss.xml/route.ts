import { getPosts } from "@/lib/blog";

const BASE = "https://invana.io";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function GET() {
  const items = getPosts()
    .map(
      (p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${BASE}${p.url}</link>
      <guid>${BASE}${p.url}</guid>
      <pubDate>${new Date(p.data.date).toUTCString()}</pubDate>
      <description>${esc(p.data.description ?? "")}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Invana Blog</title>
    <link>${BASE}/blog</link>
    <description>Product updates and engineering notes from Invana.</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
