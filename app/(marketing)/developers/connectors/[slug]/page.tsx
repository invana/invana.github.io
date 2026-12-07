import Link from "next/link";
import { notFound } from "next/navigation";
import { PageRails } from "@/components/marketing/section";
import { ConnectorStatusChip } from "@/components/connectors/status";
import { BrandMark } from "@/components/connectors/browser";
import { categorySlug, connectorStatusMeanings } from "@/lib/connector-meta";
import {
  getConnector,
  getConnectors,
  getQueryLanguages,
  getRelated,
} from "@/lib/connectors";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const BASE = "/developers/connectors";

export function generateStaticParams() {
  return getConnectors().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const c = getConnector(slug);
  return c
    ? pageMetadata({ title: `${c.name} connector`, description: c.tagline, path: `${BASE}/${c.slug}` })
    : {};
}

/** One connector: what it does, how to add it, and its facts in the side rail. */
export default async function ConnectorDetail(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const c = getConnector(slug);
  if (!c) notFound();

  const languages = getQueryLanguages(c);
  const related = getRelated(c);
  const host = c.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const inCategory = `${BASE}?category=${categorySlug(c.category)}`;
  const viaMcp = c.provenance && c.protocol === "mcp";

  return (
    <div className="relative">
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Developers", path: "/developers" },
          { name: "Connectors", path: BASE },
          { name: c.name, path: `${BASE}/${c.slug}` },
        ])}
      />
      <PageRails />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-11">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/developers" className="hover:text-foreground">
            Developers
          </Link>
          <span aria-hidden>/</span>
          <Link href={BASE} className="hover:text-foreground">
            Connectors
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{c.name}</span>
        </nav>

        <header className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">
          <BrandMark connector={c} size="lg" />
          <div className="flex flex-1 flex-col gap-2.5 sm:pt-0.5">
            <h1 className="text-4xl font-bold leading-tight tracking-tight">{c.name}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <ConnectorStatusChip status={c.status} />
              <Link href={inCategory} className="text-sm text-muted-foreground hover:text-foreground">
                {c.category}
              </Link>
            </div>
          </div>
        </header>

        <hr className="mt-9 border-border" />

        <div className="mt-10 flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-14">
          <div className="flex min-w-0 flex-1 flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="text-lg text-pretty">{c.tagline}</p>
              <p className="text-pretty text-foreground">{c.description}</p>
            </div>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold tracking-tight">Add it</h2>
              <ol className="flex list-decimal flex-col gap-2 pl-5 text-foreground">
                {c.package && (
                  <li>
                    It ships in the{" "}
                    <code className="bg-muted px-1.5 py-0.5 font-mono text-sm">{c.package}</code>{" "}
                    package, which{" "}
                    <Link href="/developers#quickstart" className="text-primary hover:underline">
                      the quickstart
                    </Link>{" "}
                    installs with the engine.
                  </li>
                )}
                <li>
                  In Studio, open Settings › Connections and add a{" "}
                  <span className="font-semibold">{viaMcp ? "MCP server" : c.name}</span>{" "}
                  connection.
                </li>
                {viaMcp && <li>Give it the server URL from {c.name}&rsquo;s own documentation.</li>}
              </ol>
            </section>

            {c.highlights && c.highlights.length > 0 && (
              <section className="flex flex-col gap-5">
                <h2 className="text-2xl font-semibold tracking-tight">What the connector does</h2>
                <ul className="flex flex-col gap-3.5">
                  {c.highlights.map((h) => (
                    <li key={h.title} className="flex gap-3.5">
                      <CheckIcon />
                      <p className="text-foreground">
                        <span className="font-semibold">{h.title}</span> {h.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {related.length > 0 && (
              <section className="flex flex-col gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="text-2xl font-semibold tracking-tight">Also in {c.category}</h2>
                  <Link href={inCategory} className="text-sm font-medium text-primary hover:underline">
                    See all {c.category.toLowerCase()} →
                  </Link>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`${BASE}/${r.slug}`}
                      className="flex flex-col gap-2.5 border border-border bg-card p-4 transition-colors hover:border-primary"
                    >
                      <div className="flex items-center gap-2.5">
                        <BrandMark connector={r} />
                        <span className="truncate text-sm font-semibold">{r.name}</span>
                      </div>
                      <ConnectorStatusChip status={r.status} className="self-start" />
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
                <ConnectorStatusChip status={c.status} className="self-start" />
                <p className="text-sm leading-snug text-muted-foreground">
                  {connectorStatusMeanings[c.status]}
                </p>
              </div>

              <hr className="border-border" />

              <dl className="flex flex-col gap-3 text-sm">
                <Fact label="Package">
                  <span className="font-mono">
                    {c.provenance ? "via MCP server" : (c.package ?? "built in")}
                  </span>
                </Fact>
                <Fact label="Speaks">{c.protocol}</Fact>
                {languages.length > 0 && (
                  <Fact label={languages.length > 1 ? "Query languages" : "Query language"}>
                    {languages.map((l) => (
                      <a key={l.name} href={l.url} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                        {l.name}
                      </a>
                    ))}
                  </Fact>
                )}
                {c.provenance && <Fact label="Server run by">{c.provenance.maintainer}</Fact>}
                <Fact label="Website">
                  <a href={c.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    {host}
                  </a>
                </Fact>
              </dl>

              {c.tags.length > 0 && (
                <>
                  <hr className="border-border" />
                  <div className="flex flex-col gap-2.5">
                    <RailLabel>Tags</RailLabel>
                    <div className="flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <span key={t} className="bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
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
                A connector is a small package with a manifest. Open an issue,
                or write the connector yourself.
              </p>
              <a
                href="https://github.com/invana/invana/issues/new"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-primary hover:underline"
              >
                Request a connector →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex min-w-0 flex-wrap justify-end gap-x-2 text-right">{children}</dd>
    </div>
  );
}

function RailLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{children}</p>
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
