import type { Metadata } from "next";
import Link from "next/link";
import { Github, ArrowRight, Radio, ShieldCheck, ListChecks, BellRing } from "lucide-react";
import { Button } from "@/components/dk";
import { PoweredBy } from "@/components/marketing/powered-by";
import { LayersTabs } from "@/components/marketing/layers-tabs";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { DecisionLedger } from "@/components/marketing/decision-ledger";
import { StatusChip } from "@/components/marketing/status-chip";
import { Band, SectionHead } from "@/components/marketing/section";
import {
  coordinates,
  currents,
  evidence,
  personas,
  startingLine,
  useCases,
} from "@/lib/platform";

/* The standalone recorder-and-gate that ships ahead of the platform. Framing is
 * mechanism-first by decision: never lead with firewall, HITL or audit trail. */
const gatehouse = [
  {
    icon: Radio,
    step: "01",
    title: "Zero rewrite",
    body: "A forward proxy that imports your existing client config and passes through everything it does not need to understand. stdio and HTTP transports.",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Every call, kept",
    body: "Each tool call and its result written to a ledger. SQLite by default, Postgres when you outgrow it.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Allow, deny, or ask",
    body: "Simple matchers per server, per tool, per pattern. No policy language to learn on day one.",
  },
  {
    icon: BellRing,
    step: "04",
    title: "Tap to approve",
    body: "A push to your phone, the call and its arguments in front of you, approve or reject. Either way it lands in the ledger.",
  },
];

export const metadata: Metadata = {
  description:
    "Open-source, self-hosted governance for AI agents: bring your own graph database, serve bounded context over MCP, and keep every decision auditable, gated and reversible.",
};

const kickers = [
  "Open source",
  "Self-hosted",
  "MCP-native",
  "Bring your own graph DB",
  "No SaaS",
];

