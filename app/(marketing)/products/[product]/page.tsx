import Link from "next/link";
import { notFound } from "next/navigation";
import { Github } from "lucide-react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import {
  listMarketingProducts,
  getMarketingProduct,
} from "@/lib/marketing-products";

export function generateStaticParams() {
  return listMarketingProducts().map((p) => ({ product: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: id } = await params;
  const product = getMarketingProduct(id);
  if (!product) return {};
  return { title: product.name, description: product.tagline };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: id } = await params;
  const product = getMarketingProduct(id);
  if (!product) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-28">
          <div className="flex justify-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <product.icon className="size-6" />
            </span>
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-light leading-none tracking-tight sm:text-6xl">
            {product.name}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-light text-muted-foreground">
            {product.tagline}
          </p>
          {/* meta row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex h-10 items-center gap-2.5 rounded-full border border-border bg-background px-4 text-sm text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              {product.status}
            </span>
            {product.repo && (
              <a
                href={product.repo}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
              >
                <Github className="size-4" />
                View on GitHub
              </a>
            )}
          </div>
          {product.docs && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link href={product.docs}>Read the docs</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Capabilities */}
      {product.capabilities.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center text-3xl font-medium tracking-tight sm:text-4xl">
              What it does
            </h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {product.capabilities.map((cap) => (
                <Card
                  key={cap.title}
                  className="relative overflow-hidden p-2 transition-colors hover:border-primary/50"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                  <CardHeader>
                    <CardTitle className="text-lg">{cap.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {cap.body}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Coming soon */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-lg text-muted-foreground">
            More about {product.name} — detailed documentation and a product
            tour — coming soon.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/products">All products</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
