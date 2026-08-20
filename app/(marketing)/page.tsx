import Link from "next/link";
import { Database, Search, Github, Workflow } from "lucide-react";
import { Button } from "@/components/dk";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PoweredBy } from "@/components/marketing/powered-by";
import { LayersTabs } from "@/components/marketing/layers-tabs";
import { ModelBuildDeploy } from "@/components/marketing/model-build-deploy";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";

const problems = [
  "AI systems operate as black boxes",
  "No way to weigh a change before acting",
  "Systems repeat the same mistakes",
  "Hard to trace why a decision was made",
];

const answers = [
  "Ground every decision in an ontology-driven context layer",
  "Compare strategies — performance and impact — before you commit",
  "Reinforce learnings from every outcome — successes and mistakes alike",
  "Audit and reverse any automated decision",
];

const capabilities = [
  {
    icon: Database,
    title: "Graph integration",
    body: "Connect your own graph database (Neo4j, JanusGraph, ArcadeDB) using Gremlin, Cypher, or SQL.",
  },
  {
    icon: Search,
    title: "Unified query engine",
    body: "Query your graph through one abstraction, independent of the underlying query language.",
  },
  {
    icon: Workflow,
    title: "Interactive graph UI",
    body: "Explore, visualize, and manipulate your graph and simulations in real time.",
  },
];

function SectionEyebrow({ title, note }: { title: string; note: string }) {
  return (
    <h2 className="text-center text-3xl font-medium tracking-tight sm:text-4xl">
      {title}{" "}
      <span className="block text-lg font-normal text-muted-foreground sm:mt-2">
        {note}
      </span>
    </h2>
  );
}

export default function Home() {
  return (
    <div className="relative">
      {/* continuous page rails */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto px-6 pb-16 pt-24 text-center sm:pt-28">
          <p className="text-lg font-bold tracking-tight text-primary">
            Invana
          </p>
          <h1 className="mx-auto mt-6   text-balance text-4xl font-bold leading-none tracking-tight ">
            Build operating systems that learn and evolve.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-light text-muted-foreground">
            Invana helps scientists and engineers build operating systems that
            audit every decision,  <span className="text-foreground">learn from experience,</span> 
            and weigh performance, impact, and strategy before they act.
          </p>
          {/* meta row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex h-10 items-center gap-2.5 rounded-full border border-border bg-background px-4 text-sm text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Under active development
            </span>
            <a
              href="https://github.com/invana"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              <Github className="size-4" />
              View on GitHub
            </a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/docs/invana/latest">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/solutions">View Solutions</Link>
            </Button>
          </div>
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            <span className="text-primary">▲</span> ~ pip install invana
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Built for the people solving humanity&apos;s hardest problems.{" "}
            <Link
              href="/about"
              className="text-foreground underline underline-offset-4"
            >
              Why we exist →
            </Link>
          </p>
        </div>
      </section>

      {/* The Layers — tab strip + panel well */}
      <section id="layers" className="relative scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <LayersTabs />
        </div>
      </section>

      {/* Challenge & answer */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The challenge &amp; our answer
          </p>
          <div className="mt-10">
            <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
              <div className="relative flex flex-col bg-background p-6 lg:p-8">
                <CellCorners />
                <p className="font-semibold">The Problem</p>
                <p className="pt-1 text-muted-foreground">
                  Most systems answer questions. They don&apos;t understand
                  impact.
                </p>
                <ul className="mt-5 space-y-3">
                  {problems.map((p) => (
                    <li key={p} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-destructive" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex flex-col bg-background p-6 lg:p-8">
                <CellCorners />
                <p className="font-semibold">Invana&apos;s Answer</p>
                <p className="pt-1 text-muted-foreground">
                  Turn your data into a living, explainable system.
                </p>
                <ul className="mt-5 space-y-3">
                  {answers.map((a) => (
                    <li key={a} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </FlushGrid>
          </div>
        </div>
      </section>

      {/* The flow — Model, Build, Deploy */}
      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The flow
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
            Model, build, deploy.
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Model your systems once. Build agents against them. Deploy with
            gates, audit trails, and feedback loops.
          </p>
          <div className="mt-10">
            <ModelBuildDeploy />
          </div>
        </div>
      </section>

      {/* Capabilities — the plumbing under the layers */}
      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionEyebrow
            title="And the plumbing"
            note="The capabilities the layers are built on."
          />
          <div className="mt-14">
            <FlushGrid>
              {capabilities.map((f) => (
                <div
                  key={f.title}
                  className="relative flex flex-col items-start bg-background p-6 lg:p-8"
                >
                  <CellCorners />
                  <f.icon className="size-6 text-primary" />
                  <p className="pt-3 font-semibold">{f.title}</p>
                  <p className="pt-1 text-muted-foreground">{f.body}</p>
                </div>
              ))}
            </FlushGrid>
          </div>
        </div>
      </section>

      {/* Powered by */}
      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionEyebrow
            title="Built on your stack, not ours"
            note="Invana connects to what you already run."
          />
          <div className="mt-16">
            <PoweredBy />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionEyebrow
            title="How It Works"
            note="Six steps from connection to explainable insight."
          />
          <div className="mt-14">
            <HowItWorks />
          </div>
        </div>
      </section>
    </div>
  );
}
