import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import { hero } from "@/lib/platform";
import { JsonLd } from "@/components/site/json-ld";
import { SITE, organizationSchema, websiteSchema } from "@/lib/seo";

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
 *
 * **What this layer must NOT set (02-09-2026):** `alternates.canonical`.
 * Metadata inherits down the segment tree, so a canonical here becomes every
 * page's canonical until it overrides it — which is the one SEO mistake that
 * de-indexes a whole site rather than degrading it. Canonicals are set per page,
 * by `pageMetadata()` in lib/seo.ts, and nowhere else.
 *
 * `keywords` is also deliberately absent: Google has ignored the meta keywords
 * tag since 2009, and the only thing it reliably does is publish your target
 * terms to competitors.
 */
const TITLE = hero.titleTag;

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s — Invana",
  },
  description: hero.metaDescription,
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: TITLE,
    description: hero.description,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: hero.description,
  },
  /**
   * Explicit crawler directives. The defaults are not the same thing as these:
   * without `max-snippet: -1` Google clips the description to its own guess,
   * and without `max-image-preview: large` a shared or surfaced result gets a
   * thumbnail instead of the card — which matters most on Discover and on the
   * mobile SERP, where the image is most of the click.
   */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  /* Rendered only once a token exists — see SITE.verification in lib/seo.ts. */
  ...(SITE.verification.google || SITE.verification.bing
    ? {
        verification: {
          ...(SITE.verification.google ? { google: SITE.verification.google } : {}),
          ...(SITE.verification.bing ? { other: { "msvalidate.01": SITE.verification.bing } } : {}),
        },
      }
    : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* The two site-level entities, declared once for the whole site rather
            than repeated per page: who publishes this, and what this site is.
            Every other schema on the site references them by @id instead of
            restating them, so there is one Organization node in the graph. */}
        <JsonLd schema={[organizationSchema(), websiteSchema()]} />

        {/* RootProvider supplies theme (.dark class via next-themes) app-wide.
            It renders no visible chrome, so marketing routes stay free of
            Fumadocs' theme components. Search is disabled: it indexed the docs,
            and docs now live at docs.invana.io (31-08-2026). */}
        <RootProvider search={{ enabled: false }}>{children}</RootProvider>
      </body>
    </html>
  );
}
