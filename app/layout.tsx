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
    "The open-source, self-hosted layer between your data and everyone's agents. Turn the graph databases you already run into governed knowledge domains agents can reason over — and agent behaviour into decisions you can audit, gate, and reverse.",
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
