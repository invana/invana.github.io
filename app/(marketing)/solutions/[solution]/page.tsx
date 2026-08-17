import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import {
  listSolutions,
  getSolution,
  segmentsForSolution,
} from "@/lib/solutions";
import { getMarketingProduct } from "@/lib/marketing-products";

export function generateStaticParams() {
  return listSolutions().map((s) => ({ solution: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ solution: string }>;
}) {
  const { solution: slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return { title: solution.name, description: solution.problem };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ solution: string }>;
}) {
  const { solution: slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const products = solution.products
    .map((id) => getMarketingProduct(id))
    .filter((p) => p !== undefined);
  const segments = segmentsForSolution(solution.slug);
  const lands = [...segments.verticals, ...segments.horizontals];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-28">
          <p className="font-mono text-sm text-muted-foreground">
            <Link href="/solutions" className="hover:text-foreground">
              Solutions
            </Link>{" "}
            / {solution.uc}
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-5xl font-light leading-none tracking-tight sm:text-6xl">
            {solution.name}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-light text-muted-foreground">
            {solution.problem}.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {solution.patterns.map((p) => (
              <span key={p}>✦ {p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
            How it works
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {solution.description}
          </p>
          <p className="mt-8 text-sm text-muted-foreground/70">
            Interactive flow diagram coming soon.
          </p>
        </div>
      </section>

      {/* Products it stands on */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
            Built on
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="group">
                <Card className="relative h-full overflow-hidden p-2 transition-colors group-hover:border-primary/50">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                  <CardHeader>
                    <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                      <p.icon className="size-5" />
                    </div>
                    <CardTitle className="text-lg">{p.name}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {p.tagline}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Where it lands */}
      {lands.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 py-20">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Where it lands
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {lands.map((seg) => (
                <Link
                  key={seg.slug}
                  href={`/solutions#${seg.slug}`}
                  className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {seg.name}
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild className="rounded-full">
                <Link href="/contact">Talk to us</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/solutions">All solutions</Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
