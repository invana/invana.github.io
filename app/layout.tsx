import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { RootProvider } from "fumadocs-ui/provider/next";
import ScopedSearchDialog from "@/components/docs/search-dialog";

export const metadata: Metadata = {
  title: {
    default: "Invana — Ontology-driven data operating system",
    template: "%s — Invana",
  },
  description:
    "Model, simulate, and understand complex systems — without black boxes.",
  metadataBase: new URL("https://invana.io"),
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
