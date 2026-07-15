import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { getScopedTree } from "@/lib/source";
import { getProduct, resolveVersion } from "@/lib/products";
import { ProductVersionControls } from "@/components/docs/product-version-controls";

export default async function DocsVersionLayout(props: {
  params: Promise<{ product: string; version: string }>;
  children: ReactNode;
}) {
  const { product, version } = await props.params;
  const real = resolveVersion(product, version);
  if (!getProduct(product) || !real) notFound();

  // Sidebar + tree scoped to the active product + version.
  const tree = getScopedTree(product, real);

  return (
    <DocsLayout
      {...baseOptions()}
      tree={tree}
      sidebar={{
        banner: (
          <ProductVersionControls
            productId={product}
            version={version === "latest" ? real : version}
          />
        ),
      }}
    >
      {props.children}
    </DocsLayout>
  );
}
