import type { Metadata } from "next";
import Link from "next/link";
import { Github, ArrowRight, BookOpen, GitFork, MessageSquare } from "lucide-react";
import { Button } from "@/components/dk";
import { PoweredBy } from "@/components/marketing/powered-by";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { ConnectServe } from "@/components/marketing/connect-serve";
import { StatusChip } from "@/components/marketing/status-chip";
import { Band, SectionHead } from "@/components/marketing/section";
import {
  hero,
  howItWorks,
  whyModel,
  whyModelQuestions,
} from "@/lib/platform";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // `metaDescription` is SEO/meta only — never the visible lead. No `title`:
  // the root default (`hero.titleTag`) is this page's title, and passing it
  // again would render "Invana — … — Invana" through the template.
  description: hero.metaDescription,
  path: "/",
});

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
      {/* Full page, 02-09-2026 (founder): "Why model anything" was showing   */}
      {/* in the landing view. The hero now takes the first screen — min-h is */}
      {/* the viewport minus the h-14 sticky header, in `svh` not `vh` so a   */}
      {/* phone's collapsing URL bar cannot pull the next band into the fold. */}
      {/* It is a MINIMUM, never a cap: on phones and tablets the stacked     */}
      {/* column is taller than one screen and simply flows. Anything added   */}
      {/* to this hero comes out of the fold — check 1280x720 before you do.  */}
      {/* No scroll cue at the foot — one was drafted and cut the same night  */}
      {/* (founder, 02-09-2026, "this is not needed"). Don't reintroduce it.   */}
      {/* Centred, 03-09-2026 (founder): the GroundedAsk panel came out of the  */}
      {/* hero and the copy plus the two CTAs now sit centred as one column,  */}
      {/* the buttons in a row. The panel component still exists — its `Ont`  */}
      {/* chips feed the feature showcase — but the hero no longer renders it. */}
      {/* Same night the ConnectServe diagram was tried under the buttons and */}
      {/* moved back to the why-model band — a product image will take that   */}
      {/* slot later (founder, 03-09-2026). Leave the space under the CTAs.   */}
      <section className="relative flex min-h-[calc(100svh-3.5rem)] items-center">
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:py-12 lg:[@media(max-height:820px)]:py-6">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* The three kickers (`hero.kickers`) are hidden here since
                03-09-2026 (founder) — the h1 opens the fold on its own. The
                data stays in lib/platform.ts for the other surfaces. */}

            {/* Wording is `hero.tagline`; the split is presentation only.
                Accent on "ontology-governed" — the differentiating half. */}
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              An <span className="text-primary">ontology-governed</span>{" "}
              operating system for humans and AI agents.
            </h1>

            {/* Wording is `hero.description`; the split is presentation only
                — one raised phrase, since the h1 above already carries an
                accent. Revised 02-09-2026 (final): "open-source" modifies
                "platform", not "knowledge graphs" — the graphs are the
                customer's. "on your own infrastructure" and "answer by
                answer" were traded for the two verbs; the opening article came
                off so it does not echo the h1's "An". */}
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Open-source platform to model and build knowledge graphs your AI
              agents use as{" "}
              <span className="text-foreground">grounded context</span> and
              your people can audit.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                {/* /get-started became a page on 31-08-2026 (founder
                    directive) — the hero CTA and the header CTA go to the
                    same place, not to a band further down this page. */}
                <Link href="/get-started">Get started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/platform">Explore the platform</Link>
              </Button>
            </div>
          </div>

          {/* Product image — PLACEHOLDER (founder, 03-09-2026: "i will add
              product image later"). A 16:9 frame in the site's flat card
              style so the fold is laid out before the screenshot exists.
              Swap the inner block for the real image; keep the frame. */}
          <div className="mx-auto mt-12 w-full max-w-5xl sm:mt-16">
            <div
              aria-hidden
              className="relative flex aspect-video w-full items-center justify-center border border-border bg-card"
            >
              <CellCorners />
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <span className="border border-dashed border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
                  Product image
                </span>
                <span className="text-xs">Screenshot coming here</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Why model anything — the education beat                          */}
      {/* ---------------------------------------------------------------- */}
      <Band id="why-model">
        {/* Centred (founder, 03-09-2026), to match the hero above it. The
            three cells below stay a flush grid — they are the one element in
            the band that reads left-to-right by design. */}
        <SectionHead
          center
          eyebrow="Why model anything"
          title="The relationships your agents don't have to rediscover every time."
          subtitle="An ontology: the things in your data, and how they connect."
        />

        {/* The questions as chips, the consequence in one line — the standfirst
            was five clauses and read as a wall (founder, 02-09-2026).
            "Spread across the systems you run" is where the multi-source idea
            lives: it describes the reader's world, so it needs no connector
            claim behind it — multi-database domains is 🔭 and app connectors
            are 🔜. The tail avoids "rediscover"; the h2 above owns that word. */}
        <div className="mt-6 text-center">
          <ul className="flex flex-wrap justify-center gap-2">
            {whyModelQuestions.map((q) => (
              <li
                key={q}
                className="border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
              >
                {q}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Spread across the systems you run — part of it behind a query
            language, the rest in someone&rsquo;s head. Every analyst, dashboard
            and AI tool starts from scratch.
          </p>
        </div>

        {/* The picture the section argues for: sources in, one board, consumers
            out. Drafted and signed off in the company repo, 31-08-2026. */}
        <div className="mt-10">
          <ConnectServe />
        </div>

        {/* Three cells, not two paragraphs (founder, 02-09-2026) — the band
            has to be readable at a glance, and prose under a diagram is the
            first thing a scanning reader skips. */}
        <div className="mt-12">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-3">
            {whyModel.map((c) => (
              <div
                key={c.title}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <p className="font-semibold">{c.title}</p>
                <p className="pt-2 text-sm text-foreground">{c.body}</p>
              </div>
            ))}
          </FlushGrid>
          <p className="mt-6 text-center text-lg font-medium">
            One model, one truth, one record.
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
          subtitle="You don't draw the model on a blank page. Your systems already hold most of it."
        >
          {/* The import beat (founder, 02-09-2026): most of the modelling is
              already done inside the customer's systems — that is the honest
              answer to "how", and it is what makes the five steps small. */}
          Your CRM knows what a customer is. Your tracker knows what a ticket
          is. Neither can see the other. Point Invana at a database you already
          run and it drafts the first model from what is there — no migration
          project, no consultants.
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
          Building in the open. Every capability on this site is marked{" "}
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

        {/* The pay-off the five steps add up to. Says knowledge graph once —
            the ontology is the model, the graph is that model with your data
            in it — and lands the founder's "second brain" in plain English. */}
        <p className="mt-8 max-w-2xl text-foreground">
          Five steps in, the map is filled with your data: a{" "}
          <span className="font-medium">knowledge graph</span> — a second brain
          for your operations, and the thing every answer after it is checked
          against.
        </p>

        <Link
          href="/platform"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          Every capability, with its honest status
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
