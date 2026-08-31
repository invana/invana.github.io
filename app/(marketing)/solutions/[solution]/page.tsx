import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, CircleDashed } from "lucide-react";
import { Band, SectionHead } from "@/components/marketing/section";
import { StatusChip } from "@/components/marketing/status-chip";
import { CellCorners } from "@/components/marketing/flush-grid";
import { solutions } from "@/lib/solutions";

/* NOTE: `solution.reach` is internal go-to-market vocabulary — never render it. */

export function generateStaticParams() {
  return solutions.map((s) => ({ solution: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ solution: string }>;
}): Promise<Metadata> {
  const { solution } = await params;
  const s = solutions.find((x) => x.id === solution);
  if (!s) return {};
  return {
    // Outcome name sells; the technical role is what engineers search for —
    // so the role carries the SEO title and the heading stays the outcome.
    title: `${s.name} — ${s.role}`,
    description: s.line,
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ solution: string }>;
}) {
  const { solution } = await params;
  const s = solutions.find((x) => x.id === solution);
  if (!s) notFound();

  const others = solutions.filter((x) => x.id !== s.id);

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {s.role}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl">
            {s.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {s.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StatusChip status={s.status} />
          </div>
        </div>
      </section>

      {/* Delivered with */}
      <Band id="delivered-with">
        <SectionHead
          eyebrow="How it is delivered"
          title="The products and features behind it"
        >
          Nothing here is a separate purchase. Every solution is the same
          platform, assembled for a different job.
        </SectionHead>
        <ul className="mt-10 border border-border">
          {s.deliveredWith.map((d) => (
            <li
              key={d}
              className="flex items-start gap-3 border-b border-border px-5 py-4 last:border-b-0"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-sm">{d}</span>
            </li>
          ))}
        </ul>

        {s.gaps && s.gaps.length > 0 && (
          <div className="relative mt-8 border border-border bg-secondary/30 p-6">
            <CellCorners />
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Not built yet
            </p>
            <ul className="mt-3 space-y-2">
              {s.gaps.map((g) => (
                <li key={g} className="flex items-start gap-3 text-sm">
                  <CircleDashed className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              We say so rather than implying otherwise. Every capability on this
              site carries a marker, and nothing planned is presented as
              shipping.
            </p>
          </div>
        )}
      </Band>

      {/* Who asks for it */}
      <Band id="industries">
        <SectionHead eyebrow="Where it gets used" title="Who asks this question">
          These are the places the question comes up most often. Direction
          rather than a customer list — we name deployments only once there are
          deployments to name.
        </SectionHead>
        <div className="mt-8 flex flex-wrap gap-2">
          {s.industries.map((i) => (
            <span
              key={i}
              className="border border-border px-3 py-1.5 text-sm text-muted-foreground"
            >
              {i}
            </span>
          ))}
        </div>
      </Band>

      {/* The rest of the shelf */}
      <Band id="more">
        <SectionHead eyebrow="The rest" title="The other eight" />
        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`/solutions/${o.id}`}
              className="bg-background p-5 transition-colors hover:bg-secondary/40"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {o.role}
              </p>
              <p className="mt-2 font-medium">{o.name}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-6">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            All eight solutions <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            The products behind them <ArrowRight className="size-4" />
          </Link>
        </div>
      </Band>
    </div>
  );
}
