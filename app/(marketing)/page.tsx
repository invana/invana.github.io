import type { Metadata } from "next";
import Link from "next/link";
import { Github, ArrowRight, BookOpen, GitFork, MessageSquare } from "lucide-react";
import { Button } from "@/components/dk";
import { PoweredBy } from "@/components/marketing/powered-by";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { GroundedAsk } from "@/components/marketing/grounded-ask";
import { ConnectServe } from "@/components/marketing/connect-serve";
import { StatusChip } from "@/components/marketing/status-chip";
import { Band, SectionHead } from "@/components/marketing/section";
import { hero, howItWorks } from "@/lib/platform";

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
      {/* Hero — the ratified pitch (products.md §1, one home)             */}
      {/*                                                                  */}
      {/* Trimmed 01-09-2026. It was carrying six jobs above the fold:     */}
      {/* three kickers, the h1, the subhead, THREE calls to action, a     */}
      {/* four-line pulsing honesty note, and the four-card panel. The     */}
      {/* GitHub button duplicated the one already in the header; the      */}
      {/* caption under the panel re-narrated the panel; and the honesty   */}
      {/* note now sits with the how-it-works chips, which is where a      */}
      {/* reader first meets a status marker and can act on knowing.       */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-24">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex flex-wrap gap-2">
                {hero.kickers.map((k) => (
                  <span
                    key={k}
                    className="border border-border bg-card px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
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
                <Button asChild size="lg">
                  {/* /get-started became a page on 31-08-2026 (founder
                      directive) — the hero CTA and the header CTA go to the
                      same place, not to a band further down this page. */}
                  <Link href="/get-started">Get started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/products">Explore the products</Link>
                </Button>
              </div>
            </div>

            <div>
              <GroundedAsk />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Why model anything — the education beat                          */}
      {/* ---------------------------------------------------------------- */}
      <Band id="why-model">
        <SectionHead
          eyebrow="Why model anything"
          title="Connect your data. Name the things in it and how they relate."
        >
          Who owns what. What depends on what. What moved where. That knowledge
          sits in a database almost nobody can query, and in people&rsquo;s
          heads — so every analyst, dashboard and AI tool has to rediscover it.
        </SectionHead>

        {/* The picture the section argues for: sources in, one board, consumers
            out. Drafted and signed off in the company repo, 31-08-2026. */}
        <div className="mt-10">
          <ConnectServe />
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <p className="text-foreground">
            An <span className="font-medium">ontology</span> is just that
            knowledge written down once: what a customer is, what an account is,
            how they connect, and what the rules are. Not a diagram that goes
            stale in a wiki — the live definition every answer is checked
            against.
          </p>
          <p className="text-foreground">
            Once it exists, the same map serves everyone:{" "}
            <span className="font-medium">your people</span> explore it visually
            and question it in plain English;{" "}
            <span className="font-medium">your AI tools</span> get it as
            governed context they cannot step outside of. One model, one truth,
            one record.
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

        {/* The honesty note. It lives here rather than in the hero because this
            is where a reader meets their first status chip and the sentence
            becomes actionable instead of decorative. Said once — the same
            promise was previously made three times on this page. */}
        <p className="mt-6 max-w-2xl border-l-2 border-primary pl-4 text-sm text-muted-foreground">
          <span className="relative mr-2 inline-flex size-1.5 align-middle">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          Building in the open. Every feature on this site is marked{" "}
          <span className="text-primary">shipping</span>,{" "}
          <span className="text-warning">in build</span>, or{" "}
          <span className="text-foreground">planned</span> — nothing unbuilt is
          dressed as a product.
        </p>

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
                <p className="pt-2 flex-1 text-sm text-foreground">{s.body}</p>
                <p className="mt-4 border-t border-border pt-3 text-sm italic text-muted-foreground">
                  {s.example}
                </p>
              </div>
            ))}
          </FlushGrid>
        </div>

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          Every feature, with its honest status
          <ArrowRight className="size-4" />
        </Link>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Open source — as a user, as a contributor                        */}
      {/* The "Get started" name moved to /get-started (31-08-2026); this   */}
      {/* band is the open-source half — using it and contributing to it.   */}
      {/* ---------------------------------------------------------------- */}
      <Band id="open-source">
        <SectionHead
          eyebrow="Open source"
          title="Run it on your machine, or build it with us"
        >
          Everything is Apache 2.0 and self-hosted — the same two links serve
          the person evaluating and the person contributing.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            {/* As a user */}
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Use it
              </p>
              <p className="pt-3 text-xl font-semibold">
                Connect your graph, model it, ask it
              </p>
              <div className="mt-5 border border-border bg-card px-4 py-3 font-mono text-sm text-muted-foreground">
                $ git clone https://github.com/invana/invana
              </div>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-foreground">
                <li className="flex gap-3">
                  <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Follow the{" "}
                    <a
                      href="https://docs.invana.io"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary"
                    >
                      getting-started guide
                    </a>{" "}
                    — bind a database, draft your first model, ask your first
                    question.
                  </span>
                </li>
                <li className="flex gap-3">
                  <MessageSquare className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Stuck or curious? Open a discussion on GitHub — questions
                    are contributions too.
                  </span>
                </li>
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                Our public bar for launch: a stranger installs, connects a
                database, and gets a grounded answer in under ten minutes.
              </p>
            </div>

            {/* As a contributor */}
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Build it with us
              </p>
              <p className="pt-3 text-xl font-semibold">
                Open source is the front door, not a mirror
              </p>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-foreground">
                <li className="flex gap-3">
                  <Github className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <a href="https://github.com/invana/invana" target="_blank" rel="noreferrer" className="font-medium text-primary">
                      Star and read the code
                    </a>{" "}
                    — the engine, Studio and connectors live in one monorepo;
                    the canvas and design system are libraries you can use in
                    your own projects.
                  </span>
                </li>
                <li className="flex gap-3">
                  <GitFork className="mt-0.5 size-4 shrink-0 text-primary" />
                  {/* Was "DCO sign-off — no CLA, and nothing you contribute ever
                      moves behind a paywall" until 01-09-2026. Both halves were
                      promises about the company's future rather than the
                      product's behaviour (D27). Contribution terms are deferred
                      (D29), so this bullet deliberately names NO mechanism —
                      neither DCO nor CLA — and links the repo instead, where the
                      terms can change without a site deploy. Do not restore
                      either claim, and do not name a mechanism here. */}
                  <span>
                    Open an issue or a pull request — the contribution terms
                    live in{" "}
                    <a
                      href="https://github.com/invana/invana/blob/main/CONTRIBUTING.md"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary"
                    >
                      CONTRIBUTING.md
                    </a>
                    , and everything you contribute ships in the open-source
                    edition under Apache 2.0.
                  </span>
                </li>
                <li className="flex gap-3">
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Start with a connector: the graph-database adapters are the
                    best-scoped first contribution —{" "}
                    <a
                      href="https://github.com/invana"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-primary"
                    >
                      see the repos
                    </a>
                    .
                  </span>
                </li>
              </ul>
              {/* The second copy of the "every capability is marked" promise
                  used to sit here. One statement of it, in the how-it-works
                  band, is a differentiator; three on one page reads as anxiety. */}
            </div>
          </FlushGrid>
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
              <Link href="/why-invana">Why Invana, honestly</Link>
            </Button>
          </div>
        </div>
      </Band>
    </div>
  );
}
