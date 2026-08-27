import { ImageResponse } from "next/og";

/**
 * Social card. Rendered at build time, so a link to invana.io stops previewing
 * as a blank rectangle on HN, LinkedIn and Slack.
 *
 * Colours are the design-kit values (background 210 4% 10%, primary 142 70% 60%)
 * written literally because satori resolves no CSS variables — keep them in sync
 * with app/globals.css if the dark palette moves.
 */
export const alt = "Invana — agents you can audit, knowledge they can trust";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          <div style={{ fontSize: 20, color: "#8b9490" }}>
            open source · self-hosted · MCP-native
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#f2f4f3",
            }}
          >
            Agents you can audit.
          </div>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#66e29a",
              marginTop: -24,
            }}
          >
            Knowledge they can trust.
          </div>
          <div style={{ fontSize: 28, color: "#8b9490", maxWidth: 900 }}>
            The layer between your data and everyone&apos;s agents — bring your
            own graph database, keep every decision on your infrastructure.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["Knowledge graph", "Context", "Agents", "Decisions"].map((l, i) => (
            <div
              key={l}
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
              <span style={{ color: "#66e29a" }}>L{i + 1}</span>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
