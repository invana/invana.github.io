import type { Metadata } from "next";
import Link from "next/link";
import { Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/dk";
import { PoweredBy } from "@/components/marketing/powered-by";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { GroundedAsk } from "@/components/marketing/grounded-ask";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { StatusChip } from "@/components/marketing/status-chip";
import { Band, SectionHead } from "@/components/marketing/section";
import {
  hero,
  howItWorks,
  commitments,
  people,
  notOurs,
  startingLine,
} from "@/lib/platform";

export const metadata: Metadata = {
  // The category line's decided role is SEO/meta — never the visible lead.
  description: hero.categoryLine,
};

export default function Home() {
  return (
    <div className="relative">
      {/* continuous page rails */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* ---------------------------------------------------------------- */}
      {/* Hero — the ratified pitch (platform.md §1, one home)             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-24">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex flex-wrap gap-2">
                {hero.kickers.map((k) => (
                  <span
                    key={k}
                    className="border border-border bg-card px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    {k}
                  </span>
                ))}
              </div>

              <h1 className="mt-7 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Model knowledge graphs that humans and AI agents can{" "}
                <span className="text-primary">use.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                One governed ontology — the{" "}
                <span className="text-foreground">source of truth and facts</span>{" "}
                your people explore and your agents use as context.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/contact">Become a design partner</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link href="/platform">See what&rsquo;s built, honestly</Link>
                </Button>
                <a
                  href="https://github.com/invana"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center gap-2 self-center rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </div>

              <p className="mt-8 border-t border-border pt-5 font-mono text-sm text-muted-foreground">
                <span className="relative mr-2 inline-flex size-1.5 align-middle">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                Building in the open. Every capability on this site is marked{" "}
                <span className="text-primary">shipping</span>,{" "}
                <span className="text-warning">in build</span>, or{" "}
                <span className="text-foreground">planned</span> — nothing
                unbuilt is dressed as a product.
              </p>
            </div>

            <div>
              <GroundedAsk />
              <p className="mt-4 font-mono text-sm text-muted-foreground">
                The product in one exchange: a plain-English question, the query
                in the open, an answer with its evidence — and an honest
                &ldquo;I don&rsquo;t know.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Why model at all — the education beat for the non-technical      */}
      {/* ---------------------------------------------------------------- */}
      <Band id="why-model">
        <SectionHead
          eyebrow="Why model anything"
          title="Your most valuable data is relationships — and it's locked away"
        >
          Who owns what. What depends on what. What moved where. That knowledge
          sits in a database almost nobody can query, described nowhere except
          in people&rsquo;s heads — so every new analyst, dashboard and AI tool
          has to rediscover it.
        </SectionHead>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <p className="text-muted-foreground">
            An <span className="text-foreground font-medium">ontology</span> is
            just that knowledge written down once: what a customer is, what an
            account is, how they connect, and what the rules are. Not a diagram
            that goes stale in a wiki — the live definition every answer is
            checked against.
          </p>
          <p className="text-muted-foreground">
            Once it exists, the same map serves everyone:{" "}
            <span className="text-foreground font-medium">your people</span>{" "}
            explore it visually and question it in plain English;{" "}
            <span className="text-foreground font-medium">your AI tools</span>{" "}
            get it as governed context they cannot step outside of. One model,
            one truth, one record.
          </p>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* How it works                                                     */}
      {/* ---------------------------------------------------------------- */}
      <Band id="how">
        <SectionHead
          eyebrow="How it works"
          title="Five steps, one ontology doing all the work"
        >
          No migration project, no consultants. Connect what you run, describe
          what you know, and everything downstream inherits it.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {howItWorks.map((s) => (
              <div key={s.n} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                  <StatusChip status={s.status} />
                </div>
                <p className="pt-3 font-semibold">{s.title}</p>
                <p className="pt-2 flex-1 text-sm text-muted-foreground">{s.body}</p>
                <p className="mt-4 border-t border-border pt-3 text-sm italic text-muted-foreground">
                  {s.example}
                </p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Features — seven groups                                          */}
      {/* ---------------------------------------------------------------- */}
      <Band id="features">
        <SectionHead
          eyebrow="What's in the box"
          title="Seven capabilities, one platform"
        >
          Everything below is open source and self-hosted. Statuses are honest —
          the roadmap decides them, not the marketing.
        </SectionHead>

        <div className="mt-14">
          <FeatureShowcase />
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          The dense, status-by-status version of this list lives on{" "}
          <a href="/platform" className="font-medium text-primary">the platform page</a>.
        </p>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Governance — the second beat                                     */}
      {/* ---------------------------------------------------------------- */}
      <Band id="govern">
        <SectionHead
          eyebrow="And when AI acts"
          title="Agents you can audit"
        >
          Most organisations already run AI they can&rsquo;t fully account for.
          Invana&rsquo;s answer is structural: an AI works from the same
          governed model as your people, is scoped by it, and answers to the
          same record.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-3">
            <div className="relative flex flex-col bg-background p-6">
              <CellCorners />
              <p className="font-semibold">Never more than the person</p>
              <p className="pt-2 text-sm text-muted-foreground">
                An AI acting for someone can only see and do what that person
                could. That single rule answers most of a security review.
              </p>
            </div>
            <div className="relative flex flex-col bg-background p-6">
              <CellCorners />
              <p className="font-semibold">Approve the change, not the capability</p>
              <p className="pt-2 text-sm text-muted-foreground">
                Before anything is written, a person sees the exact change on
                the exact records — and there is a stop for everything, in one
                action.
              </p>
            </div>
            <div className="relative flex flex-col bg-background p-6">
              <CellCorners />
              <p className="font-semibold">One record for everyone</p>
              <p className="pt-2 text-sm text-muted-foreground">
                &ldquo;Show me what your AI did&rdquo; is now an auditor&rsquo;s
                question. Here it is a query — every question and action, by
                person or AI, in one exportable ledger.
              </p>
            </div>
          </FlushGrid>
        </div>
        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Nothing that makes AI safe to run is ever behind a paywall — safety is
          free, scale is paid.
        </p>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Commitments                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Band id="commitments">
        <SectionHead
          eyebrow="Four commitments"
          title="The rules Invana holds itself to"
        />
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => (
              <div key={c.title} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="pt-3 font-semibold">{c.title}</p>
                <p className="pt-2 text-sm text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Who uses it                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Band id="who">
        <SectionHead
          eyebrow="Who uses it"
          title="Four people, four first mornings"
        >
          No personas invented for a slide — these are the four jobs the
          product does today, told as the people doing them.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((p) => (
              <div key={p.name} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <span className="text-primary">{p.name}</span> · {p.role}
                </p>
                <p className="pt-3 text-sm text-muted-foreground">{p.story}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Honest build status                                              */}
      {/* ---------------------------------------------------------------- */}
      <Band id="status">
        <SectionHead
          eyebrow="Build status"
          title="Building in the open means telling you what isn't built"
        >
          Verified against the source tree, not from memory. If you are
          evaluating Invana today, evaluate the left column.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <div className="flex items-center gap-3">
                <StatusChip status="shipping" />
                <p className="font-semibold">Real today — you can run it</p>
              </div>
              <ul className="mt-5 space-y-3">
                {startingLine.real.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <div className="flex items-center gap-3">
                <StatusChip status="building" />
                <p className="font-semibold">
                  Not there yet — in the plan, not in the tree
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {startingLine.missing.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-warning" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* What Invana does not do                                          */}
      {/* ---------------------------------------------------------------- */}
      <Band id="not-ours">
        <SectionHead
          eyebrow="An honest boundary"
          title="What Invana does not do"
        >
          Stated plainly, because an honest boundary is worth more than a long
          feature list.
        </SectionHead>
        <div className="mt-10 border border-border">
          {notOurs.map((n) => (
            <div
              key={n.title}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[16rem_1fr]"
            >
              <p className="font-medium">{n.title}</p>
              <p className="text-sm text-muted-foreground">{n.why}</p>
            </div>
          ))}
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Powered by                                                       */}
      {/* ---------------------------------------------------------------- */}
      <Band>
        <SectionHead
          center
          eyebrow="Built on your stack, not ours"
          title="Invana connects to what you already run"
        />
        <div className="mt-14">
          <PoweredBy />
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                              */}
      {/* ---------------------------------------------------------------- */}
      <Band id="partner">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10 lg:py-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            If you run a graph database that is under-used — or your team is
            asking an AI questions your data should be answering — that is the
            conversation we want.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            A small number of design partners get preview access, direct
            influence over roadmap sequencing, and help modelling their first
            domain. In exchange we want honest feedback and a reference.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/contact">Talk to us about a pilot</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/opensource">Read the code</Link>
            </Button>
          </div>
          <Link
            href="/why-invana"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            How Invana differs from every neighbouring category
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Band>
    </div>
  );
}
