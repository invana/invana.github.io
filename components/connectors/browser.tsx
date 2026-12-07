"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Connector } from "@/lib/connectors";
import {
  categoryFromSlug,
  categorySlug,
  connectorStatusLabels,
  connectorStatusMeanings,
  connectorStatusOrder,
  type ConnectorStatus,
} from "@/lib/connector-meta";
import { ConnectorStatusChip } from "@/components/connectors/status";
import { CellCorners } from "@/components/marketing/flush-grid";

const BASE = "/developers/connectors";

/**
 * The connector directory: search, a category rail and a status rail, then one
 * grid per category.
 *
 * Filter state lives here and is mirrored into the URL with `replaceState`, so
 * the page stays one static render and a filtered view is still shareable.
 */
export function ConnectorsDirectory({
  connectors,
  categories,
}: {
  connectors: Connector[];
  categories: string[];
}) {
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectorStatus | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setCategory(categoryFromSlug(p.get("category"), categories));
    setStatus(asStatus(p.get("status")));
    setDraft(p.get("q") ?? "");
  }, [categories]);

  const query = useCallback(
    (next: { category?: string | null; status?: ConnectorStatus | null; q?: string }) => {
      const c = "category" in next ? next.category : category;
      const s = "status" in next ? next.status : status;
      const q = "q" in next ? next.q : draft;
      const p = new URLSearchParams();
      if (c) p.set("category", categorySlug(c));
      if (s) p.set("status", s);
      if (q?.trim()) p.set("q", q.trim());
      const qs = p.toString();
      return qs ? `${BASE}?${qs}` : BASE;
    },
    [category, status, draft]
  );

  const sync = (next: Parameters<typeof query>[0]) =>
    window.history.replaceState(null, "", query(next));

  const filtered = useMemo(() => {
    const q = draft.trim().toLowerCase();
    return connectors.filter((c) => {
      if (category && c.category !== category) return false;
      if (status && c.status !== status) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [connectors, draft, category, status]);

  const sections = categories
    .map((cat) => ({ category: cat, items: filtered.filter((c) => c.category === cat) }))
    .filter((s) => s.items.length > 0);

  return (
    <div>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* `appearance-none`: Safari draws its own shading on type="search". */}
        <div className="relative flex w-full items-center sm:max-w-md">
          <SearchIcon className="pointer-events-none absolute left-4 size-4 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search connectors"
            placeholder="Search databases, LLMs, tools, MCP servers"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              sync({ q: e.target.value });
            }}
            className="h-11 w-full appearance-none rounded-control border border-input bg-card pl-11 pr-4 outline-none focus:border-primary"
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length === connectors.length
            ? `Showing all ${connectors.length}`
            : `Showing ${filtered.length} of ${connectors.length}`}
        </span>
      </div>

      <div className="mt-9 flex flex-col gap-10 lg:flex-row lg:items-start">
        <aside className="flex flex-col gap-8 lg:sticky lg:top-6 lg:w-65 lg:shrink-0">
          <RailGroup label="Category">
            <RailLink
              active={!category}
              count={connectors.length}
              href={query({ category: null })}
              onSelect={() => {
                setCategory(null);
                sync({ category: null });
              }}
            >
              Everything
            </RailLink>
            {categories.map((c) => (
              <RailLink
                key={c}
                active={category === c}
                count={connectors.filter((x) => x.category === c).length}
                href={query({ category: c })}
                onSelect={() => {
                  setCategory(c);
                  sync({ category: c });
                }}
              >
                {c}
              </RailLink>
            ))}
          </RailGroup>

          <RailGroup label="What we have tested">
            <RailLink
              active={!status}
              count={connectors.length}
              href={query({ status: null })}
              onSelect={() => {
                setStatus(null);
                sync({ status: null });
              }}
            >
              Any status
            </RailLink>
            {connectorStatusOrder.map((st) => (
              <RailLink
                key={st}
                active={status === st}
                count={connectors.filter((x) => x.status === st).length}
                href={query({ status: st })}
                onSelect={() => {
                  setStatus(st);
                  sync({ status: st });
                }}
              >
                {connectorStatusLabels[st]}
              </RailLink>
            ))}
            <div className="mt-2 flex flex-col gap-1.5 px-2.5">
              {connectorStatusOrder.map((st) => (
                <p key={st} className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {connectorStatusLabels[st]}:
                  </span>{" "}
                  {connectorStatusMeanings[st]}
                </p>
              ))}
            </div>
          </RailGroup>

          <div className="border border-dashed border-border p-4">
            <p className="text-sm font-semibold">Not seeing yours?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Any database that speaks Cypher over Bolt, or Gremlin, is a small
              connector package on a shared base. Open an issue, or write it
              yourself.
            </p>
            <a
              href="https://github.com/invana/invana/issues/new"
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-block text-sm font-medium text-primary hover:underline"
            >
              Request a connector →
            </a>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-12">
          {sections.map(({ category: cat, items }) => (
            <section key={cat}>
              <div className="flex items-baseline gap-4 border-b border-border pb-3">
                <h2 className="text-lg font-semibold">{cat}</h2>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {items.length}
                </span>
              </div>
              <div className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
                {items.map((c) => (
                  <ConnectorCard key={c.slug} connector={c} />
                ))}
              </div>
            </section>
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-20 text-center">
              <p className="text-base font-semibold">Nothing matches that.</p>
              <p className="text-sm text-muted-foreground">
                Try a broader filter, or ask us for the connector.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory(null);
                  setStatus(null);
                  setDraft("");
                  sync({ category: null, status: null, q: "" });
                }}
                className="mt-2 text-sm font-medium text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function asStatus(value: string | null): ConnectorStatus | null {
  return connectorStatusOrder.includes(value as ConnectorStatus)
    ? (value as ConnectorStatus)
    : null;
}

