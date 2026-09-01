import { ImageResponse } from "next/og";

/**
 * The site had **no favicon at all** before 02-09-2026 — `public/` is empty and
 * there was no `icon`/`favicon` file anywhere. That is an SEO gap, not only a
 * cosmetic one: Google renders a favicon beside every mobile search result, and
 * a missing one draws the browser's generic globe next to our listing and in
 * every bookmark and open tab.
 *
 * ⚑ @design — this is a **placeholder, not an identity**: the wordmark's initial
 * in the brand green on the site's ground, no invented symbol. Replace it with a
 * real mark (and add `logo` to `organizationSchema()` in lib/seo.ts, which is
 * omitted for exactly this reason) when one exists.
 *
 * Colours are literals because Satori resolves no CSS custom properties — they
 * match the OG card, which is under the same constraint.
 */

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#191b1c",
          color: "#66e29a",
          fontSize: 46,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        I
      </div>
    ),
    { ...size },
  );
}
