import type { ReactNode } from "react";

/**
 * Sources → the board → consumers, in one picture (company repo,
 * `.background/diagram-drafts/invana-in-one-picture.html`, 31-08-2026).
 *
 * Three columns: what you connect, Invana drawn as a single board, and who
 * uses it. Every source and every consumer owns one hairline bézier, and all
 * of them land on a single port on each side of the chip — the M1-die reading
 * the founder asked for: one integrated thing, not a suite of tools.
 *
 * **The models leg** (founder, 02-09-2026: *"in this diagram invana talking to
 * Models/LLMs is missing"*). A model is neither a source nor a consumer — it is
 * the one thing Invana *calls out to*, and the only place data leaves. So it
 * gets a third face of the die rather than a row in either column: a port on
 * the bottom edge, one edge down to the models rail. Three deliberate choices:
 * - **A different axis means a different relation.** Left↔right is flow of
 *   data; down is a call. No legend needed.
 * - **The only two-headed edge on the page**, and the only *static* one — the
 *   marching `dgm-wire` dash says "stream"; a call is a question and an answer,
 *   so it stays a solid hairline with an arrowhead at each end.
 * - **Labelled by where the model runs**, not by trust tier. `products.md`
 *   §2 has Provider registry ✅ and Local models ✅, but Provider trust levels
 *   and "data that can't leave" are 🔨 — the ladder belongs on the Governance
 *   page, not in a picture that carries no build state.
 *
 * **The graph-database leg** (founder, later the same day: *"just like model,
 * graphdbs is always bring your own/switchable. i want it be represented in
 * the homepage"*). The graph database is the same kind of thing as the model:
 * Invana never hosts the graph — it reads and writes the one you already run,
 * over either dialect — and you can swap it. It had been drawn as a *source*
 * (`Databases · Neo4j · Postgres · MongoDB`), which is the wrong relation: a
 * source flows in; the graph database is what the engine talks to on every
 * query. So it moved to a **second port on the bottom edge**, with a rail of
 * its own beside the models rail — same port, same two-headed edge, same card.
 * Drawing the two identically is the whole "bring your own" claim; no caption
 * has to say *swappable*. The `Databases` source row now names only what
 * flows in (Postgres · MySQL · MongoDB — `products.md` §2 *Source connectors*).
 *
 * Honesty rules this component holds (website CLAUDE.md):
 * - **Simulate is not drawn.** Scenario simulation was removed from the plan
 *   outright (founder directive, 31-08-2026) — not deferred, absent.
 * - The diagram carries no build state of its own (founder, 02-09-2026 — the
 *   caption was removed). A per-block dot was tried and removed before it
 *   (founder, 31-08-2026: "why is green dots in few nodes?"). Build state on
 *   this page now lives in the How-it-works honesty note and the status chips
 *   under it; nothing here may be drawn that products.md §2 does not list.
 * - Source rows are categories, not claimed connectors — `products.md` §2
 *   "Source connectors" (🔜) lists exactly these six.
 * - The graph-database rail is labelled by dialect — the engine speaks both,
 *   and that is ✅ (`products.md` §2 *One query layer, every graph DB*). The
 *   names under each are §2's *Connect* list; only Neo4j is `supported` on
 *   `/integrations`, the rest are `planned`. The *Powered By* card three bands
 *   down carries the "Neo4j today" qualifier.
 *
 * Square corners and hairline strokes on purpose: the site's whole visual
 * language is `border border-border bg-card`, and a rounded diagram inside it
 * reads as a foreign object.
 */

type Glyph = "db" | "layers" | "file" | "app" | "seal" | "api";

const SOURCES: { label: string; sub: string; glyph: Glyph }[] = [
  /* Graph databases are not in this column: they are the rail on the bottom
     edge. What is left here is what flows *in*. */
  { label: "Databases", sub: "Postgres · MySQL · MongoDB", glyph: "db" },
  { label: "Warehouses & lakes", sub: "Snowflake · BigQuery · S3", glyph: "layers" },
  { label: "Files & documents", sub: "CSV · PDF · Drive", glyph: "file" },
  { label: "Business apps", sub: "Gmail · Jira · Slack · Bitbucket", glyph: "app" },
  { label: "Datasets & standards", sub: "FIBO · SNOMED · ISO 27001", glyph: "seal" },
  { label: "Anything with an API", sub: "your own systems", glyph: "api" },
];

const CONSUMERS: { label: string }[] = [
  { label: "Humans" },
  { label: "AI agents" },
  { label: "MCP clients" },
  { label: "Your own apps" },
];

