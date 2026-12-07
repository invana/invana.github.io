import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Band, PageHead, PageRails, SectionHead } from "@/components/marketing/section";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { developerResources } from "@/lib/developers";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Developers",
  description:
    "Run Invana from source, browse its connectors, and open the documentation, the canvas and design kit Storybooks, the code and the changelog.",
  path: "/developers",
});

/** README › Run from source. */
const SETUP = `git clone https://github.com/invana/invana.git
cd invana
docker compose up -d      # Postgres, Neo4j and S3 storage
make setup                # engine, Studio and the pre-commit hooks
make engine-migrate       # bring the app database to the newest revision
make dev                  # the engine on :8200 and Studio on :8300`;

const FIRST_USER = `uv run --directory engine invana users create \\
  --username me --email me@example.com --no-require-password-change`;

/** README › What is running. */
const RUNNING: { what: string; where: string }[] = [
  { what: "Studio", where: "http://localhost:8300" },
  { what: "Engine API", where: "http://localhost:8200, with OpenAPI at /api/docs" },
  { what: "Graph database", where: "Neo4j (Cypher) and ArcadeDB (Gremlin) by default; Memgraph and JanusGraph are Compose profiles" },
  { what: "Storage", where: "S3-compatible (RustFS) on http://localhost:9000" },
  { what: "Telemetry", where: "HyperDX, with docker compose --profile telemetry up -d" },
];

/** The developer hub: every developer resource, then the quickstart. */
export default function DevelopersPage() {
  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Developers"
        title="Everything you need to run, extend and build on Invana."
        lead="Connectors, the quickstart, the docs, the libraries Studio is built from, and the code — all in the open."
      />

      <Band id="resources">
        <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {developerResources.map((r, i) => (
            <Link
              key={r.href}
              href={r.href}
              {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={`group relative flex flex-col bg-background p-6 transition-colors hover:bg-secondary/40 ${
                i === 0 ? "sm:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <CellCorners />
              <p className={`font-semibold ${i === 0 ? "text-xl" : ""}`}>{r.title}</p>
              <p className="flex-1 pt-2 text-sm text-foreground">{r.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                {r.external ? "Open" : "Go"}
                {r.external ? (
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                ) : (
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </span>
            </Link>
          ))}
        </FlushGrid>
      </Band>

      <Band id="quickstart">
        <SectionHead eyebrow="Quickstart" title="Run from source">
          Invana has no published release yet. You need Docker with Docker
          Compose, Python 3.14+, Node.js 22+, uv and pnpm.
        </SectionHead>

        <Code className="mt-8">{SETUP}</Code>

        <h3 className="mt-12 text-xl font-semibold">Create the first users</h3>
        <ol className="mt-4 flex max-w-3xl list-decimal flex-col gap-4 pl-5 text-foreground">
          <li>
            Create your own account. The password is prompted for twice, and{" "}
            <InlineCode>--no-require-password-change</InlineCode> keeps Studio
            from asking you to change it, since you just chose it:
            <Code className="mt-3">{FIRST_USER}</Code>
          </li>
          <li>Open Studio at http://localhost:8300 and sign in.</li>
          <li>
            Add the people who will use it, without{" "}
            <InlineCode>--no-require-password-change</InlineCode>: they choose
            their own password at their first sign-in.
          </li>
          <li>
            Reset a password with{" "}
            <InlineCode>invana users set-password --username &lt;name&gt;</InlineCode>.
          </li>
        </ol>

        <h3 className="mt-12 text-xl font-semibold">What is running</h3>
        <dl className="mt-4 border border-border">
          {RUNNING.map((r) => (
            <div
              key={r.what}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-3 last:border-b-0 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="font-medium">{r.what}</dt>
              <dd className="text-sm text-foreground">{r.where}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-3xl border-l-2 border-warning pl-4 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">This is the development stack.</span>{" "}
          Before anyone else can reach it, set <InlineCode>INVANA_SECRET_KEY</InlineCode> and{" "}
          <InlineCode>INVANA_ENCRYPTION_KEY</InlineCode> (see{" "}
          <a
            href="https://github.com/invana/invana/blob/main/CONTRIBUTING.md#environment-variables"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary"
          >
            CONTRIBUTING.md
          </a>
          ) and use strong passwords for every account.
        </p>
      </Band>
    </div>
  );
}

function Code({ children, className = "" }: { children: string; className?: string }) {
  return (
    <pre className={`overflow-x-auto border border-border bg-card p-5 font-mono text-sm leading-relaxed ${className}`}>
      <code>{children}</code>
    </pre>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>;
}
