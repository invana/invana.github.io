import type { ReactNode } from "react";

/**
 * The one eyebrow style on the site.
 *
 * It was `font-mono text-xs uppercase tracking-widest` — the same treatment as
 * chips, receipts, shell lines, card labels, footnotes and diagram captions.
 * With 81 mono usages across the site the eyebrow had stopped signalling
 * anything. Mono now has one job — machine-produced text: queries, receipts,
 * package names, shell lines, status chips — and section labels are set in the
 * body face, small, with tracking. Exported so every page uses this one string
 * rather than re-typing the classes.
 */
export const EYEBROW =
  "text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground";

/**
 * Page-band heading: eyebrow, headline, optional subhead, optional standfirst.
 *
 * `subtitle` sits between the h2 and the standfirst, body size but foreground
 * colour, so a band can read claim → instruction → explanation instead of a
 * headline over two indistinguishable paragraphs.
 */
export function SectionHead({
  eyebrow,
  title,
  subtitle,
  children,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <header className={center ? "text-center" : ""}>
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-lg font-medium text-foreground ${
            center ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
      {children && (
        <p
          className={`mt-4 max-w-2xl text-lg text-muted-foreground ${
            center ? "mx-auto" : ""
          }`}
        >
          {children}
        </p>
      )}
    </header>
  );
}

/** A page band: hairline top rule + the site's max-w-6xl rail and rhythm. */
export function Band({
  id,
  children,
  dashed = true,
}: {
  id?: string;
  children: ReactNode;
  dashed?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 border-t border-border ${
        dashed ? "border-dashed" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">{children}</div>
    </section>
  );
}

/**
 * The site's page rails — the two hairlines that run the full height of a page
 * at the content edge. Every Band-based page drew this by hand; `/about`,
 * `/pricing`, `/contact` and `/blog` each drew something different or nothing.
 */
export function PageRails() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
    />
  );
}

/**
 * A page's opening block: eyebrow, h1, standfirst, then whatever the page needs
 * under it. Hoisted out of the four pages that had each written their own, so a
 * visitor moving between them meets the same shape every time.
 */
export function PageHead({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
        <p className={EYEBROW}>{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{lead}</p>
        )}
        {children}
      </div>
    </section>
  );
}
