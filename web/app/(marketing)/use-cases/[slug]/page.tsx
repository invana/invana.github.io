import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Button } from "@/components/dk";
import { UseCaseVisualization } from "@/components/use-cases/visualization";
import { getUseCase, getUseCases } from "@/lib/use-cases";

export function generateStaticParams() {
  return getUseCases().map((u) => ({ slug: u.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const u = getUseCase(slug);
  return u ? { title: u.title, description: u.summary } : {};
}

export default async function UseCaseDetail(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const u = getUseCase(slug);
  if (!u) notFound();

  const paragraphs = u.explanation.split("\n\n");

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <Link
        href="/use-cases"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← All use cases
      </Link>

      <div className="mt-8">
        <Badge variant="secondary">{u.hero.eyebrow}</Badge>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {u.title}
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">{u.summary}</p>
      </div>

      <div className="mt-10">
        <UseCaseVisualization viz={u.visualization} />
      </div>

      <div className="prose mt-10">
        {paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {u.relatedDocs.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-3 text-lg font-semibold">Learn more</h2>
          <div className="flex flex-wrap gap-3">
            {u.relatedDocs.map((d) => (
              <Button key={d.href} variant="outline" asChild>
                <Link href={d.href}>{d.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
