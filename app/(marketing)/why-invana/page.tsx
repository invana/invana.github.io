import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/dk";
import { Band, SectionHead } from "@/components/marketing/section";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";

export const metadata: Metadata = {
  title: "Why Invana",
  description:
    "How Invana differs from every neighbouring category — what each does well, exactly where it stops, and the one line none of them can say: one model, for people and AI agents.",
};

/* Category-level by rule: no competitor in our lane is named until the
 * comparison pages ship (roadmap P5). Allies and never-ours tools may be named
 * because platform.md §6 names them. */
const categories = [
  {
    name: "Graph databases",
    well: "Store and query connected data superbly. You should absolutely run one — Invana requires it.",
    stops: "A database knows it has nodes labelled Customer. It cannot say what a customer means, answer in plain English, or explain a decision to an auditor.",
    invana: "We are the layer above: the meaning, the asking, the seeing, the record. Your database stays exactly where it is.",
    ally: true,
  },
  {
    name: "Memory & retrieval tools for AI",
    well: "Give an AI recall — what was said before, what looks similar to this. Genuinely useful for conversation.",
    stops: "Recall is a best guess about relevance. It has no boundary, no evidence requirement, and no way to refuse — when it doesn't know, something plausible comes back anyway.",
    invana: "Bounded context instead: the slice of a governed model an AI is permitted to reason over, where every answer cites its records and an out-of-model question comes back unanswered.",
    ally: false,
  },
  {
    name: "Agent frameworks & AI SDKs",
    well: "Excellent at building agents, and free. If you are writing agents, use them.",
    stops: "Silent about governing what they build: no shared source of truth, no scoping by meaning, no record a compliance team can read.",
    invana: "Their agents are our clients, not our competitors — point any of them at Invana and they get a governed domain to reason over, without changing frameworks.",
    ally: true,
  },
  {
    name: "Data catalogs",
    well: "Describe datasets so people can find them — ownership, lineage, documentation.",
    stops: "A catalog describes data for people browsing it. It doesn't ground answers, doesn't serve AI, and isn't consulted at question time.",
    invana: "Our model is not documentation — it is the live definition every answer is checked against, for people and AI alike.",
    ally: false,
  },
  {
    name: "BI dashboards",
    well: "Aggregate tables into charts everyone can read. Mature, cheap, everywhere.",
    stops: "Relationships are their blind spot — a dashboard cannot show you the path from a customer to a flagged company, and it answers only questions someone built a chart for.",
    invana: "Ask anything the model covers, see the network itself, and export to your BI tool when a chart is the right answer. We deliberately never build dashboards.",
    ally: true,
  },
  {
    name: "Closed data platforms",
    well: "Genuinely powerful end-to-end suites — data integration to ontology to applications.",
    stops: "Everything moves into their cloud, on their licence, behind their prices. The knowledge your organisation builds there is theirs to host.",
    invana: "The same idea, open: Apache 2.0, self-hosted, your data never moves, and a domain you build is a package you own and can hand to anyone.",
    ally: false,
  },
];

const selfHosted = [
  {
    title: "The graph never leaves",
    body: "Queries run against your database, from your network. We hold no copy.",
  },
  {
    title: "The record never leaves",
    body: "Decision records are the sensitive artefact. They stay on your side of the boundary.",
  },
  {
    title: "Local models are first-class",
    body: "Run entirely local AI models, so questions never leave your network.",
  },
  {
    title: "No vendor between you and an audit",
    body: "When a regulator asks, you open your own database.",
  },
  {
    title: "The exit is free",
    body: "Open source, your infrastructure, standard formats. Leaving costs you nothing but the decision.",
  },
];

export default function WhyInvanaPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* Intro */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Why Invana
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            One model. Your people and your agents work from it, are scoped by
            it, and answer to the same record.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            That is the sentence the neighbouring categories cannot say. The
            tools around us are good — several are our channel, not our
            competition — but each governs either the people <em>or</em> the AI,
            or neither. Invana governs both, from one source of truth.
          </p>
        </div>
      </section>

      {/* Recall vs bounded context */}
      <Band id="context">
        <SectionHead
          eyebrow="The core difference"
          title="Recall is a guess. Bounded context is a boundary with evidence."
        >
          The sharpest comparison is with the tools that give AI memory —
          because what they give and what we give sound alike and are not.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Memory & retrieval tools give an AI
              </p>
              <p className="pt-3 text-xl font-semibold">Recall</p>
              <p className="pt-2 text-muted-foreground">
                What was discussed before; what looks similar to this. A best
                guess about relevance, with no boundary and no obligation to
                show where anything came from — and when it doesn&rsquo;t know,
                something plausible comes back anyway.
              </p>
            </div>
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                Invana gives an AI
              </p>
              <p className="pt-3 text-xl font-semibold">Bounded context</p>
              <p className="pt-2 text-muted-foreground">
                The slice of a governed model it is permitted to reason over —
                where every answer cites the query and the records it came
                from, and a question outside the model comes back{" "}
                <span className="text-foreground">unanswered, not invented</span>.
                A stated boundary with evidence attached, which is why an AI
                standing on it can be scoped, audited, and trusted with
                something that matters.
              </p>
            </div>
          </FlushGrid>
        </div>
        <blockquote className="mt-10 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
          <p className="max-w-3xl text-lg">
            The security-review version:{" "}
            <span className="font-semibold">
              your agents can&rsquo;t know more, or do more, than the person who
              asked.
            </span>{" "}
            An AI&rsquo;s effective permission is its own grant intersected with
            the requester&rsquo;s — enforced where the question is grounded, so
            it cannot even ask for what it was never shown.
          </p>
        </blockquote>
      </Band>

      {/* The neighbouring categories */}
      <Band id="landscape">
        <SectionHead
          eyebrow="The landscape"
          title="What each neighbour does well — and exactly where it stops"
        >
          Categories, deliberately: we publish named comparisons only once our
          own benchmark numbers are public, losses included.
        </SectionHead>
        <div className="mt-10 space-y-px">
          {categories.map((c) => (
            <div key={c.name} className="border border-border bg-background">
              <div className="flex items-baseline justify-between border-b border-border bg-card px-5 py-4">
                <p className="font-semibold">{c.name}</p>
                {c.ally && (
                  <span className="font-mono text-xs uppercase tracking-wider text-primary">
                    Ally, not rival
                  </span>
                )}
              </div>
              <div className="grid gap-x-8 gap-y-4 px-5 py-5 lg:grid-cols-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Does well
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.well}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Where it stops
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.stops}</p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    Where Invana begins
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.invana}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Band>

      {/* Self-hosted, honestly */}
      <Band id="selfhosted">
        <SectionHead
          eyebrow="Self-hosted is the point"
          title="Five things that stay on your side of the boundary"
        >
          Self-hosting is not a deployment option here — it is the product
          decision everything else follows from. There is no hosted version,
          and there never will be.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {selfHosted.map((s) => (
              <div key={s.title} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="font-semibold">{s.title}</p>
                <p className="pt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* CTA */}
      <Band id="cta">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10 lg:py-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            The claim behind every section on this page is a mechanism you can
            verify, not a benchmark you have to trust.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            The query is shown before it runs. The evidence travels with the
            answer. Out-of-model questions are refused. Read the code, run it on
            your own graph, and check.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/contact">Start a pilot with us</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/products">The full feature map</Link>
            </Button>
          </div>
          <a
            href="https://github.com/invana"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            Read the code
            <ArrowRight className="size-4" />
          </a>
        </div>
      </Band>
    </div>
  );
}
