import Link from "next/link";
import {
  Boxes,
  Database,
  Search,
  GitBranch,
  Brain,
  Github,
  ScrollText,
  Undo2,
  Workflow,
} from "lucide-react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PoweredBy } from "@/components/marketing/powered-by";

const heroPills = ["Auditable", "Learns from mistakes", "Simulates before it acts"];

const problems = [
  "AI systems operate as black boxes",
  "No way to weigh a change before acting",
  "Systems repeat the same mistakes",
  "Hard to trace why a decision was made",
];

const answers = [
  "Ground every decision in an ontology-driven context layer",
  "Compare strategies — performance and impact — before you commit",
  "Learn from mistakes with reinforced learnings",
  "Audit and reverse any automated decision",
];

// The engineering how — the stack every system you build stands on.
const layers = [
  {
    icon: Boxes,
    name: "Context layer",
    body: "An ontology-driven world model — entities, relationships, rules — that grounds every decision in your real system. No black boxes.",
  },
  {
    icon: GitBranch,
    name: "Simulation layer",
    body: "Model a change, compare strategies, and calculate the performance and impact of each — before any decision touches the real world.",
  },
  {
    icon: Brain,
    name: "Learning layer",
    body: "Systems learn from their mistakes. Reinforced learnings turn every outcome into a better next decision.",
  },
  {
    icon: ScrollText,
    name: "Audit layer",
    body: "Every automated decision is recorded — what was decided, on what evidence, and why — as a first-class, queryable trail.",
  },
  {
    icon: Undo2,
    name: "Reversibility layer",
    body: "Snapshot state and undo any automated action. A decision made is always a decision you can take back.",
  },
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
    <>
      {/* Hero — page rails, light display type, status meta row */}
      <section className="relative overflow-hidden">
        {/* vertical page rails */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-36">
          <p className="text-lg font-bold tracking-tight text-primary">
            Invana
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-light leading-none tracking-tight sm:text-6xl">
            Build operating systems
            <br />
            that learn.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-light text-muted-foreground">
            Invana helps scientists and engineers build operating systems that
            audit every decision,{" "}
            <span className="text-foreground">learn from their mistakes,</span>{" "}
            and weigh performance, impact, and strategy before they act.
          </p>
          {/* meta row: live-status pill + GitHub pill */}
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
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/docs/invana/latest">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/use-cases">View Demo</Link>
            </Button>
          </div>
          <p className="mt-8 font-mono text-sm text-muted-foreground">
            <span className="text-primary">▲</span> ~ pip install invana
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {heroPills.map((p) => (
              <span key={p}>✦ {p}</span>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Built for the people solving humanity&apos;s hardest problems.{" "}
            <Link href="/about" className="text-foreground underline underline-offset-4">
              Why we exist →
            </Link>
          </p>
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

      {/* The Layers — the engineering how */}
      <section id="layers" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <SectionEyebrow
            title="The Layers"
            note="Every system you build with Invana stands on the same stack. Each decision passes through all five — grounded, simulated, learned from, audited, and reversible."
          />
          <ol className="mt-14 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {layers.map((l, i) => (
              <li
                key={l.name}
                className="flex flex-col gap-3 px-6 py-6 transition-colors hover:bg-secondary/30 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="flex items-center gap-4 sm:w-60 sm:shrink-0">
                  <span className="font-mono text-xs text-muted-foreground">
                    0{i + 1}
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <l.icon className="size-5" />
                  </span>
                  <span className="text-lg font-semibold">{l.name}</span>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {l.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Capabilities — the plumbing under the layers */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionEyebrow
            title="And the plumbing"
            note="The capabilities the layers are built on."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((f) => (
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
