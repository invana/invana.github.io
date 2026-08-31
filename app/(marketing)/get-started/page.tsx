import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Database,
  Github,
  Handshake,
  MessageSquare,
  PenLine,
  Search,
} from "lucide-react";
import { Button } from "@/components/dk";
import { Band, SectionHead } from "@/components/marketing/section";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { StatusChip } from "@/components/marketing/status-chip";
import { howItWorks } from "@/lib/platform";

export const metadata: Metadata = {
  title: "Get started",
  description:
    "Two ways to start with Invana: install it yourself — Apache 2.0, self-hosted, on the graph database you already run — or run a pilot with us and model your first domain together.",
};

/* The self-install path. Each line is a step someone actually performs; the
 * agent-serving line carries its build status because products.md §2 marks the
 * MCP endpoints 🔨, and the site never presents planned work as shipped. */
const installSteps = [
  {
    icon: Database,
    body: (
      <>
        Point Invana at the graph database you already run — Neo4j and Cypher
        today, the rest of the engines on the{" "}
        <Link href="/integrations" className="font-medium text-primary">
          connector SPI
        </Link>
        . Your data stays where it is; nothing is copied and nothing is hosted
        by us.
      </>
    ),
  },
  {
    icon: PenLine,
    body: (
      <>
        Invana reads that database and drafts the model for you — what a
        customer is, what an account is, how they relate. You correct it and
        publish. You never start from a blank page.
      </>
    ),
  },
  {
    icon: Search,
    body: (
      <>
        Ask in plain English and watch the answer land on the canvas — the query
        is shown before it runs, the records travel with the answer, and a
        question your model can&apos;t answer comes back unanswered rather than
        invented.
      </>
    ),
  },
  {
    icon: Bot,
    body: (
      <>
        Serve the same model to the AI agents you already run, as bounded
        context over MCP — scoped, revocable, and never able to know more than
        the person the agent acts for.
      </>
    ),
    status: "building" as const,
  },
];

/* The pilot path. Same terms as /contact — that page is the form; this is the
 * choice. Deliberately no segment or qualification language: who we pursue is
 * internal, what a partner gets is not. */
const pilotPoints = [
  {
    icon: Handshake,
    body: (
      <>
        Preview access to what is in build, and direct influence over roadmap
        sequencing — what you need next moves up.
      </>
    ),
  },
  {
    icon: PenLine,
    body: (
      <>
        We model your first domain with you. The hard part of a knowledge graph
        is deciding what things mean; you don&apos;t do that alone.
      </>
    ),
  },
  {
    icon: Bot,
    body: (
      <>
        We wire your agents to it — grounded on the governed model, with every
        answer citing its records and every action landing in one log.
      </>
    ),
  },
  {
    icon: MessageSquare,
    body: (
      <>
        In exchange we ask for honest feedback and a reference. That is the
        whole deal.
      </>
    ),
  },
];

export default function GetStartedPage() {
  return (
    <div className="relative">
      {/* continuous page rails, as on the homepage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Get started
          </p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Install it yourself, or build your first domain{" "}
            <span className="text-primary">with us.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Everything is Apache 2.0 and self-hosted, on the graph database you
            already run. Clone it and model your world this afternoon — or run a
            pilot with us and we&apos;ll do the modelling together.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The two paths                                                    */}
      {/* ---------------------------------------------------------------- */}
      <Band id="paths">
        <SectionHead eyebrow="Two ways in" title="Pick the one that fits today">
          Both end in the same place: one governed model your people explore and
          your agents use as context. Neither is hosted by us — there is no
          hosted version, and there never will be.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            {/* ---- Self-host ------------------------------------------- */}
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                On your own
              </p>
              <p className="pt-3 text-xl font-semibold">
                Install it and start building your knowledge graph
              </p>
              <div className="mt-5 border border-border bg-card px-4 py-3 font-mono text-sm text-muted-foreground">
                $ git clone https://github.com/invana/invana
              </div>

              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {installSteps.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <s.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>
                      {s.body}
                      {s.status && (
                        <StatusChip status={s.status} className="ml-2 align-middle" />
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <a
                    href="https://docs.invana.io"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BookOpen className="size-4" />
                    Getting-started guide ↗
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <a
                    href="https://github.com/invana/invana"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="size-4" />
                    Read the code ↗
                  </a>
                </Button>
              </div>

              <p className="mt-auto border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                Our public bar for launch: a stranger installs, connects a
                database, and gets a grounded answer in under ten minutes.
              </p>
            </div>

            {/* ---- Pilot ------------------------------------------------ */}
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                With us
              </p>
              <p className="pt-3 text-xl font-semibold">
                Run a pilot — we model your first domain with you
              </p>
              <div className="mt-5 border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
                A small number of pilot partners, taken on one at a time.
              </div>

              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {pilotPoints.map((p, i) => (
                  <li key={i} className="flex gap-3">
                    <p.icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{p.body}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-full">
                  <Link href="/contact">Start a pilot with us</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/pricing">See what it costs</Link>
                </Button>
              </div>

              <p className="mt-auto border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                A pilot still runs on your infrastructure. Self-hosted is the
                product decision, not a deployment option.
              </p>
            </div>
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* The path itself — same five steps either way                     */}
      {/* ---------------------------------------------------------------- */}
      <Band id="steps">
        <SectionHead
          eyebrow="What you are walking into"
          title="The same five steps, whichever way you start"
        >
          Each one carries where it actually stands. Nothing on this site is
          claimed as shipped before it is.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {howItWorks.map((s) => (
              <div
                key={s.n}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <p className="font-mono text-xs text-primary">{s.n}</p>
                <p className="pt-2 font-semibold">{s.title}</p>
                <p className="pt-2 text-sm text-muted-foreground">
                  {s.example}
                </p>
                <StatusChip status={s.status} className="mt-4 self-start" />
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* CTA                                                              */}
      {/* ---------------------------------------------------------------- */}
      <Band id="cta">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10 lg:py-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            Still deciding? Clone it first — the code is the honest version of
            every claim on this site.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            If it does what you need, you owe us nothing. If you want the domain
            modelled properly and your agents grounded on it, that is the
            conversation a pilot is for.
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