/* The models Invana calls. Named providers only where `lib/integration-status.ts`
   says `supported` — Anthropic, OpenAI and Ollama are the three we have run
   against a live instance. Text, never logos: a logo in this rail would read as
   a partnership we don't have. */
const MODELS: { label: string; sub: string }[] = [
  { label: "On your machine", sub: "Ollama · your own hardware" },
  { label: "Your provider account", sub: "Anthropic · OpenAI" },
];

/* The graph databases Invana runs on. Labelled by the dialect the engine speaks
   to them — both dialects are complete — and named from `products.md` §2
   *Connect*. Text, never logos, for the same reason as the models. */
const GRAPH_DBS: { label: string; sub: string }[] = [
  { label: "Speaks Cypher", sub: "Neo4j · Memgraph" },
  { label: "Speaks Gremlin", sub: "JanusGraph · Neptune · ArcadeDB" },
];

/* The two rails on the bottom edge, drawn the same way on purpose. Order is
   left to right in the SVG and top to bottom on a phone. The models rail sits
   under the Providers block; the database rail under the graph engine. */
const RAILS: { title: string; items: { label: string; sub: string }[] }[] = [
  { title: "Graph databases you choose", items: GRAPH_DBS },
  { title: "Models you choose", items: MODELS },
];

/* The one line the two legs exist to make. Kept inside the drawing rather than
   in a <figcaption>: the caption under this figure was removed on 02-09-2026
   because it re-narrated the picture and carried build state. This is neither.

   The second half was "You choose which model sees your data." on its own
   until the database rail arrived; one line now closes both rails, so the
   picture makes one claim rather than two.

   NOT "the model gets the ontology, not your database" — that was the first
   draft and it is false. `nl.explain` (results → prose) sends rows to the
   provider, which is the entire reason provider trust levels and classification
   exist. Claiming the data never arrives would contradict our own governance
   story. What is true today, and shipping: you pick the provider, and one of
   the choices runs on your own hardware. */
const CHOOSE_LINE =
  "You choose which database holds your graph — and which model sees it.";

/* Geometry — one place, so nothing drifts. */
const SRC_TOP = 74;
const SRC_STEP = 62;
const SRC_H = 52;
const CON_TOP = 74;
const CON_STEP = 94;
const CON_H = 80;
const PORT_L = { x: 368, y: 261 };
const PORT_R = { x: 752, y: 261 };
const TAP_L = 262; // where an edge leaves a source chip
const TAP_R = 858; // where an edge meets a consumer chip
const RAIL_TOP = 524; // top of the two rails, directly under the board
const RAIL_W = 252; // same width as the side columns, so the cards match theirs
const RAIL_H = 148;
const RAIL_X = [300, 568]; // left edges; 24px clear of each side column, 16px apart
const RAIL_CARD_TOP = 552; // the header sits inside the box, above the cards
const RAIL_CARD_STEP = 60;
const RAIL_CARD_H = 52; // = SRC_H
const BOARD_BOTTOM = 464;

const srcY = (i: number) => SRC_TOP + i * SRC_STEP + SRC_H / 2;
const conY = (i: number) => CON_TOP + i * CON_STEP + CON_H / 2;

const BORDER = "var(--color-border)";
const CARD = "var(--color-card)";
const MUTED = "var(--color-muted)";
const SOFT = "var(--color-muted-foreground)";
const PRIMARY = "var(--color-primary)";

