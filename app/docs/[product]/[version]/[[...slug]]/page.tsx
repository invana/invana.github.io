import { notFound, redirect } from "next/navigation";
import {
  DocsPage,
  DocsBody,
  DocsTitle,
  DocsDescription,
} from "fumadocs-ui/page";
import { getMDXComponents } from "@/components/mdx";
import { source } from "@/lib/source";
import { getProduct, resolveVersion } from "@/lib/products";

export default async function DocPage(props: {
  params: Promise<{ product: string; version: string; slug?: string[] }>;
}) {
  const { product, version, slug = [] } = await props.params;
  const real = resolveVersion(product, version);
  if (!getProduct(product) || !real) notFound();

  // "latest" is a runtime alias — redirect to the concrete version.
  if (version === "latest") {
    const rest = slug.length ? `/${slug.join("/")}` : "";
    redirect(`/docs/${product}/${real}${rest}`);
  }

  const page = source.getPage([product, version, ...slug]);
  if (!page) notFound();

  const MDX = page.data.body;
  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams().flatMap(({ slug = [] }) => {
    if (slug.length < 2) return [];
    const [product, version, ...rest] = slug;
    return [{ product, version, slug: rest }];
  });
}

export async function generateMetadata(props: {
  params: Promise<{ product: string; version: string; slug?: string[] }>;
}) {
  const { product, version, slug = [] } = await props.params;
  if (version === "latest") return {};
  const page = source.getPage([product, version, ...slug]);
  if (!page) return {};
  return { title: page.data.title, description: page.data.description };
}
