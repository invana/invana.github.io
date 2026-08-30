import type { Metadata } from "next";
import Link from "next/link";
import { marketingProducts } from "@/lib/marketing-products";

/** Old per-product pages (pre-inversion four) — redirect to /platform#products.
 * Slugs kept so existing links don't 404. Real six-product pages return at P1. */
export function generateStaticParams() {
  return marketingProducts.map((p) => ({ product: p.id }));
}

export const metadata: Metadata = {
  title: "Products",
  description: "The six Invana products — moved to the platform page.",
  robots: { index: false },
};

export default function ProductMoved() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/platform#products" />
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-lg text-muted-foreground">
          This page has moved.{" "}
          <Link href="/platform#products" className="font-medium text-primary">
            Continue to the six products →
          </Link>
        </p>
      </div>
    </>
  );
}
