import { ImageResponse } from "next/og";
import { hero } from "@/lib/platform";

/**
 * Social card. Rendered at build time, so a link to invana.io stops previewing
 * as a blank rectangle on HN, LinkedIn and Slack.
 *
 * Every string here comes from the ratified hero (products.md §1). The card
 * previously carried the withdrawn "Agents you can audit / Knowledge they can
 * trust" headline, the term "MCP-native" (used nowhere else on the site) and
 * four chips reading L1–L4 — the internal tier codes that were pulled from
 * every public surface on 31-08-2026. It was, in effect, the most-shared asset
 * the company had and it was selling the previous positioning. Do not re-word
 * copy here; change `hero` and this follows.
 *
 * Colours are the design-kit values (background 210 4% 10%, primary 142 70% 60%)
 * written literally because satori resolves no CSS variables — keep them in sync
 * with app/globals.css if the dark palette moves.
 */
export const alt = `Invana — ${hero.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The tagline, hand-broken onto three lines with the accent on the first.
   Satori gives no control over where a wrap lands and a break inside
   "ontology-governed" would be the worst of them, so the breaks are explicit —
   re-set these by hand if `hero.tagline` changes. */
const HEAD_LINES = [
  "The ontology-governed",
  "operating system for",
  "humans and AI agents.",
];

export default function OpengraphImage() {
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
          {/* Not the kickers — they are the chips along the bottom, and having
              them twice on one card is the same duplication being cleaned up
              everywhere else. The domain is what a shared card usefully adds. */}
          <div style={{ fontSize: 20, color: "#8b9490" }}>invana.io</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {HEAD_LINES.map((line, i) => (
              <div
                key={line}
                style={{
                  fontSize: 64,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.02em",
                  color: i === 0 ? "#66e29a" : "#f2f4f3",
                }}
              >
                {line}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 28, color: "#8b9490", maxWidth: 940 }}>
            {hero.description}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {hero.kickers.map((k) => (
            <div
              key={k}
              style={{
                display: "flex",
                gap: 10,
                fontSize: 20,
                color: "#8b9490",
                border: "1px solid #333a37",
                borderRadius: 4,
                padding: "10px 16px",
              }}
            >
              <span style={{ color: "#66e29a" }}>·</span>
              <span>{k}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
