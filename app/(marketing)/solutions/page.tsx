import Link from "next/link";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import {
  listSolutions,
  verticals,
  horizontals,
  getSolution,
  type IndustrySegment,
} from "@/lib/solutions";

export const metadata = {
  title: "Solutions",
  description:
    "Solution blueprints for what you build on Invana — organised by industry and by function.",
};

/** Cloudflare-style blueprint cell: icon → bold title → muted body → link. */
function BlueprintCell({ slug }: { slug: string }) {
  const s = getSolution(slug);
  if (!s) return null;
  return (
    <div className="group relative flex h-full flex-col items-start bg-background p-6 lg:p-8">
      <CellCorners />
      <Link
        href={`/solutions/${s.slug}`}
        aria-label={`See solution: ${s.name}`}
        className="absolute inset-0 z-20"
      />
      <s.icon className="size-6 text-primary" />
      <p className="pt-2 pb-1 font-semibold">{s.name}</p>
      <p className="pb-4 text-muted-foreground">{s.problem}.</p>
      <span className="mt-auto font-medium underline underline-offset-2 transition-opacity group-hover:opacity-80">
        See solution{" "}
        <span className="inline-block transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </div>
  );
}

/** Segment cell: name → domains → the blueprints serving it. */
function SegmentCell({ seg }: { seg: IndustrySegment }) {
  return (
    <div
      id={seg.slug}
      className="relative flex h-full scroll-mt-20 flex-col items-start bg-background p-6 lg:p-8"
    >
      <CellCorners />
      <p className="pb-1 font-semibold">{seg.name}</p>
      <p className="pb-4 text-muted-foreground">{seg.domains}</p>
      <div className="relative z-20 mt-auto flex flex-wrap gap-x-4 gap-y-1">
        {seg.solutions.length === 0 ? (
          <span className="text-muted-foreground/70">Coming soon</span>
        ) : (
          seg.solutions.map((slug) => {
            const s = getSolution(slug);
            if (!s) return null;
            return (
              <Link
                key={slug}
                href={`/solutions/${slug}`}
                className="font-medium underline underline-offset-2 hover:opacity-80"
              >
                {s.name} →
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}

function SectionHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-pretty text-muted-foreground">{note}</p>
    </div>
  );
}

export default function SolutionsPage() {
  const horizontalFillers = (3 - (horizontals.length % 3)) % 3;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
          <h1 className="mx-auto max-w-3xl text-balance text-5xl font-light leading-none tracking-tight sm:text-6xl">
            Invana Solutions
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-balance font-light text-muted-foreground">
            Solution blueprints for what you build on Invana — organised by
            industry and by function.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-balance text-sm text-muted-foreground/80">
            Agentic AI takes hold wherever there is a high volume of
            semi-structured cases, a heavy manual review load, and tolerance
            for a human gate on the tail.
          </p>
        </div>
      </section>

      {/* Blueprint grid */}
      <section id="catalog" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <FlushGrid>
            {listSolutions().map((s) => (
              <BlueprintCell key={s.slug} slug={s.slug} />
            ))}
          </FlushGrid>
        </div>
      </section>

      {/* By industry (vertical) */}
      <section id="industries" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            title="By industry"
            note="The vertical entry points — where enterprises adopt first, and where human gates, audit trails, and effect-gated autonomy are the baseline requirement."
          />
          <FlushGrid>
            {verticals.map((seg) => (
              <SegmentCell key={seg.slug} seg={seg} />
            ))}
          </FlushGrid>
        </div>
      </section>

      {/* By function (horizontal) */}
      <section id="functions" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            title="By function"
            note="The horizontal functions that cut across every industry — usually the entry point for smaller teams."
          />
          <FlushGrid fillers={horizontalFillers}>
            {horizontals.map((seg) => (
              <SegmentCell key={seg.slug} seg={seg} />
            ))}
          </FlushGrid>
        </div>
      </section>
    </>
  );
}
