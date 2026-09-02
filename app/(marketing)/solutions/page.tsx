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
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { solutions } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";

/* NOTE: `solution.reach` (universal / needs-a-domain) is internal go-to-market
 * vocabulary and is deliberately not rendered anywhere on this page. */

/* ONE page, band anchors — the same shape as /platform.
 *
 * There used to be a `/solutions/<id>` route as well: eight generated pages,
 * each carrying the same lead, a delivered-with list, a "Where it gets used"
 * industry band and a nav grid back to the other seven. Eight pages of chrome
 * around four sentences of substance. The substance now sits inline here, one
 * block per solution with `#<id>` as its address, and the industry section is
 * gone entirely (founder directive, 02-09-2026). Links that used to point at
 * `/solutions/<id>` point at `/solutions#<id>`.
 *
 * REDRAWN 02-09-2026 (founder: *"looks like a lot of text… use pointers, or
 * boxes… two column design or something clean to reduce paragraphs"*). What
 * changed, and why each move was the one available:
 *
 *  - Eight full-width rows became a two-column flush grid of boxes — the same
 *    `FlushGrid` / `CellCorners` cell /platform already uses for the six
 *    features, so the two header menus now look like siblings. Halves the
 *    column height and gives every solution a visible edge.
 *  - The card leads with `solution.line` — one sentence, verb-first, already
 *    written for exactly this job — instead of `solution.body`, four sentences
 *    stacked eight times over. That was ~440 words of unbroken paragraph, which
 *    is what the page was being read as.
 *  - `body` is NOT deleted: it is folded into a native `<details>` at the foot
 *    of each card ("The longer version"). Disclosure rather than removal keeps
 *    the copy in the DOM for search engines and for the reader who wants it,
 *    and costs nothing at rest. Same idiom as the contact form's optional
 *    block — native element, no JavaScript, closed by default.
 *  - `deliveredWith` reads "Feature — what it does"; the feature half is now
 *    split out and set in the foreground so the list scans as pointers rather
 *    than as five more sentences.
 *  - Every standfirst on the page was cut to one sentence.
 *
 * The sixteen-industry sweep — "Sixteen industries, one question each" — was
 * redrawn into that same grid and then **removed from the site entirely**
 * later the same day (founder: *"we need the industries in the current repo,
 * but not in the website"*). It lives in `company/mvp/08-2026.2/solutions.md`
 * §4, which is where it was always derived; the site keeps only what it
 * derives from it — the six sectors /about states as direction
 * (`domainsWeAreHeadingFor`). */

/* The count is derived, never typed. The h1 said "Nine things" and the section
 * under it said "The eight" — D24 removed *Test before you commit* and the
 * heading was never updated, so the page contradicted itself two hundred pixels
 * apart and the meta description still enumerated the removed ninth. */
const COUNT = solutions.length;
const WORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][COUNT] ?? String(COUNT);
const TITLE_WORD = `${WORD[0].toUpperCase()}${WORD.slice(1)}`;

const statusesInUse = [...new Set(solutions.map((s) => s.status))];

/** `deliveredWith` entries are written "Feature — what it does". Split on the
 * FIRST em dash only: several tails carry their own punctuation (`Governance —
 * grants: domain → type → …`), and splitting on all of them would strand half
 * the line. An entry without one degrades to a plain bullet. */
function splitDelivered(entry: string): [string, string] {
  const at = entry.indexOf(" — ");
  return at === -1
    ? [entry, ""]
    : [entry.slice(0, at), entry.slice(at + 3)];
}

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
            The platform is what you open. These are what you can{" "}
            <span className="text-foreground">do</span> — each one delivered by
            the same governed model.
          </>
        }
      >
        <div className="mt-8">
          <Link
            href="/platform"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            The platform these are built from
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
          Nothing here is a separate purchase: each one is the same six
          features, assembled for a different job.
        </SectionHead>

        <div className="mt-8">
          <StatusLegend only={statusesInUse} />
        </div>

        {/* Eight cells over two columns divides evenly — no fillers. */}
        <div className="mt-12">
          <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
            {solutions.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="relative flex scroll-mt-24 flex-col bg-background p-6 lg:p-8"
              >
                <CellCorners />

                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className={EYEBROW}>{s.role}</p>
                    <h3 className="mt-2 text-xl font-medium tracking-tight">
                      {s.name}
                    </h3>
                  </div>
                  <StatusChip status={s.status} className="mt-0.5" />
                </div>

                <p className="mt-4 text-foreground">{s.line}</p>

                {/* flex-1 on the list, so cards of unequal length still line
                    their disclosure rows up along the bottom of each row. */}
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-5">
                  {s.deliveredWith.map((d) => {
                    const [feature, does] = splitDelivered(d);
                    return (
                      <li key={d} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span className="text-muted-foreground">
                          <span className="font-medium text-foreground">
                            {feature}
                          </span>
                          {does && ` — ${does}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {s.gaps && s.gaps.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {s.gaps.map((g) => (
                      <li
                        key={g}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CircleDashed className="mt-0.5 size-3.5 shrink-0" />
                        <span>
                          <span className="font-medium">Not built yet</span> —{" "}
                          {g}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* The four-sentence statement, folded. Native
                    `<details>`/`<summary>`: it is the semantic element for a
                    disclosure, it needs no JavaScript, and it must be closed on
                    arrival — an open one puts the wall of text straight back. */}
                <details className="group mt-5 border-t border-border pt-4">
                  <summary className="cursor-pointer list-none text-sm font-medium marker:content-none">
                    {/* aria-hidden: <summary> announces its own expanded state,
                        and "plus sign" reads as noise before the label. */}
                    <span aria-hidden className="text-primary group-open:hidden">
                      ＋{" "}
                    </span>
                    <span
                      aria-hidden
                      className="hidden text-primary group-open:inline"
                    >
                      －{" "}
                    </span>
                    The longer version
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>
                </details>
              </article>
            ))}
          </FlushGrid>
        </div>

        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
          Where something is not built, we say so rather than implying
          otherwise — every capability on this site carries a marker.
        </p>
      </Band>
    </div>
  );
}
