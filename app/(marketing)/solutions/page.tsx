import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Band,
  PageHead,
  PageRails,
  SectionHead,
} from "@/components/marketing/section";
import { StatusChip } from "@/components/marketing/status-chip";
import { StatusLegend } from "@/components/marketing/status-legend";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { solutions, industrySweep } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";

/* NOTE: `solution.reach` (universal / needs-a-domain) is internal go-to-market
 * vocabulary and is deliberately not rendered anywhere on this page. */

/* The count is derived, never typed. The h1 said "Nine things" and the section
 * under it said "The eight" — D24 removed *Test before you commit* and the
 * heading was never updated, so the page contradicted itself two hundred pixels
 * apart and the meta description still enumerated the removed ninth. */
const COUNT = solutions.length;
const WORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][COUNT] ?? String(COUNT);

const statusesInUse = [...new Set(solutions.map((s) => s.status))];

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: `${WORD[0].toUpperCase()}${WORD.slice(1)} things you can do with Invana — ${solutions
    .map((s) => s.name.toLowerCase())
    .join(", ")}.`,
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Solutions"
        title={`${WORD[0].toUpperCase()}${WORD.slice(1)} things you can do with one model.`}
        lead={
          <>
            Products are what you open. These are what you can{" "}
            <span className="text-foreground">do</span> — each one delivered by
            the same governed model, and each one serving a person and an agent
            from it.
          </>
        }
      >
        <div className="mt-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            The products these are built from
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHead>

      {/* The eight */}
      <Band id="solutions">
        <SectionHead
          eyebrow="What you can do"
          title="Eight outcomes, one governed model behind all of them"
        >
          Every solution carries the technical name underneath it — the outcome
          is what you buy, the role is what your engineers will search for.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid fillers={0}>
            {solutions.map((s) => (
              <Link
                key={s.id}
                href={`/solutions/${s.id}`}
                className="group relative flex flex-col bg-background p-6 transition-colors hover:bg-secondary/40"
              >
                <CellCorners />
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {s.role}
                  </span>
                  <StatusChip status={s.status} />
                </div>
                <h3 className="mt-3 text-lg font-medium tracking-tight">
                  {s.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-foreground">{s.line}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  Read more <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </FlushGrid>
        </div>
        <div className="mt-8">
          {/* Only the statuses actually on the shelf. The legend used to print a
              "Not planned" key for a list on which no solution is ever
              "Not planned". */}
          <StatusLegend only={statusesInUse} />
        </div>
      </Band>

      {/* The industry sweep */}
      <Band id="industries">
        <SectionHead
          eyebrow="Where they get used"
          title="Sixteen industries, one question each"
        >
          The same eight solutions, in the words the people who need them
          actually use. Every one of these questions is about how things are
          connected — which is why they all come back to one model.
        </SectionHead>
        <div className="mt-10 border border-border">
          {industrySweep.map((row) => (
            <div
              key={row.industry}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[18rem_1fr] lg:items-baseline"
            >
              <p className="font-medium">{row.industry}</p>
              {/* Capped: at the full 1224px rail this cell was running to about
                  130 characters a line, roughly double a comfortable measure. */}
              <p className="max-w-2xl text-sm text-foreground">
                “{row.question}”
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Industries are where these land, not solutions in themselves — and
          they are direction rather than a customer list until there are
          deployments to name.
        </p>
      </Band>
    </div>
  );
}
