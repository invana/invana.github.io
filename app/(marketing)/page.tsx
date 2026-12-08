import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GitFork, Github, MessageSquare } from "lucide-react";
import { Button, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/dk";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { StatusChip } from "@/components/marketing/status-chip";
import { RepoActivity } from "@/components/marketing/repo-activity";
import { Band, SectionHead } from "@/components/marketing/section";
import { EcosystemDiagram } from "@/components/marketing/ecosystem-diagram";
import { BrandMark } from "@/components/connectors/browser";
import { features, hero, interfaces } from "@/lib/platform";
import { getConnectors } from "@/lib/connectors";
import { DOCS_URL } from "@/lib/developers";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // No `title`: the root default (`hero.titleTag`) is this page's title.
  description: hero.metaDescription,
  path: "/",
});

/**
 * The homepage: the hero, the five core features, the ways to use Invana, what
 * it connects to, and the open-source band. Copy comes from `lib/platform.ts`.
 */
export default function Home() {
  // Everything that ships with Invana; the third-party MCP servers stay on the connectors page.
  const shipped = getConnectors().filter((c) => c.status === "supported");

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* Hero: owns the first screen (viewport less the h-14 header, in svh). */}
      <section className="relative flex min-h-[calc(100svh-3.5rem)] items-center">
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:py-12 lg:[@media(max-height:820px)]:py-6">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* The title is the first thing read; the status label sits under the CTAs. */}
            {/* Wording is `hero.tagline`; the split only accents the differentiating half. */}
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              The <span className="text-primary">ontology-governed</span> operating
              system for humans and AI agents.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{hero.description}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/developers#quickstart">Get started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/platform">Explore the platform</Link>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <p className="border border-dashed border-border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Open source · under active development
              </p>
              <RepoActivity />
            </div>
          </div>

          {/* Product image: one tab per feature; each frame is a placeholder until its capture exists. */}
          <Tabs variant="tiles" defaultValue={hero.tabs[0].id} className="mx-auto mt-12 w-full sm:mt-16">
            <TabsList>
              {hero.tabs.map((t) => (
                <TabsTrigger key={t.id} value={t.id}>
                  <span className="text-base font-semibold">{t.title}</span>
                  <span className="text-sm text-muted-foreground">{t.line}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            {hero.tabs.map((t) => (
              <TabsContent key={t.id} value={t.id} className="mt-0">
                <figure>
                  {/* The design's frame: 1120×664. Flush under the tabs: the strip's rule is its top edge. */}
                  <div className="relative flex aspect-[140/83] w-full items-center justify-center border border-t-0 border-border bg-card">
                    <CellCorners />
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <span className="border border-dashed border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
                        {t.title} · screenshot
                      </span>
                      <span className="text-xs">Coming soon</span>
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.caption}</figcaption>
                </figure>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <Band id="features">
        <SectionHead
          eyebrow="Core features"
          title="One governed knowledge graph, for people and agents"
        >
          Connect your sources, model them, and let people and agents work
          under one set of rules.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Link
                key={f.id}
                href={`/platform#${f.id}`}
                className="group relative flex flex-col bg-background p-6 transition-colors hover:bg-secondary/40"
              >
                <CellCorners />
                <div className="flex items-center justify-between gap-3">
                  <f.icon aria-hidden className="size-6 text-primary" strokeWidth={1.75} />
                  <StatusChip status={f.status} />
                </div>
                <p className="pt-4 text-lg font-semibold">{f.title}</p>
                <p className="flex-1 pt-2 text-sm text-foreground">{f.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  How it works
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
            <div className="relative flex flex-col justify-center bg-background p-6">
              <CellCorners />
              <p className="text-sm text-muted-foreground">
                Every feature is marked from the code, not from the marketing.
                Invana is open source and under active development.
              </p>
              <Link
                href="/platform"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                The whole platform
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </FlushGrid>
        </div>
      </Band>

      <Band id="how-it-fits">
        <SectionHead
          center
          eyebrow="How it fits together"
          title="One board between what you run and who asks"
        >
          You bring the graph database and the LLMs; Invana governs every read. Every block links to its feature, and every name is a connector that ships today.
        </SectionHead>
        <div className="mt-10">
          <EcosystemDiagram />
        </div>
      </Band>

      <Band id="use-it">
        <SectionHead eyebrow="Use it your way" title="One engine, four ways in" />
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {interfaces.map((i) => (
              <div key={i.name} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{i.name}</p>
                  <StatusChip status={i.status} />
                </div>
                <p className="pt-2 text-sm text-foreground">{i.what}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      <Band id="connects-to">
        <SectionHead
          center
          eyebrow="Connects to"
          title="Graph databases, SQL, files, tools and LLMs, read where they live"
        >
          Yours not listed? A connector is a small package.
        </SectionHead>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {shipped.map((c) => (
            <li key={c.slug}>
              <Link href={`/developers/connectors/${c.slug}`} title={c.name}>
                <span className="sr-only">{c.name}</span>
                <BrandMark connector={c} size="lg" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link
            href="/developers/connectors"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            Every connector, and any MCP server
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Band>

      <Band id="open-source">
        <SectionHead eyebrow="Open source" title="Run it on your machine, or build it with us">
          Everything is Apache 2.0 and self-hosted: the same two links serve the
          person evaluating and the person contributing.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Use it</p>
              <p className="pt-3 text-xl font-semibold">Connect your graph, model it, ask it</p>
              <div className="mt-5 border border-border bg-card px-4 py-3 font-mono text-sm text-muted-foreground">
                $ git clone https://github.com/invana/invana
              </div>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-foreground">
                <li className="flex gap-3">
                  <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Follow the{" "}
                    <Link href="/developers#quickstart" className="font-medium text-primary">
                      quickstart
                    </Link>
                    , then the{" "}
                    <a href={DOCS_URL} target="_blank" rel="noreferrer" className="font-medium text-primary">
                      documentation
                    </a>
                    .
                  </span>
                </li>
                <li className="flex gap-3">
                  <MessageSquare className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Stuck or curious? Open a discussion on GitHub — questions are contributions too.</span>
                </li>
              </ul>
            </div>

            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Build it with us</p>
              <p className="pt-3 text-xl font-semibold">Open source is the front door, not a mirror</p>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-foreground">
                <li className="flex gap-3">
                  <Github className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <a href="https://github.com/invana/invana" target="_blank" rel="noreferrer" className="font-medium text-primary">
                      Star and read the code
                    </a>{" "}
                    — the engine, Studio and connectors live in one monorepo; the
                    canvas and design kit are libraries you can use in your own
                    projects.
                  </span>
                </li>
                <li className="flex gap-3">
                  <GitFork className="mt-0.5 size-4 shrink-0 text-primary" />
                  {/* Names no contribution mechanism (DCO or CLA): the terms live in the repo. */}
                  <span>
                    Open an issue or a pull request — the contribution terms live in{" "}
                    <a
                      href="https://github.com/invana/invana/blob/main/CONTRIBUTING.md"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary"
                    >
                      CONTRIBUTING.md
                    </a>
                    .
                  </span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Start with a connector: a database that speaks Cypher over
                    Bolt, or Gremlin, is a small package on a shared base —{" "}
                    <Link href="/developers/connectors" className="font-medium text-primary">
                      see the connectors
                    </Link>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </FlushGrid>
        </div>
      </Band>

      <Band id="partner">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10 lg:py-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            If you run a graph database that is under-used — or your team is
            asking an LLM questions your data should be answering — that is the
            conversation we want.
          </h2>
          <p className="mt-4 max-w-2xl text-foreground">
            A small number of pilot partners get preview access, direct
            influence over roadmap sequencing, and help modelling their first
            domain. In exchange we want honest feedback and a reference.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Start a pilot with us</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/developers#quickstart">Run it yourself</Link>
            </Button>
          </div>
        </div>
      </Band>
    </div>
  );
}
