import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CircleDashed } from "lucide-react";
import {
  Band,
  EYEBROW,
  PageHead,
  PageRails,
  SectionHead,
} from "@/components/marketing/section";
import { StatusChip } from "@/components/marketing/status-chip";
import { StatusLegend } from "@/components/marketing/status-legend";
import { solutions, industrySweep } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";

/* NOTE: `solution.reach` (universal / needs-a-domain) is internal go-to-market
 * vocabulary and is deliberately not rendered anywhere on this page. */

/* ONE page, band anchors — the same shape as /products.
 *
 * There used to be a `/solutions/<id>` route as well: eight generated pages,
 * each carrying the same lead, a delivered-with list, a "Where it gets used"
 * industry band and a nav grid back to the other seven. Eight pages of chrome
 * around four sentences of substance. The substance now sits inline here, one
 * block per solution with `#<id>` as its address, and the industry section is
 * gone entirely (founder directive, 02-09-2026). Links that used to point at
 * `/solutions/<id>` point at `/solutions#<id>`. */

/* The count is derived, never typed. The h1 said "Nine things" and the section
 * under it said "The eight" — D24 removed *Test before you commit* and the
 * heading was never updated, so the page contradicted itself two hundred pixels
 * apart and the meta description still enumerated the removed ninth. */
const COUNT = solutions.length;
const WORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][COUNT] ?? String(COUNT);
const TITLE_WORD = `${WORD[0].toUpperCase()}${WORD.slice(1)}`;

const statusesInUse = [...new Set(solutions.map((s) => s.status))];

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: `${TITLE_WORD} things you can do with Invana — ${solutions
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
        title={`${TITLE_WORD} things you can do with one model.`}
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
          title={`${TITLE_WORD} outcomes, one governed model behind all of them`}
        >
          Every solution carries the technical name underneath it — the outcome
          is what you buy, the role is what your engineers will search for.
          Nothing here is a separate purchase: each one is the same six
          products, assembled for a different job.
        </SectionHead>

        <div className="mt-8">
          <StatusLegend only={statusesInUse} />
        </div>

        <div className="mt-12 border-t border-border">
          {solutions.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="grid scroll-mt-20 gap-6 border-b border-border py-10 lg:grid-cols-[20rem_1fr] lg:gap-14"
            >
              <div>
                <p className={EYEBROW}>{s.role}</p>
                <h3 className="mt-3 text-xl font-medium tracking-tight">
                  {s.name}
                </h3>
                <div className="mt-4">
                  <StatusChip status={s.status} />
                </div>
              </div>

              <div className="max-w-2xl">
                <p className="text-foreground">{s.body}</p>

                <ul className="mt-6 space-y-2">
                  {s.deliveredWith.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                {s.gaps && s.gaps.length > 0 && (
                  <div className="mt-6 border-l-2 border-border pl-4">
                    <p className={EYEBROW}>Not built yet</p>
                    <ul className="mt-2 space-y-2">
                      {s.gaps.map((g) => (
                        <li
                          key={g}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <CircleDashed className="mt-0.5 size-4 shrink-0" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
          Where something is not built, we say so rather than implying
          otherwise. Every capability on this site carries a marker, and nothing
          planned is presented as shipping.
        </p>
      </Band>

      {/* The industry sweep */}
      <Band id="industries">
        <SectionHead
          eyebrow="Where they get used"
          title="Sixteen industries, one question each"
        >
          The same {WORD} solutions, in the words the people who need them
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
