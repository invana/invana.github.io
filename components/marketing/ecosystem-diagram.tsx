import type { ReactNode } from "react";
import Link from "next/link";
import { getConnectors, type Connector } from "@/lib/connectors";
import { categorySlug } from "@/lib/connector-meta";

/**
 * The whole platform in one picture: what you connect on the left, Invana as a
 * single board in the middle, who uses it on the right, and three rails along
 * the bottom edge — the graph database you run, the LLMs you choose, and the
 * telemetry Invana emits.
 *
 * - **Left to right is the flow of data; down is a call.** Edges in and out
 *   stream (the marching `dgm-wire` dash); the graph-database and LLM legs are
 *   two-headed and still, because they ask and are answered. Telemetry is one
 *   head: Invana only emits it.
 * - **Everything named is shipped.** Source, graph-database and LLM names come
 *   from `content/connectors/*.json`, `status: "supported"` only, so the picture
 *   cannot drift from the connector directory. The board's blocks and the ways
 *   in mirror the README's *Core features* and *Use it your way* (`lib/platform.ts`).
 *   Nothing paid, planned or enterprise is drawn.
 * - Every block links to its feature on `/platform`, and every rail to its
 *   connector category.
 *
 * Below `md` the same data is stacked in one column — a 1120-unit drawing is not
 * readable on a phone, and the `aria-label` alone carries screen readers.
 */

interface Item {
  label: string;
  sub?: string;
  href?: string;
}

interface Rail {
  title: string;
  /** One head means Invana only sends; two means it calls and is answered. */
  twoWay: boolean;
  href?: string;
  items: Item[];
}

const names = (cs: Connector[]) => cs.map((c) => c.name).join(" · ");

/** The model of the picture, built once from the connector registry. */
function build() {
  const shipped = getConnectors().filter((c) => c.status === "supported");
  const inCategory = (cat: string) => shipped.filter((c) => c.category === cat);
  const dir = (cat: string) => `/developers/connectors?category=${categorySlug(cat)}`;

  const sources: Item[] = [
    { label: "SQL databases", cat: "SQL databases" },
    { label: "Files", cat: "Files" },
    { label: "MCP servers", cat: "MCP servers" },
    { label: "Tools", cat: "Tools" },
  ].map(({ label, cat }) => ({ label, sub: names(inCategory(cat)), href: dir(cat) }));

  const graphDbs = inCategory("Graph databases");
  const dialect = (tag: string) => graphDbs.filter((c) => c.tags.includes(tag));
  const llms = inCategory("LLM providers");
  const local = (c: Connector) => c.slug === "ollama" || c.slug === "lm-studio";

  const rails: Rail[] = [
    {
      title: "Graph database you choose",
      twoWay: true,
      href: dir("Graph databases"),
      items: [
        { label: "Speaks Cypher", sub: names(dialect("cypher")) },
        { label: "Speaks Gremlin", sub: names(dialect("gremlin")) },
      ],
    },
    {
      title: "LLMs you choose",
      twoWay: true,
      href: dir("LLM providers"),
      items: [
        { label: "On your machine", sub: names(llms.filter(local)) },
        { label: "Your provider account", sub: names(llms.filter((c) => !local(c))) },
      ],
    },
    {
      title: "Telemetry out",
      twoWay: false,
      items: [{ label: "OpenTelemetry", sub: "logs · traces · metrics · optional HyperDX" }],
    },
  ];

  return { sources, rails };
}

/** README › Use it your way, and the assistant as the agent that acts under the same rules. */
const CONSUMERS: Item[] = [
  { label: "People", sub: "in Studio" },
  { label: "AI agents", sub: "the assistant, under the same rules" },
  { label: "Your apps", sub: "REST API · Python" },
  { label: "Operators", sub: "the CLI" },
];

/** The board, top to bottom — mirrors `lib/platform.ts` features. */
const BOARD = {
  bus: "Studio · REST API · CLI · Python",
  pair: [
    { label: "Ontology editor", sub: "drafts · versions · diffs", href: "/platform#ontology-editor" },
    { label: "Assistant", sub: "live boards you can trace", href: "/platform#assistant" },
  ],
  core: { label: "Ontology", sub: "types · relationships · rules", extra: "LinkML · OWL · SHACL · RDF" },
  trio: [
    { label: "Governed access", sub: "worlds · guardrails", href: "/platform#governed-access" },
    { label: "Observability", sub: "every LLM and tool call", href: "/platform#observability" },
  ],
  connections: { label: "Connections", sub: "one package per system" },
  engine: { label: "Graph engine", sub: "Cypher + Gremlin, one query plan", href: "/platform#graph-database" },
};

