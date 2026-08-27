import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/dk";
import { Band, SectionHead } from "@/components/marketing/section";
import { FeatureMap, StatusLegend } from "@/components/marketing/feature-map";
import { StatusChip } from "@/components/marketing/status-chip";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { layers, journey, ecosystem, capabilities } from "@/lib/platform";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The whole capability surface — four layers, every feature marked shipping, in build, planned or deliberately out of scope.",
};

const shipping = capabilities.filter((c) => c.status === "shipping").length;

export default function PlatformPage() {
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
            The platform
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl">
            The whole surface, not a curated shortlist.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Every capability Invana has or intends to have, with an honest
            marker on each. Read the status as a promise about honesty, not
            about scope:{" "}
            <span className="text-foreground">nothing here is cut, only sequenced</span>{" "}
            — except the four things we will never build, which are marked too.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary">
              {shipping} capabilities work today
            </span>
            <Link
              href="/why-invana"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              How this compares to the rest of the landscape
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The four layers, in full */}
      <Band id="layers">
        <SectionHead eyebrow="The stack" title="Four layers, and where the rest of the market stops">
          Your data stays in the database you already run. Everything above it
          is the part nobody has open-sourced together.
        </SectionHead>
        <div className="mt-10 border border-border">
          {layers.map((l) => (
            <article
              key={l.id}
              className="grid gap-x-8 gap-y-4 border-b border-border p-5 last:border-b-0 lg:grid-cols-[7rem_1fr_1fr] lg:p-6"
            >
              <header>
                <p className="font-mono text-sm text-primary">{l.code}</p>
                <p className="mt-1 font-medium">{l.name}</p>
              </header>
              <div>
                <p className="font-medium">{l.short}</p>
                <p className="mt-2 text-sm text-muted-foreground">{l.body}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Where others stop
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {l.othersStop}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Band>

      {/* The full map */}
      <Band id="features">
        <SectionHead eyebrow="Capability map" title="Every feature, status by status">
          Grouped by layer, then by surface and platform. The status key:
        </SectionHead>
        <div className="mt-8">
          <StatusLegend />
        </div>
        <div className="mt-10">
          <FeatureMap />
        </div>
        <p className="mt-6 max-w-3xl text-muted-foreground">
          <span className="text-foreground">
            Nothing on the &ldquo;not planned&rdquo; list is a gap.
          </span>{" "}
          Orchestration, ETL, dashboards and database hosting are done well by
          others, and every hour spent there is an hour not spent on the four
          things nobody else is doing: modelling a domain, bounding the context,
          accounting for the decision, and packaging the whole thing so someone
          else can install it.
        </p>
      </Band>

      {/* The journey */}
      <Band id="journey">
        <SectionHead eyebrow="How it works" title="From clone to governed answer">
          A real sequence, in the order you would actually do it. Each step is a
          gate we hold ourselves to — including the clock.
        </SectionHead>
        <div className="mt-10 border border-border">
          {journey.map((s) => (
            <div
              key={s.step}
              className="grid gap-x-8 gap-y-2 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[4rem_14rem_1fr_9rem] lg:items-baseline"
            >
              <p className="font-mono text-sm text-muted-foreground">{s.step}</p>
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.body}</p>
              <p className="lg:text-right">
                <StatusChip status={s.status} />
              </p>
            </div>
          ))}
        </div>
      </Band>

      {/* Ecosystem */}
      <Band id="ecosystem">
        <SectionHead
          eyebrow="Ecosystem"
          title="We consume what is below us, and are consumed by what is above"
        >
          Invana is a seam, not a suite. It plugs into your infrastructure
          downward, and into everyone&apos;s agents upward.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            <div className="relative bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                What Invana plugs into
              </p>
              <ul className="mt-5 space-y-4">
                {ecosystem.consumes.map((e) => (
                  <li key={e.title}>
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-muted-foreground">{e.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                What plugs into Invana
              </p>
              <ul className="mt-5 space-y-4">
                {ecosystem.consumed.map((e) => (
                  <li key={e.title}>
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-muted-foreground">{e.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FlushGrid>
        </div>
      </Band>

      <Band>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/contact">Become a design partner</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </Band>
    </div>
  );
}
