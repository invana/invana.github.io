import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Button } from "@/components/dk";
import { IntegrationStatusChip } from "@/components/integrations/status";
import { BrandMark } from "@/components/integrations/browser";
import {
  getIntegration,
  getIntegrations,
  integrationStatusLabels,
  integrationStatusMeanings,
} from "@/lib/integrations";

export function generateStaticParams() {
  return getIntegrations().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const i = getIntegration(slug);
  return i ? { title: i.name, description: i.tagline } : {};
}

export default async function IntegrationDetail(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const i = getIntegration(slug);
  if (!i) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/integrations"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← All integrations
      </Link>

      <div className="mt-6 flex items-center gap-4">
        <BrandMark brand={i.brand} name={i.name} />
        <div>
          <h1 className="text-3xl font-bold">{i.name}</h1>
          <div className="text-sm text-muted-foreground">{i.category}</div>
        </div>
        <div className="ml-auto">
          <IntegrationStatusChip status={i.status} />
        </div>
      </div>

      <p className="mt-6 text-lg text-muted-foreground">{i.tagline}</p>
      <p className="mt-4">{i.description}</p>

      <p className="mt-6 border-l-2 border-border bg-card px-5 py-4 text-sm text-muted-foreground">
        <span className="text-foreground">
          {integrationStatusLabels[i.status]}.
        </span>{" "}
        {integrationStatusMeanings[i.status]}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {i.tags.map((t) => (
          <Badge key={t} variant="secondary">
            {t}
          </Badge>
        ))}
      </div>

      {i.setup && (
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-semibold">Setup</h2>
          <pre className="overflow-x-auto rounded-md border border-border bg-card p-4 text-sm">
            <code>{i.setup.code}</code>
          </pre>
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        {i.docsUrl && (
          <Button asChild>
            <Link href={i.docsUrl}>Read the docs</Link>
          </Button>
        )}
        {i.links.map((l) => (
          <Button key={l.url} variant="outline" asChild>
            <a href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
}