const CHOOSE_LINE = "You choose which database holds your graph — and which LLM sees it.";

/* Geometry — one place, so nothing drifts. */
const SRC_TOP = 74;
const SRC_STEP = 92;
const SRC_H = 76;
const CON_TOP = 74;
const CON_STEP = 94;
const CON_H = 80;
const PORT_L = { x: 368, y: 261 };
const PORT_R = { x: 752, y: 261 };
const TAP_L = 262;
const TAP_R = 858;
const BOARD_BOTTOM = 464;
const PORT_B = [424, 560, 696]; // where the three rails leave the board
const RAIL_TOP = 524;
const RAIL_W = 352;
const RAIL_H = 148;
const RAIL_X = [24, 384, 744];
const RAIL_CARD_TOP = 552;
const RAIL_CARD_STEP = 60;
const RAIL_CARD_H = 52;

const srcY = (i: number) => SRC_TOP + i * SRC_STEP + SRC_H / 2;
const conY = (i: number) => CON_TOP + i * CON_STEP + CON_H / 2;

const BORDER = "var(--color-border)";
const CARD = "var(--color-card)";
const MUTED = "var(--color-muted)";
const SOFT = "var(--color-muted-foreground)";
const PRIMARY = "var(--color-primary)";

/** A block that links when it has somewhere to go; hover lights its border. */
function Node({ href, label, children }: { href?: string; label: string; children: ReactNode }) {
  if (!href) return <g>{children}</g>;
  return (
    <Link
      href={href}
      aria-label={label}
      className="outline-none [&:focus-visible_rect:first-child]:stroke-primary [&:hover_rect:first-child]:stroke-primary"
    >
      {children}
    </Link>
  );
}

function Wire({ d, n }: { d: string; n: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={BORDER} strokeWidth={1.2} />
      <path
        d={d}
        fill="none"
        stroke={PRIMARY}
        strokeWidth={1.5}
        strokeLinecap="round"
        className={`dgm-wire dgm-wire-${n}`}
      />
    </>
  );
}