export default function Home() {
  return (
    <div className="relative">
      {/* continuous page rails */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-24">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex flex-wrap gap-2">
                {kickers.map((k) => (
                  <span
                    key={k}
                    className="border border-border bg-card px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-muted-foreground"
                  >
                    {k}
                  </span>
                ))}
              </div>

              <h1 className="mt-7 text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl">
                Agents you can audit.
                <br />
                Knowledge they can{" "}
                <span className="text-primary">trust.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                Invana is the open-source, self-hosted layer between your data
                and everyone&apos;s agents. It turns the graph databases you
                already run into{" "}
                <span className="text-foreground">
                  governed knowledge domains agents can reason over
                </span>{" "}
                — and turns agent behaviour into decisions you can audit, gate,
                and reverse.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/contact">Become a design partner</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <Link href="/platform">See the full feature map</Link>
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
                Building in the open. Nothing here is a promise dressed as a
                product — every capability is marked{" "}
                <span className="text-primary">shipping</span>,{" "}
                <span className="text-warning">in build</span>, or{" "}
                <span className="text-foreground">planned</span>.
              </p>
            </div>

            <div>
              <DecisionLedger />
              <p className="mt-4 font-mono text-sm text-muted-foreground">
                The product in one screen: bounded context in, receipts out.
                Nothing leaves your infrastructure — not the graph, not the
                trace, not the ledger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* The wall                                                         */}
      {/* ---------------------------------------------------------------- */}
      <Band id="wall">
        <SectionHead
          eyebrow="The wall"
          title={
            <>
              Everyone is piloting agents.
              <br className="hidden sm:block" /> Almost nobody gets them to
              production.
            </>
          }
        >
          The blocker is not model capability. It is that nobody can explain,
          audit or control what an agent actually did — and no compliance
          function signs off on a system that cannot show its work.
        </SectionHead>

        <div className="mt-12">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {evidence.map((e) => (
              <div
                key={e.label}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <p
                  className={`text-3xl font-bold tracking-tight ${
                    e.warn ? "text-warning" : "text-foreground"
                  }`}
                >
                  {e.figure}
                </p>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">
                  {e.label}
                </p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {e.source}
                </p>
              </div>
            ))}
          </FlushGrid>
        </div>

        <div className="mt-px">
          <FlushGrid>
            {currents.map((c) => (
              <div
                key={c.title}
                className="relative flex flex-col bg-background p-6 lg:p-8"
              >
                <CellCorners />
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {c.tag}
                </p>
                <p className="pt-3 font-semibold">{c.title}</p>
                <p className="pt-2 text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>

        <blockquote className="mt-12 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
          <p className="max-w-3xl text-lg">
            Retrieval tools give an agent recall. Observability tools give you a
            log. Neither gives you a{" "}
            <span className="font-semibold">decision</span> — a record of what
            was asked, on what evidence, under which policy, approved by whom.
          </p>
        </blockquote>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Four layers                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section
        id="layers"
        className="relative scroll-mt-20 border-t border-dashed border-border"
      >
        <div className="mx-auto max-w-6xl px-6 pt-20 sm:pt-24">
          <SectionHead
            eyebrow="The stack"
            title="Four layers. Yours stays yours."
          >
            Model your knowledge as graphs. Bind it into bounded context. Build
            and deploy agents on it. Govern every decision they make. The
            database stays where it is — Invana never hosts your data.
          </SectionHead>
        </div>
        <div className="mx-auto mt-12 max-w-6xl">
          <LayersTabs />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="max-w-3xl text-muted-foreground">
            <span className="text-foreground">
              One rule holds the stack together:
            </span>{" "}
            every capability ships with both a human surface (Studio) and a
            machine surface (API, MCP, CLI). If a person can do it in the
            browser, an agent can do it over MCP — under the same policy, into
            the same ledger.
          </p>
          <Link
            href="/platform"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            The full capability map, status by status
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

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
      {/* Gatehouse                                                        */}
      {/* ---------------------------------------------------------------- */}
      <Band id="gatehouse">
        <SectionHead
          eyebrow="Ships first"
          title="A self-hosted flight recorder for your AI agents"
        >
          You do not have to adopt a platform to get the governance. Point any
          MCP client at it and it mounts the servers you already use — every
          tool call recorded, and the ones that matter held for your approval.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {gatehouse.map((g) => (
              <div
                key={g.title}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <div className="flex items-center gap-3">
                  <g.icon className="size-5 text-primary" />
                  <span className="font-mono text-xs text-muted-foreground">
                    {g.step}
                  </span>
                </div>
                <p className="pt-3 font-semibold">{g.title}</p>
                <p className="pt-2 text-sm text-muted-foreground">{g.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="font-semibold">What you see the next morning</p>
            <p className="mt-2 text-muted-foreground">
              A timeline and a daily digest: what your agents did, what they
              touched, and what they were stopped from doing. The thing you
              actually open every day — not a dashboard you configure once and
              forget.
            </p>
          </div>
          <div>
            <p className="font-semibold">Why it is a separate product</p>
            <p className="mt-2 text-muted-foreground">
              Governance should not require a knowledge-graph project first.
              This is the smallest useful piece of the Decisions layer, shipped
              standalone — and when you outgrow it, the same ledger and the same
              approval machinery are what the platform is built on.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Launches ahead of the platform · Name under final review
            </p>
          </div>
        </div>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Differentiation summary                                          */}
      {/* ---------------------------------------------------------------- */}
      <Band id="different">
        <SectionHead
          eyebrow="Why Invana"
          title="Four coordinates nobody else holds together"
        >
          The AI landscape has good products in every band. Invana is not a
          better version of any of them — it occupies the seam between two of
          them that nobody else holds: the governed handoff from data to agents.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {coordinates.map((c, i) => (
              <div
                key={c.title}
                className="relative flex flex-col bg-background p-6"
              >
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

        <Link
          href="/why-invana"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          How we compare to every neighbouring category
          <ArrowRight className="size-4" />
        </Link>
      </Band>

      {/* ---------------------------------------------------------------- */}
      {/* Who it's for                                                     */}
      {/* ---------------------------------------------------------------- */}
      <Band id="who">
        <SectionHead
          eyebrow="Who this is for"
          title="Four people, four different first sentences"
        >
          If none of these is you, Invana probably is not yet.
        </SectionHead>

        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {personas.map((p) => (
              <div
                key={p.code}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <span className="text-primary">{p.code}</span> · {p.role}
                </p>
                <p className="pt-3 font-semibold">&ldquo;{p.quote}&rdquo;</p>
                <p className="pt-2 text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>

        <div className="mt-12">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Where it earns its place first
          </p>
          <div className="mt-5 border border-border">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="grid gap-x-8 gap-y-2 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[18rem_14rem_1fr] lg:items-baseline"
              >
                <p className="font-medium">
                  {u.title}
                  {u.note && (
                    <span className="block font-mono text-xs font-normal text-muted-foreground">
                      {u.note}
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted-foreground">{u.buyer}</p>
                <p className="text-sm">{u.question}</p>
              </div>
            ))}
          </div>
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
            If you run a graph database that is under-used, or you have agents
            stuck in pilot because nobody can explain what they did — that is
            the conversation we want.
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
        </div>
      </Band>
    </div>
  );
}
