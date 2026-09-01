import type { CSSProperties, ReactNode } from "react";

/**
 * The hero visual: one grounded question, start to finish — the "colour
 * device" from the How-Invana-Works storyboard (company repo, 30-08-2026).
 * Ontology types keep one colour everywhere: in the question, in the query,
 * in the answer. Colours are the --ont-* tokens in globals.css.
 *
 * The last two cards are one component in two states — answered, then
 * refused — and they are the homepage's proof of bounded context: a boundary
 * is only credible if you can watch the system hit it. Never ship the refusing
 * card without the answered one above it. (Company repo, D26, 01-09-2026.)
 */

export function Ont({ c, children }: { c: string; children: ReactNode }) {
  return (
    <span className="ont-chip" style={{ "--ont": `var(--ont-${c})` } as CSSProperties}>
      {children}
    </span>
  );
}

export function GroundedAsk() {
  return (
    <div className="flex flex-col gap-3">
      {/* The question */}
      <div className="border border-border bg-card p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Anyone on your team asks
        </p>
        <p className="mt-2.5 text-base leading-relaxed">
          Which <Ont c="customer">counterparties</Ont> are within two hops of a{" "}
          <Ont c="flagged">sanctioned entity</Ont>?
        </p>
      </div>

      {/* The proposed query */}
      <div className="border border-border bg-card p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Invana shows the query before it runs
        </p>
        <p className="mt-2.5 font-mono text-sm leading-relaxed text-muted-foreground">
          MATCH (c:<Ont c="customer">Customer</Ont>)-[*1..2]-(s:
          <Ont c="flagged">SanctionedEntity</Ont>)
          <br />
          RETURN c, s
        </p>
        <p className="mt-2.5 font-mono text-xs text-muted-foreground">
          read-only · enforced in code, not in a prompt
        </p>
      </div>

      {/* The answer, with its receipt */}
      <div className="border border-border bg-card p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          The answer arrives with its receipt
        </p>
        <p className="mt-2.5 text-base">
          3 <Ont c="customer">counterparties</Ont> found — on a canvas you can
          keep exploring.
        </p>
        <p className="mt-2.5 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
          receipt: query · 112 records · model v14 · 240&nbsp;ms
        </p>
      </div>

      {/* The refusal — the same card, the other state. Bounded context is a
          claim about an edge; this is the edge, shown rather than asserted.
          The map of what the model *does* hold is the point: refusal is a
          boundary, not an error. Company repo website-content.md §2,
          01-09-2026. */}
      <div className="border border-border bg-card p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          And when it isn&rsquo;t in your model
        </p>
        <p className="mt-2.5 text-sm text-muted-foreground">
          “What&rsquo;s the average <span className="underline decoration-dotted">sentiment</span> here?”
        </p>
        <p className="mt-2 text-base">
          <span className="font-semibold">“I can&rsquo;t answer that.”</span>{" "}
          <span className="text-muted-foreground">
            Nothing was invented instead.
          </span>
        </p>
        <p className="mt-2.5 border-t border-border pt-2.5 text-xs text-muted-foreground">
          here&rsquo;s what your model does have:{" "}
          <Ont c="customer">Customer</Ont> <Ont c="flagged">SanctionedEntity</Ont>{" "}
          Transaction.flagged
        </p>
      </div>

      {/* The line the pair exists to earn. */}
      <p className="text-sm text-muted-foreground">
        An answer with its records — or no answer at all.
      </p>
    </div>
  );
}
