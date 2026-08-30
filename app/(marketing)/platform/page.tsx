import type { Metadata } from "next";
import Link from "next/link";

/**
 * /platform has moved to /products (31-08-2026, founder directive).
 * "Platform" is retired as a navigation label, a page name and a document
 * title — it survives only as an ordinary noun inside a sentence. The two
 * header menus are /products and /solutions.
 *
 * Kept as a self-contained redirect (meta refresh + visible link) so it works
 * on any hosting, static export included.
 */
export const metadata: Metadata = {
  title: "Products",
  description: "The Invana products — this page moved to /products.",
  robots: { index: false },
};

export default function PlatformMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/products" />
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-lg text-muted-foreground">
          This page is now{" "}
          <Link href="/products" className="font-medium text-primary">
            Products →
          </Link>
        </p>
      </div>
    </>
  );
}