function ConnectorCard({ connector: c }: { connector: Connector }) {
  return (
    <Link
      href={`${BASE}/${c.slug}`}
      className="group relative flex flex-col gap-3 bg-background p-5 transition-colors hover:bg-secondary/40"
    >
      <CellCorners />
      <div className="flex items-start gap-3">
        <BrandMark connector={c} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-semibold leading-tight">{c.name}</span>
          <span className="font-mono text-xs text-muted-foreground">
            {c.provenance ? "via MCP server" : (c.package ?? "built in")}
          </span>
        </div>
      </div>
      <p className="text-sm text-foreground">{c.tagline}</p>
      <div className="mt-auto flex flex-col gap-2 pt-0.5">
        <div className="flex items-center justify-between gap-3">
          <ConnectorStatusChip status={c.status} />
          <span className="truncate font-mono text-xs text-muted-foreground">
            {c.tags.slice(0, 2).join(" · ")}
          </span>
        </div>
        {c.provenance && (
          <span className="truncate text-xs text-muted-foreground">
            Third-party · {c.provenance.maintainer}
          </span>
        )}
      </div>
    </Link>
  );
}

/** A connector's mark: its logo file, else its simple-icons glyph, else its initial. */
export function BrandMark({
  connector: c,
  size = "sm",
}: {
  connector: Pick<Connector, "name" | "logo" | "glyph">;
  size?: "sm" | "lg";
}) {
  const box = size === "lg" ? "size-14" : "size-10";
  const inner = size === "lg" ? "size-8" : "size-5";
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center border border-border bg-card text-foreground ${box}`}
    >
      {c.logo ? (
        <img src={c.logo} alt="" className={`${inner} rounded-sm bg-white object-contain p-0.5`} />
      ) : c.glyph ? (
        <svg viewBox="0 0 24 24" className={inner} fill="currentColor">
          <path d={c.glyph} />
        </svg>
      ) : (
        <span className="font-semibold">{c.name[0]}</span>
      )}
    </div>
  );
}

function RailGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-2.5 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap gap-1 lg:flex-col">{children}</div>
    </div>
  );
}

function RailLink({
  active,
  count,
  href,
  onSelect,
  children,
}: {
  active: boolean;
  count: number;
  href: string;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "true" : undefined}
      onClick={(e) => {
        // A modified click opens a new tab as usual; only a plain click filters in place.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onSelect();
      }}
      className={
        "flex items-center gap-2.5 rounded-control border px-2.5 py-1.5 text-left text-sm transition-colors lg:w-full lg:justify-between " +
        (active
          ? "border-border bg-accent font-semibold text-foreground"
          : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground")
      }
    >
      <span>{children}</span>
      <span className="font-mono text-xs tabular-nums opacity-75">{count}</span>
    </a>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}
