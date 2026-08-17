import Link from "next/link";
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

/** Cloudflare-style blueprint card: visual band → title → problem → link. */
function BlueprintCard({ slug }: { slug: string }) {
  const s = getSolution(slug);
  if (!s) return null;
  return (
    <Link
      href={`/solutions/${s.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
    >
      {/* visual band */}
      <div className="relative flex h-36 items-end bg-gradient-to-br from-secondary to-background p-5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <span className="absolute right-5 top-5 font-mono text-xs text-muted-foreground">
          {s.uc}
        </span>
        <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-background text-primary">
          <s.icon className="size-6" />
        </span>
      </div>
      {/* body */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-medium tracking-tight">{s.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {s.problem}.
        </p>
        <span className="mt-auto pt-3 text-sm font-medium text-primary">
          See solution{" "}
          <span className="inline-block transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

/** Segment card: name → domains → the blueprints serving it. */
function SegmentCard({ seg }: { seg: IndustrySegment }) {
  return (
    <div
      id={seg.slug}
      className="flex scroll-mt-20 flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
    >
      <h3 className="font-medium tracking-tight">{seg.name}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {seg.domains}
      </p>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-3">
        {seg.solutions.length === 0 ? (
          <span className="text-sm text-muted-foreground/70">Coming soon</span>
        ) : (
          seg.solutions.map((slug) => {
            const s = getSolution(slug);
            if (!s) return null;
            return (
              <Link
                key={slug}
                href={`/solutions/${slug}`}
                className="text-sm font-medium text-primary hover:underline hover:underline-offset-4"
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
    <>
      <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">{note}</p>
    </>
  );
}

export default function SolutionsPage() {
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
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg font-light text-muted-foreground">
            Solution blueprints for what you build on Invana — organised by
            industry and by function.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-sm text-muted-foreground/80">
            Agentic AI takes hold wherever there is a high volume of
            semi-structured cases, a heavy manual review load, and tolerance
            for a human gate on the tail.
          </p>
        </div>
      </section>

      {/* Blueprint grid */}
      <section id="catalog" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listSolutions().map((s) => (
              <BlueprintCard key={s.slug} slug={s.slug} />
            ))}
          </div>
        </div>
      </section>

      {/* By industry (vertical) */}
      <section id="industries" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            title="By industry"
            note="The vertical entry points — where enterprises adopt first, and where human gates, audit trails, and effect-gated autonomy are the baseline requirement."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {verticals.map((seg) => (
              <SegmentCard key={seg.slug} seg={seg} />
            ))}
          </div>
        </div>
      </section>

      {/* By function (horizontal) */}
      <section id="functions" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            title="By function"
            note="The horizontal functions that cut across every industry — usually the entry point for smaller teams."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {horizontals.map((seg) => (
              <SegmentCard key={seg.slug} seg={seg} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
