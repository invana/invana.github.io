import { ImageResponse } from "next/og";

/** The 180×180 home-screen icon. Same placeholder mark as `icon.tsx` — see the
 *  @design note there; iOS crops to a rounded square itself, so this is drawn
 *  square and full-bleed. */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 124,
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