function Head({ x, y, down }: { x: number; y: number; down: boolean }) {
  const s = down ? -8 : 8;
  return (
    <path
      d={`M${x - 7},${y + s} L${x},${y} L${x + 7},${y + s}`}
      fill="none"
      stroke={PRIMARY}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** The phone rendering: the same data, one column. */
function Stacked({ sources, rails }: ReturnType<typeof build>) {
  const card = (i: Item) => (
    <div key={i.label} className="border border-border bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">{i.label}</p>
      {i.sub && <p className="text-xs text-muted-foreground">{i.sub}</p>}
    </div>
  );
  const group = (label: string, items: Item[]) => (
    <div className="border border-border p-3">
      <p className="pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
      <div className="flex flex-col gap-2">{items.map(card)}</div>
    </div>
  );
  const arrow = (s: string) => (
    <p aria-hidden className="text-center text-sm leading-none text-primary">{s}</p>
  );
  const board: Item[] = [
    { label: BOARD.bus },
    ...BOARD.pair,
    { label: BOARD.core.label, sub: `${BOARD.core.sub} · ${BOARD.core.extra}` },
    ...BOARD.trio,
    BOARD.connections,
    BOARD.engine,
  ];
  return (
    <div className="flex flex-col gap-5 md:hidden">
      {group("What you connect", sources)}
      {arrow("▼")}
      <div className="border-2 border-muted-foreground bg-muted p-3">
        <p className="pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Invana</p>
        <div className="flex flex-col gap-2">{board.map(card)}</div>
      </div>
      {arrow("▼")}
      {group("Who uses it", CONSUMERS)}
      {arrow("▼ ▲")}
      <div className="flex flex-col gap-5">{rails.map((r) => group(r.title, r.items))}</div>
      <p className="text-sm font-medium">{CHOOSE_LINE}</p>
    </div>
  );
}

const ARIA =
  "Four kinds of source on the left — SQL databases, files, MCP servers and tools — each send one curved edge into a single port on the left of Invana. Invana is one board: Studio, the REST API, the CLI and Python along the top; the ontology editor and the assistant; a central ontology; governed access and observability; connections; and a graph engine speaking Cypher and Gremlin along the bottom. From a single port on its right, one edge runs to each of four users: people, AI agents, your apps and operators. Three ports on the bottom edge lead to the things around it: the graph database you run, Neo4j or Memgraph over Cypher and ArcadeDB, JanusGraph or TinkerGraph over Gremlin; the LLMs you choose, on your own machine or on your own provider account; and the OpenTelemetry Invana emits. You choose which database holds your graph, and which LLM sees it.";

export function EcosystemDiagram() {
  const { sources, rails } = build();

  return (
    <figure className="m-0">
      <Stacked sources={sources} rails={rails} />

      <div className="hidden overflow-x-auto md:block">
        <svg
          viewBox="0 0 1120 724"
          role="img"
          aria-label={ARIA}
          className="block h-auto w-full min-w-200 text-foreground"
        >
          {/* ---------------- left: what you connect ---------------- */}
          <text x={24} y={42} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={SOFT}>
            WHAT YOU CONNECT
          </text>
          <rect x={24} y={58} width={252} height={406} fill="none" stroke={BORDER} strokeWidth={1.4} />
          {sources.map((s, i) => {
            const y = SRC_TOP + i * SRC_STEP;
            const cy = y + SRC_H / 2;
            return (
              <Node key={s.label} href={s.href} label={`${s.label}: ${s.sub}`}>
                <rect x={38} y={y} width={224} height={SRC_H} fill={CARD} stroke={BORDER} strokeWidth={1.3} />
                <text x={52} y={s.sub ? cy - 4 : cy + 5} fontSize={13} fontWeight={600} fill="currentColor">
                  {s.label}
                </text>
                {s.sub && (
                  <text x={52} y={cy + 16} fontSize={11} fill={SOFT}>
                    {s.sub}
                  </text>
                )}
              </Node>
            );
          })}
          {sources.map((s, i) => (
            <g key={`in-${s.label}`}>
              <Wire d={`M${TAP_L},${srcY(i)} C315,${srcY(i)} 315,${PORT_L.y} ${PORT_L.x},${PORT_L.y}`} n={i} />
              <circle cx={TAP_L} cy={srcY(i)} r={2.6} fill={SOFT} />
            </g>
          ))}

          {/* ---------------- centre: the board ---------------- */}
          <text x={368} y={42} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={PRIMARY}>
            INVANA
          </text>
          <rect x={368} y={58} width={384} height={406} fill={MUTED} stroke={SOFT} strokeWidth={2} />

          <rect x={384} y={74} width={352} height={34} fill={MUTED} stroke={BORDER} strokeWidth={1.2} />
          <text x={560} y={96} textAnchor="middle" fontSize={11} fontWeight={500} fill="currentColor">
            {BOARD.bus}
          </text>

          {BOARD.pair.map((b, i) => (
            <Node key={b.label} href={b.href} label={`${b.label}: ${b.sub}`}>
              <rect x={384 + i * 180} y={116} width={172} height={54} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
              <text x={470 + i * 180} y={b.sub ? 141 : 148} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
                {b.label}
              </text>
              {b.sub && (
                <text x={470 + i * 180} y={159} textAnchor="middle" fontSize={11} fill={SOFT}>
                  {b.sub}
                </text>
              )}
            </Node>
          ))}

          <rect
            x={384}
            y={178}
            width={352}
            height={104}
            fill={`color-mix(in srgb, ${PRIMARY} 12%, transparent)`}
            stroke={PRIMARY}
            strokeWidth={1.8}
          />
          <text x={560} y={BOARD.core.sub ? 220 : 236} textAnchor="middle" fontSize={19} fontWeight={700} fill="currentColor">
            {BOARD.core.label}
          </text>
          {BOARD.core.sub && (
            <>
              <text x={560} y={243} textAnchor="middle" fontSize={11} fill={SOFT}>
                {BOARD.core.sub}
              </text>
              <text x={560} y={261} textAnchor="middle" fontSize={11} fill={SOFT}>
                {BOARD.core.extra}
              </text>
            </>
          )}

          {BOARD.trio.map((b, i) => (
            <Node key={b.label} href={b.href} label={`${b.label}: ${b.sub}`}>
              <rect x={384 + i * 180} y={290} width={172} height={50} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
              <text x={470 + i * 180} y={b.sub ? 312 : 320} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
                {b.label}
              </text>
              {b.sub && (
                <text x={470 + i * 180} y={329} textAnchor="middle" fontSize={11} fill={SOFT}>
                  {b.sub}
                </text>
              )}
            </Node>
          ))}

          <rect x={384} y={348} width={352} height={46} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
          <text x={560} y={BOARD.connections.sub ? 369 : 376} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
            {BOARD.connections.label}
          </text>
          {BOARD.connections.sub && (
            <text x={560} y={385} textAnchor="middle" fontSize={11} fill={SOFT}>
              {BOARD.connections.sub}
            </text>
          )}

          <Node href={BOARD.engine.href} label={`${BOARD.engine.label}: ${BOARD.engine.sub}`}>
            <rect x={384} y={402} width={352} height={46} fill={MUTED} stroke={BORDER} strokeWidth={1.2} />
            <text x={560} y={BOARD.engine.sub ? 423 : 430} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
              {BOARD.engine.label}
            </text>
            {BOARD.engine.sub && (
              <text x={560} y={439} textAnchor="middle" fontSize={11} fill={SOFT}>
                {BOARD.engine.sub}
              </text>
            )}
          </Node>

          {/* ports: one in, one out, three down */}
          <circle cx={PORT_L.x} cy={PORT_L.y} r={5} fill={PRIMARY} />
          <circle cx={PORT_R.x} cy={PORT_R.y} r={5} fill={PRIMARY} />
          {PORT_B.map((x) => (
            <circle key={x} cx={x} cy={BOARD_BOTTOM} r={5} fill={PRIMARY} />
          ))}

          {/* ---------------- edges out: one per user ---------------- */}
          {CONSUMERS.map((c, i) => (
            <g key={`out-${c.label}`}>
              <Wire d={`M${PORT_R.x},${PORT_R.y} C805,${PORT_R.y} 805,${conY(i)} ${TAP_R},${conY(i)}`} n={i + 1} />
              <circle cx={TAP_R} cy={conY(i)} r={2.6} fill={SOFT} />
            </g>
          ))}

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
                <text x={876} y={c.sub ? cy - 2 : cy + 6} fontSize={16} fontWeight={600} fill="currentColor">
                  {c.label}
                </text>
                {c.sub && (
                  <text x={876} y={cy + 18} fontSize={11} fill={SOFT}>
                    {c.sub}
                  </text>
                )}
              </g>
            );
          })}

          {/* ---------------- down: what Invana calls, and emits ---------------- */}
          {rails.map((r, n) => {
            const x = RAIL_X[n];
            const cx = x + RAIL_W / 2;
            const px = PORT_B[n];
            const top = RAIL_TOP - 2;
            return (
              <g key={r.title}>
                <path
                  d={`M${px},${BOARD_BOTTOM + 10} C${px},496 ${cx},490 ${cx},${top}`}
                  fill="none"
                  stroke={PRIMARY}
                  strokeWidth={1.5}
                />
                {r.twoWay && <Head x={px} y={BOARD_BOTTOM + 10} down={false} />}
                <Head x={cx} y={top} down />

                <Node href={r.href} label={r.title}>
                  <rect x={x} y={RAIL_TOP} width={RAIL_W} height={RAIL_H} fill="none" stroke={BORDER} strokeWidth={1.4} />
                  <text x={x + 14} y={RAIL_TOP + 17} fontSize={10.5} letterSpacing="0.16em" fontWeight={500} fill={SOFT}>
                    {r.title.toUpperCase()}
                  </text>
                  {r.items.map((m, i) => {
                    const y = RAIL_CARD_TOP + i * RAIL_CARD_STEP;
                    const cy = y + RAIL_CARD_H / 2;
                    return (
                      <g key={m.label}>
                        <rect x={x + 14} y={y} width={RAIL_W - 28} height={RAIL_CARD_H} fill={CARD} stroke={BORDER} strokeWidth={1.2} />
                        <text x={cx} y={m.sub ? cy - 3 : cy + 5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="currentColor">
                          {m.label}
                        </text>
                        {m.sub && (
                          <text x={cx} y={cy + 15} textAnchor="middle" fontSize={11} fill={SOFT}>
                            {m.sub}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </Node>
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
