import { rivals } from "@/lib/platform";

/**
 * The honest read on every neighbouring category: what they do well, exactly
 * where they stop, and what Invana adds *on top of* rather than instead of.
 * Categories marked `ally` are channel or clients, not competition — saying so
 * is the point, not a hedge.
 */
export function LandscapeTable() {
  return (
    <div className="border border-border">
      {rivals.map((r) => (
        <article
          key={r.category}
          className="grid gap-x-8 gap-y-4 border-b border-border p-5 last:border-b-0 lg:grid-cols-4 lg:p-6"
        >
          <header>
            <h3 className="font-medium">{r.category}</h3>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {r.examples}
            </p>
            {r.ally && (
              <p className="mt-2 inline-block border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-primary">
                Channel, not competition
              </p>
            )}
          </header>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              What they do well
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{r.wellDone}</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Where they stop
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{r.stops}</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              What Invana adds
            </p>
            <p className="mt-2 text-sm">{r.weAdd}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
