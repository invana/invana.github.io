import type { ReactNode } from "react";

/** Page-band heading: mono eyebrow, headline, optional standfirst. */
export function SectionHead({
  eyebrow,
  title,
  children,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
}) {
  return (
    <header className={center ? "text-center" : ""}>
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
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
