import Link from "next/link";
import {
  Boxes,
  Database,
  Search,
  GitBranch,
  Route,
  Workflow,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PoweredBy } from "@/components/marketing/powered-by";

const heroPills = [
  "Ontology-driven",
  "Explainable by design",
  "Simulation-ready",
];

const problems = [
  "Data is fragmented across systems",
  "AI systems operate as black boxes",
  "No way to simulate decisions before acting",
  "Hard to trace why something happened",
];

const answers = [
  "Model your world as a graph + ontology",
  "Run what-if simulations",
  "Generate traceable, explainable outcomes",
];

const features = [
  {
    icon: Boxes,
    title: "Ontology-Driven Modeling",
    body: "Define entities, relationships, constraints, and rules that reflect your real-world system — on top of your existing graph.",
  },
  {
    icon: Database,
    title: "Graph Integration Layer",
    body: "Connect your own graph database (Neo4j, JanusGraph, ArcadeDB) using Gremlin, Cypher, or SQL.",
  },
  {
    icon: Search,
    title: "Query Engine",
    body: "Query your graph using a unified abstraction layer, independent of the underlying query language.",
  },
  {
    icon: GitBranch,
    title: "Simulation Engine",
    body: "Run scenarios by modifying graph states, branching possibilities, and analyzing impact before making decisions.",
  },
  {
    icon: Route,
    title: "Explainability Engine",
    body: "Trace every result — see exactly how and why outcomes occur through paths, rules, and changes.",
  },
  {
    icon: Workflow,
    title: "Interactive Graph UI",
    body: "Explore, visualize, and manipulate your graph and simulations in real time.",
  },
];

function SectionEyebrow({ title, note }: { title: string; note: string }) {
  return (
    <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
      {title}{" "}
      <span className="block text-lg font-normal text-muted-foreground sm:mt-2">
        {note}
      </span>
    </h2>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* dashed grid guide lines */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-dashed border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-36">
          <div className="flex justify-center">
            <Badge variant="secondary" className="gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              Under active development
            </Badge>
          </div>
          <h1 className="mx-auto mt-8 max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Build Intelligence Into Your Systems
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
            Invana is an ontology-driven data operating system to model,
            simulate, and understand complex systems —{" "}
            <span className="text-foreground">without black boxes.</span>
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/docs/invana/latest">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/use-cases">View Demo</Link>
            </Button>
          </div>
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            <span className="text-primary">▲</span> ~ pip install invana
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {heroPills.map((p) => (
              <span
                key={p}
                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground"
              >
                ✦ {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge & answer */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The challenge &amp; our answer
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card className="p-2">
              <CardHeader>
                <CardTitle className="text-xl">The Problem</CardTitle>
                <CardDescription className="text-base">
                  Most systems answer questions. They don&apos;t understand
                  impact.
                </CardDescription>
              </CardHeader>
              <ul className="space-y-3 px-6 pb-6">
                {problems.map((p) => (
                  <li key={p} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-2">
              <CardHeader>
                <CardTitle className="text-xl">Invana&apos;s Answer</CardTitle>
                <CardDescription className="text-base">
                  Turn your data into a living, explainable system.
                </CardDescription>
              </CardHeader>
              <ul className="space-y-3 px-6 pb-6">
                {answers.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Core features */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionEyebrow
            title="Core Features"
            note="Everything you need to turn a graph into an explainable system."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card
                key={f.title}
                className="relative overflow-hidden p-2 transition-colors hover:border-primary/50"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                <CardHeader>
                  <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <f.icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {f.body}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Powered by */}
      <section className="border-t border-border">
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
      <section className="border-t border-border">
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
    </>
  );
}