function glyph(kind: Glyph, cy: number): ReactNode {
  const s = { fill: "none", stroke: SOFT, strokeWidth: 1.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (kind) {
    case "db":
      return (
        <>
          <ellipse cx={62} cy={cy - 7} rx={7.5} ry={3} {...s} />
          <path d={`M54.5,${cy - 7} v10 a7.5,3 0 0 0 15,0 v-10`} {...s} />
        </>
      );
    case "layers":
      return <path d={`M54.5,${cy - 7} h15 M54.5,${cy} h15 M54.5,${cy + 7} h15`} {...s} />;
    case "file":
      return <path d={`M55,${cy - 9} h9 l5,5 v13 h-14 z M64,${cy - 9} v5 h5`} {...s} />;
    case "app":
      return (
        <>
          <rect x={54} y={cy - 8} width={16} height={16} {...s} />
          <circle cx={62} cy={cy} r={2.2} fill={SOFT} stroke="none" />
        </>
      );
    case "seal":
      return (
        <>
          <circle cx={62} cy={cy - 5} r={6.5} {...s} />
          <path d={`M58,${cy + 1} l-2,8 l6,-3 l6,3 l-2,-8`} {...s} />
        </>
      );
    case "api":
      return <path d={`M59,${cy - 7} l-6,7 l6,7 M65,${cy - 7} l6,7 l-6,7`} {...s} />;
  }
}

/* The board, as data — so the phone layout below and the SVG above cannot say
   different things. Order matches the drawing top to bottom. */
const BOARD: { label: string; sub?: string; kind: "bus" | "part" | "core" }[] = [
  { label: "Studio · REST · MCP · CLI", kind: "bus" },
  { label: "Modeller", sub: "draw the ontology", kind: "part" },
  { label: "Explorer", sub: "ask it — with receipts", kind: "part" },
  { label: "Ontology", sub: "types · relationships · rules · policies", kind: "core" },
  { label: "Agents", kind: "part" },
  { label: "Governance", kind: "part" },
  { label: "Domains", kind: "part" },
  { label: "Providers", kind: "part" },
  { label: "Ingestion", kind: "part" },
  { label: "Graph engine", sub: "Cypher + Gremlin, one client", kind: "bus" },
];

/**
 * The phone rendering: the same three parts, stacked.
 *
 * The SVG is `min-w-[820px]`, so below `md` it was a horizontally-scrolling
 * object more than twice the screen width, with 10.5px labels in a 1120-unit
 * viewBox rendering at roughly 7-8px. It is the picture the whole "why model
 * anything" argument rests on, in the band directly under the hero, and on a
 * phone it delivered neither the picture nor the prose. The `aria-label` was
 * already carrying screen-reader users; this carries everyone else.
 */
function StackedBoard() {
  return (
    <div className="flex flex-col gap-5 md:hidden">
      <Column label="What you connect">
        {SOURCES.map((s) => (
          <div key={s.label} className="border border-border bg-card px-3 py-2.5">
            <p className="text-sm font-semibold">{s.label}</p>
            <p className="text-xs text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </Column>

      <Arrow />

      <div className="border-2 border-muted-foreground bg-muted p-3">
        <p className="pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Invana
        </p>
        <div className="flex flex-col gap-2">
          {BOARD.map((b) => (
            <div
              key={b.label}
              className={
                "px-3 py-2.5 " +
                (b.kind === "core"
                  ? "border-2 border-primary bg-primary/10 text-center"
                  : b.kind === "bus"
                    ? "border border-border bg-muted text-center"
                    : "border border-border bg-card")
              }
            >
              <p
                className={
                  b.kind === "core" ? "text-lg font-bold" : "text-sm font-semibold"
                }
              >
                {b.label}
              </p>
              {b.sub && <p className="text-xs text-muted-foreground">{b.sub}</p>}
            </div>
          ))}
        </div>
      </div>

      <Arrow />

      <Column label="Who uses it">
        {CONSUMERS.map((c) => (
          <div key={c.label} className="border border-border bg-card px-3 py-2.5">
            <p className="text-sm font-semibold">{c.label}</p>
          </div>
        ))}
      </Column>

      {/* The two legs read as the third thing after the board on a phone —
          the drawing hangs them off the bottom edge, which a single column
          can't express. The two-headed arrow is what carries "a call, not a
          feed"; drawing both rails the same way is what carries "swappable". */}
      <Arrow dual />

      <div className="grid gap-5 sm:grid-cols-2">
        {RAILS.map((r) => (
          <Column key={r.title} label={r.title}>
            {r.items.map((m) => (
              <div key={m.label} className="border border-border bg-card px-3 py-2.5">
                <p className="text-sm font-semibold">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.sub}</p>
              </div>
            ))}
          </Column>
        ))}
      </div>
      <p className="text-sm font-medium">{CHOOSE_LINE}</p>
    </div>
  );
}

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border border-border p-3">
      <p className="pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function Arrow({ dual }: { dual?: boolean }) {
  return (
    <p aria-hidden className="text-center text-sm leading-none text-primary">
      {dual ? "▼ ▲" : "▼"}
    </p>
  );
}

export function ConnectServe() {
  return (
    <figure className="m-0">
      {/* Below md: the stacked reading. From md: the drawing, whose minimum
          width is `min-w-200` (800px on the 4px spacing scale) — not the
          arbitrary `min-w-[820px]` it carried, which the repo's own
          design-system rule forbids. */}
      <StackedBoard />

      <div className="hidden overflow-x-auto md:block">
        <svg
          viewBox="0 0 1120 724"
          role="img"
          aria-label="Six kinds of source on the left — databases, warehouses and lakes, files and documents, business apps, datasets and standards, and anything with an API — each sending one curved edge into a single port on the left of Invana. Invana is drawn as one board: an access bus of Studio, REST, MCP and CLI along the top; Modeller and Explorer; a large central Ontology block holding types, relationships, rules and policies; Agents, Governance, Domains and Providers; Ingestion; and a graph engine speaking Cypher and Gremlin along the bottom. From a single port on its right, one curved edge runs to each consumer: humans, AI agents, MCP clients and your own apps. From two ports on its bottom edge, two two-headed arrows run down to the two things you supply and can swap: the graph database that holds your graph — Neo4j or Memgraph speaking Cypher, JanusGraph, Neptune or ArcadeDB speaking Gremlin — and the models Invana calls, running on your own machine with Ollama or on your own provider account with Anthropic or OpenAI. You choose which database holds your graph, and which model sees it."
          className="block h-auto w-full min-w-200 text-foreground"
        >
          {/* ---------------- left: what you connect ---------------- */}
          <text x={24} y={42} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={SOFT}>
            WHAT YOU CONNECT
          </text>
          <rect x={24} y={58} width={252} height={406} fill="none" stroke={BORDER} strokeWidth={1.4} />

          {SOURCES.map((s, i) => {
            const y = SRC_TOP + i * SRC_STEP;
            const cy = y + SRC_H / 2;
            return (
              <g key={s.label}>
                <rect x={38} y={y} width={224} height={SRC_H} fill={CARD} stroke={BORDER} strokeWidth={1.3} />
                {glyph(s.glyph, cy)}
                <text x={82} y={cy - 3} fontSize={12.5} fontWeight={600} fill="currentColor">
                  {s.label}
                </text>
                <text x={82} y={cy + 15} fontSize={11} fill={SOFT}>
                  {s.sub}
                </text>
              </g>
            );
          })}

          {/* ---------------- edges in: one per source, one port ---------------- */}
          {SOURCES.map((s, i) => {
            const d = `M${TAP_L},${srcY(i)} C315,${srcY(i)} 315,${PORT_L.y} ${PORT_L.x},${PORT_L.y}`;
            return (
              <g key={`in-${s.label}`}>
                <path d={d} fill="none" stroke={BORDER} strokeWidth={1.2} />
                <path
                  d={d}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  className={`dgm-wire dgm-wire-${i}`}
                />
                <circle cx={TAP_L} cy={srcY(i)} r={2.6} fill={SOFT} />
              </g>
            );
          })}

          {/* ---------------- centre: the board ---------------- */}
          <text x={368} y={42} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={PRIMARY}>
            INVANA
          </text>
          <rect x={368} y={58} width={384} height={406} fill={MUTED} stroke={SOFT} strokeWidth={2} />

          {/* access bus */}
          <rect x={384} y={74} width={352} height={34} fill={MUTED} stroke={BORDER} strokeWidth={1.2} />
          <text x={560} y={96} textAnchor="middle" fontSize={11} fontWeight={500} fill="currentColor">
            Studio · REST · MCP · CLI
          </text>

          {/* modeller / explorer */}
          <rect x={384} y={116} width={172} height={54} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
          <text x={470} y={141} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
            Modeller
          </text>
          <text x={470} y={159} textAnchor="middle" fontSize={11} fill={SOFT}>
            draw the ontology
          </text>

          <rect x={564} y={116} width={172} height={54} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
          <text x={650} y={141} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
            Explorer
          </text>
          <text x={650} y={159} textAnchor="middle" fontSize={11} fill={SOFT}>
            ask it — with receipts
          </text>

          {/* the ontology, at the centre of the board */}
          <rect
            x={384}
            y={178}
            width={352}
            height={104}
            fill={`color-mix(in srgb, ${PRIMARY} 12%, transparent)`}
            stroke={PRIMARY}
            strokeWidth={1.8}
          />
          <text x={560} y={224} textAnchor="middle" fontSize={19} fontWeight={700} fill="currentColor">
            Ontology
          </text>
          <text x={560} y={250} textAnchor="middle" fontSize={11} fill={SOFT}>
            types · relationships · rules · policies
          </text>

          {/* What builds on it — scenario simulation is out of the plan entirely.
              Four blocks since 02-09-2026, not three: Providers is where the
              models leg below originates, so it has to be a block on the board
              rather than an edge off blank chassis. 4 × 82 with 8px gutters
              fills the same 352 the three did; the label drops to 10.5 so
              "Governance" keeps its padding. */}
          {["Agents", "Governance", "Domains", "Providers"].map((label, i) => (
            <g key={label}>
              <rect x={384 + i * 90} y={290} width={82} height={50} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
              <text x={425 + i * 90} y={320} textAnchor="middle" fontSize={10.5} fontWeight={500} fill="currentColor">
                {label}
              </text>
            </g>
          ))}

          {/* ingestion */}
          <rect x={384} y={348} width={352} height={46} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
          <text x={560} y={376} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
            Ingestion
          </text>

          {/* the graph engine, directly under the ontology */}
          <rect x={384} y={402} width={352} height={46} fill={MUTED} stroke={BORDER} strokeWidth={1.2} />
          <text x={560} y={424} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
            Graph engine
          </text>
          <text x={560} y={440} textAnchor="middle" fontSize={11} fill={SOFT}>
            Cypher + Gremlin, one client
          </text>

          {/* the four ports: one in, one out, two down */}
          <circle cx={PORT_L.x} cy={PORT_L.y} r={5} fill={PRIMARY} />
          <circle cx={PORT_R.x} cy={PORT_R.y} r={5} fill={PRIMARY} />
          {RAIL_X.map((x) => (
            <circle key={x} cx={x + RAIL_W / 2} cy={BOARD_BOTTOM} r={5} fill={PRIMARY} />
          ))}

          {/* ---------------- edges out: one per consumer ---------------- */}
          {CONSUMERS.map((c, i) => {
            const d = `M${PORT_R.x},${PORT_R.y} C805,${PORT_R.y} 805,${conY(i)} ${TAP_R},${conY(i)}`;
            return (
              <g key={`out-${c.label}`}>
                <path d={d} fill="none" stroke={BORDER} strokeWidth={1.2} />
                <path
                  d={d}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  className={`dgm-wire dgm-wire-${i + 1}`}
                />
                <circle cx={TAP_R} cy={conY(i)} r={2.6} fill={SOFT} />
              </g>
            );
          })}

          {/* ---------------- right: who uses it ---------------- */}
          <text x={844} y={42} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={SOFT}>
            WHO USES IT
          </text>
          <rect x={844} y={58} width={252} height={406} fill="none" stroke={BORDER} strokeWidth={1.4} />

          {CONSUMERS.map((c, i) => {
            const y = CON_TOP + i * CON_STEP;
            const cy = y + CON_H / 2;
            return (
              <g key={c.label}>
                <rect x={858} y={y} width={224} height={CON_H} fill={CARD} stroke={BORDER} strokeWidth={1.3} />
                <text x={918} y={cy + 6} fontSize={16} fontWeight={600} fill="currentColor">
                  {c.label}
                </text>
              </g>
            );
          })}

          {/* ---------------- down: what Invana calls, and what you can swap ---------------- */}
          {/* Two legs, each one edge with two arrowheads and no march. Every
              other edge on this page streams in one direction; these ask and
              are answered. Same port, same edge, same rail, same card: the
              picture says "swappable" by drawing both the same way. */}
          {RAILS.map((r, n) => {
            const x = RAIL_X[n];
            const cx = x + RAIL_W / 2;
            return (
              <g key={r.title}>
                <path
                  d={`M${cx},${BOARD_BOTTOM + 10} V${RAIL_TOP - 2}`}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                />
                <path
                  d={`M${cx - 7},${BOARD_BOTTOM + 18} L${cx},${BOARD_BOTTOM + 10} L${cx + 7},${BOARD_BOTTOM + 18}`}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={`M${cx - 7},${RAIL_TOP - 10} L${cx},${RAIL_TOP - 2} L${cx + 7},${RAIL_TOP - 10}`}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* The header lives inside the box, as the phone Column does —
                    above it, it sat exactly where the arrow comes down. */}
                <rect x={x} y={RAIL_TOP} width={RAIL_W} height={RAIL_H} fill="none" stroke={BORDER} strokeWidth={1.4} />
                <text x={x + 14} y={RAIL_TOP + 17} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={SOFT}>
                  {r.title.toUpperCase()}
                </text>

                {r.items.map((m, i) => {
                  const y = RAIL_CARD_TOP + i * RAIL_CARD_STEP;
                  const cy = y + RAIL_CARD_H / 2;
                  return (
                    <g key={m.label}>
                      <rect x={x + 14} y={y} width={224} height={RAIL_CARD_H} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
                      <text x={cx} y={cy - 3} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
                        {m.label}
                      </text>
                      <text x={cx} y={cy + 15} textAnchor="middle" fontSize={11} fill={SOFT}>
                        {m.sub}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          <text x={560} y={706} textAnchor="middle" fontSize={12} fontWeight={500} fill="currentColor">
            {CHOOSE_LINE}
          </text>
        </svg>
      </div>
    </figure>
  );
}
