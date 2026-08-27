import Link from "next/link";
import {
  FlaskConical,
  Rocket,
  Car,
  Sun,
  Database,
  Boxes,
  Bot,
  Brain,
  ScrollText,
  Undo2,
  GitBranch,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/dk";

export const metadata = {
  title: "About",
  description: "The purpose and the vision because of which we exist.",
};

const audiences = [
  { icon: FlaskConical, label: "Drug discovery" },
  { icon: Rocket, label: "Aerospace" },
  { icon: Car, label: "Autonomous driving" },
  { icon: Sun, label: "Wind & solar energy" },
];

// The four properties Invana is built to be — stated as principles, not as a
// spec. Only "Always audited" ships today; learning, weighing and reversibility
// are v2 (see lib/platform.ts). The section standfirst says so explicitly, so
// these bodies stay declarative rather than hedged.
const trust = [
  {
    icon: ScrollText,
    title: "Always audited",
    body: "Every automated decision leaves a trail — what was decided, on what evidence, and why. Nothing happens in a black box.",
  },
  {
    icon: Brain,
    title: "Learns from experience",
    body: "Reinforced learnings turn every outcome into a better next decision. The system gets sharper the more it runs.",
  },
  {
    icon: GitBranch,
    title: "Weighs it first",
    body: "Compare strategies and calculate the performance and impact of a change before committing it to the real world.",
  },
  {
    icon: Undo2,
    title: "Always reversible",
    body: "A decision made is a decision you can take back. Undo any automated action and return the system to where it was.",
  },
];

// Short echo of the homepage's four layers (L1-L4) — the engineering how.
const layers = [
  { icon: Database, name: "Knowledge graph", note: "Your data, in the databases you already run" },
  { icon: Boxes, name: "Context", note: "A bounded domain agents are allowed to reason over" },
  { icon: Bot, name: "Agents", note: "Agents as modelled entities, not scripts" },
  { icon: ScrollText, name: "Decisions", note: "The record, and the control" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-dashed border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-32">
          <div className="flex justify-center">
            <Badge variant="secondary" className="gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              Why we exist
            </Badge>
          </div>
          <h1 className="mx-auto mt-8 max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Intelligence for the people solving humanity&apos;s hardest problems.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
            We help scientists and engineers build systems that{" "}
            <span className="text-foreground">learn</span> — systems that audit
            every decision, improve with every outcome, and weigh performance,
            impact, and strategy before they act.
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Who we build for
          </p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
            <p className="text-2xl font-medium leading-snug tracking-tight text-balance">
              Not just data scientists — the people solving drug discovery,
              rocket science, autonomous driving, and clean energy.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {audiences.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center gap-3 rounded-lg border border-border px-4 py-4"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <a.icon className="size-5" />
                  </span>
                  <span className="font-medium">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The trust triad */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Automation you can actually trust
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            When a wrong decision is expensive — or dangerous — autonomy is only
            useful if you can trust it. So trust is non-negotiable: these four
            properties are what Invana is built to be.{" "}
            <span className="text-foreground">
              Auditing ships today — the rest is why we are still building.
            </span>{" "}
            The{" "}
            <Link
              href="/platform"
              className="text-primary underline underline-offset-4"
            >
              feature map
            </Link>{" "}
            marks every one.
          </p>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <Card
                key={t.title}
                className="relative overflow-hidden p-2 transition-colors hover:border-primary/50"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                <CardHeader>
                  <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
                    <t.icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg">{t.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {t.body}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The bridge: why → what */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            So we&apos;re building Invana
          </p>
          <p className="mx-auto mt-8 max-w-3xl text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            An ontology-driven platform for building systems that learn — that
            audit themselves, improve with every outcome, and simulate impact
            before they act.{" "}
            <span className="text-muted-foreground">No black boxes.</span>
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">See how it works</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/docs/invana/latest">Get started</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How we achieve it — echo of the homepage layers */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            How we achieve it
          </p>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Under the hood, Invana is a stack of layers every system you build
            stands on. Every automated decision passes through all five.
          </p>
          <ol className="mt-10 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {layers.map((l, i) => (
              <li key={l.name} className="flex items-center gap-4 px-5 py-4">
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <l.icon className="size-5" />
                </span>
                <span className="font-medium">{l.name}</span>
                <span className="ml-auto text-right text-sm text-muted-foreground">
                  {l.note}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/#layers">See the architecture →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            What we believe
          </p>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>
              The Information Era brought tons of data to the internet. We just
              have to create intelligence out of it, to solve our problems — one
              by one. Feed your problem with enough data to find the possible
              solutions.
            </p>
            <p>
              We can&apos;t afford to take a bad decision. So we&apos;re building
              a tool kit to simulate problems with their possible solutions, and
              see the cost of loss and gain for any event.{" "}
              <span className="text-foreground">Always be curious.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Open source */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Open sourced with love
          </p>
          <p className="mt-8 text-lg text-muted-foreground">
            One cannot do it alone. To bring together the minds of people who
            believe in what we believe, we&apos;ve open sourced our projects on
            GitHub. Your contributions of code or design feedback are very much
            appreciated. We release most of our solutions under the Apache
            License, Version 2.0.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/opensource">See our projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://github.com/invana"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
