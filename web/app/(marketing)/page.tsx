import Link from "next/link";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import { HowItWorks } from "@/components/marketing/how-it-works";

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
    title: "Ontology-Driven Modeling",
    body: "Define entities, relationships, constraints, and rules that reflect your real-world system — on top of your existing graph.",
  },
  {
    title: "Graph Integration Layer",
    body: "Connect your own graph database (Neo4j, JanusGraph, ArcadeDB) using Gremlin, Cypher, or SQL.",
  },
  {
    title: "Query Engine",
    body: "Query your graph using a unified abstraction layer, independent of the underlying query language.",
  },
  {
    title: "Simulation Engine",
    body: "Run scenarios by modifying graph states, branching possibilities, and analyzing impact before making decisions.",
  },
  {
    title: "Explainability Engine",
    body: "Trace every result — see exactly how and why outcomes occur through paths, rules, and changes.",
  },
  {
    title: "Interactive Graph UI",
    body: "Explore, visualize, and manipulate your graph and simulations in real time.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <Badge variant="secondary">Under active development</Badge>
        <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-tight">
          Build Intelligence Into Your Systems
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Invana is an ontology-driven data operating system to model, simulate,
          and understand complex systems — without black boxes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/docs/invana/latest">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/use-cases">View Demo</Link>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {heroPills.map((p) => (
            <span
              key={p}
              className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
            >
              ✦ {p}
            </span>
          ))}
        </div>
      </section>

      {/* Challenge & answer */}
      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            The challenge &amp; our answer
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>The Problem</CardTitle>
                <CardDescription>
                  Most systems answer questions. They don&apos;t understand
                  impact.
                </CardDescription>
              </CardHeader>
              <ul className="px-6 pb-6 space-y-2 text-sm">
                {problems.map((p) => (
                  <li key={p} className="flex gap-2 text-muted-foreground">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-destructive" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Invana&apos;s Answer</CardTitle>
                <CardDescription>
                  Turn your data into a living, explainable system.
                </CardDescription>
              </CardHeader>
              <ul className="px-6 pb-6 space-y-2 text-sm">
                {answers.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Core features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold">Core Features</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="text-base">{f.title}</CardTitle>
                <CardDescription>{f.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-bold">How It Works</h2>
          <p className="mt-2 text-muted-foreground">
            Six steps from connection to explainable insight.
          </p>
          <div className="mt-8">
            <HowItWorks />
          </div>
        </div>
      </section>
    </>
  );
}
