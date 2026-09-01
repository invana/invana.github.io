import Link from "next/link";
import { PageRails } from "@/components/marketing/section";
import { notFound } from "next/navigation";
import { Button } from "@/components/dk";
import { IntegrationStatusChip } from "@/components/integrations/status";
import { categorySlug } from "@/lib/integration-category";
import { BrandMark } from "@/components/integrations/browser";
import {
  getIntegration,
  getIntegrations,
  getQueryLanguages,
  getRelated,
  statusMeaning,
} from "@/lib/integrations";
import { integrationKindNoun } from "@/lib/integration-kind";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return getIntegrations().map((i) => ({ slug: i.slug }));
}

/**
 * These are the pages most likely to be found cold from search — "does X work
 * with a knowledge graph" — which is why they are in the sitemap (01-09-2026).
 * The title carries the connector's own name, so it is the one place on the site
 * where a per-page canonical and og:title matter most: 23 pages were all
 * unfurling as the homepage.
 */
export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const i = getIntegration(slug);
  return i
    ? pageMetadata({
        title: i.name,
        description: i.tagline,
        path: `/integrations/${i.slug}`,
      })
    : {};
}

export default async function IntegrationDetail(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const i = getIntegration(slug);
  if (!i) notFound();

  const languages = getQueryLanguages(i);
  const related = getRelated(i);
  const host = i.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="relative">
      {/* The visible breadcrumb two lines below, said again in a form the SERP
          can render. Same trail, same labels — a breadcrumb schema that does not
          match the one on the page is a structured-data violation. */}
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Invana", path: "/" },
          { name: "Integrations", path: "/integrations" },
          { name: i.name, path: `/integrations/${i.slug}` },
        ])}
      />
      <PageRails />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-11">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/integrations" className="hover:text-foreground">
          Integrations
        </Link>
        <span aria-hidden>/</span>
        <Link
          href={`/integrations?category=${categorySlug(i.category)}`}
          className="hover:text-foreground"
        >
          {i.category}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-foreground">{i.name}</span>
      </nav>

      <header className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">
        <BrandMark brand={i.brand} name={i.name} size="lg" />
        <div className="flex flex-1 flex-col gap-2.5 sm:pt-0.5">
          <h1 className="text-4xl font-bold leading-tight tracking-tight">
            {i.name}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <IntegrationStatusChip status={i.status} />
            <span className="text-sm text-muted-foreground">{i.category}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:pt-2">
          {i.docsUrl && (
            <Button asChild>
              <Link href={i.docsUrl}>Read the docs</Link>
            </Button>
          )}
        </div>
      </header>

      <hr className="mt-9 border-border" />

      <div className="mt-10 flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-14">
        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="text-lg text-pretty">{i.tagline}</p>
            <p className="text-foreground text-pretty">{i.description}</p>
          </div>

          {/* The support status used to be stated here AND in the rail, in the
              same words. The rail owns the facts (status, category, query
              language, site, tags); the body owns the prose. */}

          {i.setup && (
            <section className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {i.status === "supported"
                    ? "Connect it"
                    : "What connecting it looks like"}
                </h2>
                {i.status !== "supported" && (
                  <p className="text-sm text-muted-foreground">
                    Illustrative — the shape the connector takes, not a snippet
                    we have run. See the support status in the panel.
                  </p>
                )}
              </div>
              <div className="border border-border bg-muted/40">
                <div className="border-b border-border px-4 py-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {i.setup.language}
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
                  <code>{i.setup.code}</code>
                </pre>
              </div>
            </section>
          )}

          {i.highlights && i.highlights.length > 0 && (
            <section className="flex flex-col gap-5">
              <h2 className="text-2xl font-semibold tracking-tight">
                What the {integrationKindNoun[i.kind]} does
              </h2>
              <ul className="flex flex-col gap-3.5">
                {i.highlights.map((h) => (
                  <li key={h.title} className="flex gap-3.5">
                    <CheckIcon />
                    <p className="text-foreground">
                      <span className="font-semibold">
                        {h.title}
                      </span>{" "}
                      {h.body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="flex flex-col gap-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Also in {i.category}
                </h2>
                <Link
                  href={`/integrations?category=${categorySlug(i.category)}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  See all {i.category.toLowerCase()} →
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/integrations/${r.slug}`}
                    className="flex flex-col gap-2.5 border border-border bg-card p-4 transition-colors hover:border-primary"
                  >
                    <div className="flex items-center gap-2.5">
                      <BrandMark brand={r.brand} name={r.name} />
                      <span className="truncate text-sm font-semibold">
                        {r.name}
                      </span>
                    </div>
                    <IntegrationStatusChip
                      status={r.status}
                      className="self-start"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6 lg:w-75 lg:shrink-0">
          <div className="flex flex-col gap-5 border border-border bg-card p-5">
            <div className="flex flex-col gap-2">
              <RailLabel>Support status</RailLabel>
              <IntegrationStatusChip status={i.status} className="self-start" />
              <p className="text-sm leading-snug text-muted-foreground">
                {statusMeaning(i.status, i.kind)}
              </p>
            </div>

            <hr className="border-border" />

            <dl className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Category</dt>
                <dd className="text-right">{i.category}</dd>
              </div>
              {languages.length > 0 && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">
                    {languages.length > 1 ? "Query languages" : "Query language"}
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-x-2 text-right">
                    {languages.map((l) => (
                      <a
                        key={l.name}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline"
                      >
                        {l.name}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
              {i.provenance && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Maintained by</dt>
                  <dd className="min-w-0 text-right">
                    {i.provenance.url ? (
                      <a
                        href={i.provenance.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline"
                      >
                        {i.provenance.maintainer}
                      </a>
                    ) : (
                      i.provenance.maintainer
                    )}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Website</dt>
                <dd className="min-w-0 text-right">
                  <a
                    href={i.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline"
                  >
                    {host}
                  </a>
                </dd>
              </div>
            </dl>

            {/* Said plainly, and only where it is true. The point is to credit
                the people who built it and to leave the reader in no doubt
                about whose work they are looking at — not to disclaim
                anything: what ships inside an install is still ours to review,
                pin and sandbox. */}
            {i.provenance && (
              <>
                <hr className="border-border" />
                <div className="flex flex-col gap-2">
                  <RailLabel>Third-party</RailLabel>
                  <p className="text-sm leading-snug text-muted-foreground">
                    Built and maintained by {i.provenance.maintainer}, not by
                    Invana.{" "}
                    {i.provenance.reviewed
                      ? "We have read the source we ship."
                      : "We have not reviewed it for you."}
                  </p>
                </div>
              </>
            )}

            {i.tags.length > 0 && (
              <>
                <hr className="border-border" />
                <div className="flex flex-col gap-2.5">
                  <RailLabel>Tags</RailLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {i.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2.5 border border-dashed border-border p-5">
            <p className="text-sm font-semibold">Running something else?</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              The connector SPI is open and we prioritise by demand. Open an
              issue, or write the connector yourself.
            </p>
            <a
              href="https://github.com/invana/invana/issues/new"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-primary hover:underline"
            >
              Request an integration →
            </a>
          </div>
        </aside>
      </div>
      </div>
    </div>
  );
}

function RailLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
      {children}
    </p>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-1 size-5 shrink-0 text-primary"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

