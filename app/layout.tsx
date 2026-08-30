import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import ScopedSearchDialog from "@/components/docs/search-dialog";

// Site-wide defaults. Copy is the decided positioning (D9) — the previous
// default was the pre-D9 five-layer pitch and led with "simulate", which is a
// v2 ambition, not a claim we make. See lib/platform.ts.
export const metadata: Metadata = {
  title: {
    default: "Invana — agents you can audit, knowledge they can trust",
    template: "%s — Invana",
  },
  description:
    "Invana is the open-source platform for knowledge graphs — model your domain, see it, and ask it questions in plain English. Self-hosted, Apache 2.0, for your people and your AI agents.",
  metadataBase: new URL("https://invana.io"),
  openGraph: {
    type: "website",
    siteName: "Invana",
    url: "https://invana.io",
    title: "Invana — agents you can audit, knowledge they can trust",
    description:
      "The open-source, self-hosted layer between your data and everyone's agents. Bring your own graph database; every answer carries its evidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invana — agents you can audit, knowledge they can trust",
    description:
      "The open-source, self-hosted layer between your data and everyone's agents.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* RootProvider supplies theme (.dark class via next-themes) and search
            context app-wide. It renders no visible chrome, so marketing routes
            stay free of Fumadocs' theme components. */}
        <RootProvider search={{ SearchDialog: ScopedSearchDialog }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
