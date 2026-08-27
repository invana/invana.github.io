/**
 * The product in one screen: an agent's question grounded against the model,
 * validated read-only, executed, answered with provenance — and a separate
 * write held at an approval gate.
 *
 * Server Component: the reveal is pure CSS (see `.ledger-row` in globals.css).
 */
interface Row {
  time?: string;
  message: string;
  emphasis?: string;
  quote?: string;
  verdict: string;
  sub?: boolean;
  gate?: boolean;
}

const rows: Row[] = [
  {
    time: "09:41:02",
    emphasis: "agent:risk-analyst",
    message: " asks ",
    quote: "exposure to sanctioned UBOs?",
    verdict: "Allowed",
  },
  { message: "├ translate · schema-grounded → Cypher", verdict: "Validated", sub: true },
  { message: "├ guard · mutation check before execution", verdict: "Read-only", sub: true },
  { message: "├ execute · neo4j://prod · 112 records · 240 ms", verdict: "OK", sub: true },
  { message: "└ answer · 112 node ids attached as provenance", verdict: "Trace 7f3a", sub: true },
  {
    time: "09:44:51",
    emphasis: "agent:sanctions-watch",
    message: " asks ",
    quote: "what changed since Friday?",
    verdict: "Cannot answer",
  },
  {
    time: "09:52:18",
    emphasis: "agent:ops-bot",
    message: " proposes write · merge 3 Party nodes",
    verdict: "Awaiting approval",
    gate: true,
  },
];

const guarantees = [
  "Every answer carries its query",
  "Refusal is an outcome",
  "Writes wait for a human",
];

export function DecisionLedger() {
  return (
    <div className="border border-border bg-card font-mono text-sm">
      <div className="flex items-center gap-2.5 border-b border-border bg-secondary/30 px-4 py-2.5 text-xs uppercase tracking-wider text-muted-foreground">
        <span className="size-1.5 rounded-full bg-primary" />
        <span>Ledger · atlas: kyc-aml</span>
        <span className="ml-auto text-primary">Live</span>
      </div>

      <div className="py-2">
        {rows.map((row, i) => (
          <div
            key={row.message + i}
            style={{ "--row": i } as React.CSSProperties}
            className={`ledger-row flex items-baseline gap-3 px-4 py-1 ${
              row.gate
                ? "mt-2 border-y border-warning/30 bg-warning/10 py-2"
                : ""
            }`}
          >
            <span className="w-16 shrink-0 tabular-nums text-muted-foreground">
              {row.time}
            </span>
            <span
              className={`min-w-0 flex-1 truncate ${
                row.sub ? "text-muted-foreground" : "text-foreground"
              }`}
            >
              {row.gate && (
                <span className="ledger-pulse mr-1.5 inline-block size-1.5 rounded-full bg-warning align-middle" />
              )}
              {row.emphasis && (
                <span className={row.gate ? "text-warning" : "text-foreground"}>
                  {row.emphasis}
                </span>
              )}
              {row.message}
              {row.quote && (
                <span className="text-primary">&ldquo;{row.quote}&rdquo;</span>
              )}
            </span>
            <span
              className={`shrink-0 text-xs uppercase tracking-wider ${
                row.gate
                  ? "text-warning"
                  : row.sub
                    ? "text-muted-foreground"
                    : "text-primary"
              }`}
            >
              {row.verdict}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border bg-secondary/30 px-4 py-3 text-xs uppercase tracking-wider">
        {guarantees.map((g, i) => (
          <span
            key={g}
            className={`border px-2 py-1 ${
              i === 0
                ? "border-primary/40 text-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
