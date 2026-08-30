import type { Metadata } from "next";
import Link from "next/link";

/**
 * /products has moved: the six products (08-2026.2) live on /platform#products.
 * Kept as a self-contained redirect page (meta refresh + visible link) so it
 * works on any hosting, static export included. Real per-product pages return
 * at P1 with platform.md §2 substance and screenshots.
 */
export const metadata: Metadata = {
  title: "Products",
  description: "The six Invana products — moved to the platform page.",
  robots: { index: false },
};

export default function ProductsMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/platform#products" />
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-lg text-muted-foreground">
          The products now live on the platform page.{" "}
          <Link href="/platform#products" className="font-medium text-primary">
            Continue to the six products →
          </Link>
        </p>
      </div>
    </>
  );
}
