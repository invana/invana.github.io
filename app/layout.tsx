import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import { hero } from "@/lib/platform";

/**
 * Site-wide defaults, taken from the ratified hero (products.md §1) so the tab
 * title, the search result and the social card all say what the homepage says.
 *
 * They used to say "agents you can audit, knowledge they can trust" — the
 * pre-inversion Gatehouse framing, withdrawn on 30-08-2026. It survived here
 * because nothing on the page renders these strings, so nobody saw the drift:
 * the browser tab, the Google snippet and every pasted link were still selling
 * the old story. Never re-word these by hand — they come from `hero`.
 *
 * Which `hero` string goes where is the table above `hero` in lib/platform.ts.
 * Title and description come from there; never write either one here.
 */
const TITLE = hero.titleTag;

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s — Invana",
  },
  description: hero.metaDescription,
  metadataBase: new URL("https://invana.io"),
  openGraph: {
    type: "website",
    siteName: "Invana",
    url: "https://invana.io",
    title: TITLE,
    description: hero.description,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: hero.description,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* RootProvider supplies theme (.dark class via next-themes) app-wide.
            It renders no visible chrome, so marketing routes stay free of
            Fumadocs' theme components. Search is disabled: it indexed the docs,
            and docs now live at docs.invana.io (31-08-2026). */}
        <RootProvider search={{ enabled: false }}>{children}</RootProvider>
      </body>
    </html>
  );
}
