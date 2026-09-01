"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Integration } from "@/lib/integrations";
import { categoryFromSlug, categorySlug } from "@/lib/integration-category";
import {
  integrationKindLabels,
  integrationKindOrder,
  type IntegrationKind,
} from "@/lib/integration-kind";
import {
  integrationStatusLabels,
  integrationStatusOrder,
  integrationStatusShort,
  type IntegrationStatus,
} from "@/lib/integration-status";
import { IntegrationStatusChip } from "@/components/integrations/status";
import { CellCorners } from "@/components/marketing/flush-grid";

/**
 * The directory.
 *
 * REBUILT 01-09-2026, for three reasons.
 *
 * 1. ONE RENDER. Filter state used to come from `useSearchParams`, which makes
 *    the component a dynamic hook, which needed a `<Suspense>` whose fallback
 *    was the same directory rendered unfiltered — so the served HTML carried
 *    all 23 cards TWICE (verified: every integration name appeared twice in the
 *    markup outside <script>). Duplicate DOM, duplicate paint, and duplicate
 *    body content on the page most likely to rank for connector searches. State
 *    is now local, seeded from `window.location.search` on mount and kept in the
 *    URL with `history.replaceState`. Rail items are still real anchors with
 *    real hrefs — they work before hydration and crawl — and additionally
 *    intercept the click to filter in place.
 *
 * 2. THE SITE'S VISUAL LANGUAGE. This page was an app screen wearing a
 *    marketing header: rounded panels, a 48px search field, count badges,
 *    nothing shared with the page a visitor was on two seconds earlier — and it
 *    is the page a developer is most likely to land on cold from search. Square
 *    cards on hairline rules now, with the same corner squares as every other
 *    grid on the site.
 *
 * 3. GROUPED BY WHAT WE HAVE TESTED. The default view was 23 cards of which 14
 *    are things you cannot use and 9 are explicitly "not on the roadmap". Sorted
 *    correctly, but still an undifferentiated wall. The grid is now sectioned
 *    under real <h2>s that say what each group means, so the split is legible
 *    before a single card is read — and every card stays in the HTML, which a
 *    defaulted filter would have cost.
 */
export function IntegrationsDirectory({
  integrations,
  categories,
  kinds,
}: {
  integrations: Integration[];
  categories: string[];
  kinds: IntegrationKind[];
}) {
  const [kind, setKind] = useState<IntegrationKind | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<IntegrationStatus | null>(null);
  const [draft, setDraft] = useState("");

  /* Seed from the URL once, after mount. Deep links (/integrations?status=
     supported, the detail breadcrumb, the homepage "Powered by" cards) resolve
     here rather than on the server, which is what keeps this page a single
     static render. */
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setKind(asKind(p.get("kind")));
    setCategory(categoryFromSlug(p.get("category"), categories));
    setStatus(asStatus(p.get("status")));
    setDraft(p.get("q") ?? "");
  }, [categories]);

  const search = useCallback(
    (next: {
      kind?: IntegrationKind | null;
      category?: string | null;
      status?: IntegrationStatus | null;
      q?: string;
    }) => {
      const k = "kind" in next ? next.kind! : kind;
      const c = "category" in next ? next.category! : category;
      const s = "status" in next ? next.status! : status;
      const q = "q" in next ? next.q! : draft;
      const p = new URLSearchParams();
      if (k) p.set("kind", k);
      if (c) p.set("category", categorySlug(c));
      if (s) p.set("status", s);
      if (q?.trim()) p.set("q", q.trim());
      const qs = p.toString();
      window.history.replaceState(
        null,
        "",
        qs ? `${window.location.pathname}?${qs}` : window.location.pathname
      );
    },
    [kind, category, status, draft]
  );

  /** The href a rail item points at — real, shareable, crawlable. */
  const href = (patch: {
    kind?: IntegrationKind | null;
    category?: string | null;
    status?: IntegrationStatus | null;
  }) => {
    const k = "kind" in patch ? patch.kind : kind;
    const c = "category" in patch ? patch.category : category;
    const s = "status" in patch ? patch.status : status;
    const p = new URLSearchParams();
    if (k) p.set("kind", k);
    if (c) p.set("category", categorySlug(c));
    if (s) p.set("status", s);
    if (draft.trim()) p.set("q", draft.trim());
    const qs = p.toString();
    return qs ? `/integrations?${qs}` : "/integrations";
  };

  const filtered = useMemo(() => {
    const q = draft.trim().toLowerCase();
    return integrations.filter((i) => {
      if (kind && i.kind !== kind) return false;
      if (category && i.category !== category) return false;
      if (status && i.status !== status) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.tagline.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [integrations, draft, kind, category, status]);

  /* Categories belong to a kind, so narrowing the type narrows the category
     rail with it — "Databases" has no business standing under Datasets. A
     category left dangling by a type change is dropped from the state too, or
     the grid silently filters to nothing. */
  const visibleCategories = useMemo(
    () =>
      kind
        ? categories.filter((c) =>
            integrations.some((i) => i.kind === kind && i.category === c)
          )
        : categories,
    [categories, integrations, kind]
  );

  /* Sections in support order. Empty ones are dropped, so a filtered view never
     shows a heading over nothing. */
  const sections = integrationStatusOrder
    .map((st) => ({ status: st, items: filtered.filter((i) => i.status === st) }))
    .filter((s) => s.items.length > 0);

  return (
    <div>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* `appearance-none` on the input: Safari draws its own inset shading
            and rounding on `type="search"`, which the token styling cannot
            reach — the same reason the contact form's selects looked wrong. */}
        <div className="relative flex w-full items-center sm:max-w-md">
          <SearchIcon className="pointer-events-none absolute left-4 size-4 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search integrations"
            placeholder="Search databases, models, standards"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              search({ q: e.target.value });
            }}
            className="h-11 w-full appearance-none rounded-control border border-input bg-card pl-11 pr-4 outline-none focus:border-primary"
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length === integrations.length
            ? `Showing all ${integrations.length}`
            : `Showing ${filtered.length} of ${integrations.length}`}
        </span>
      </div>

      <div className="mt-9 flex flex-col gap-10 lg:flex-row lg:items-start">
        <aside className="flex flex-col gap-8 lg:sticky lg:top-6 lg:w-65 lg:shrink-0">
          <RailGroup label="Type">
            <RailLink
              active={!kind}
              count={integrations.length}
              href={href({ kind: null, category: null })}
              onSelect={() => {
                setKind(null);
                setCategory(null);
                search({ kind: null, category: null });
              }}
            >
              Everything
            </RailLink>
            {kinds.map((k) => (
              <RailLink
                key={k}
                active={kind === k}
                count={integrations.filter((i) => i.kind === k).length}
                href={href({ kind: k, category: null })}
                onSelect={() => {
                  setKind(k);
                  setCategory(null);
                  search({ kind: k, category: null });
                }}
              >
                {integrationKindLabels[k]}
              </RailLink>
            ))}
          </RailGroup>

          <RailGroup label="Category">
            <RailLink
              active={!category}
              count={
                integrations.filter((i) => !kind || i.kind === kind).length
              }
              href={href({ category: null })}
              onSelect={() => {
                setCategory(null);
                search({ category: null });
              }}
            >
              Any category
            </RailLink>
            {visibleCategories.map((c) => (
              <RailLink
                key={c}
                active={category === c}
                count={integrations.filter((i) => i.category === c).length}
                href={href({ category: c })}
                onSelect={() => {
                  setCategory(c);
                  search({ category: c });
                }}
              >
                {c}
              </RailLink>
            ))}
          </RailGroup>

          <RailGroup label="What we have tested">
            <RailLink
              active={!status}
              count={integrations.length}
              href={href({ status: null })}
              onSelect={() => {
                setStatus(null);
                search({ status: null });
              }}
            >
              Any status
            </RailLink>
            {integrationStatusOrder.map((st) => (
              <RailLink
                key={st}
                active={status === st}
                count={integrations.filter((i) => i.status === st).length}
                href={href({ status: st })}
                onSelect={() => {
                  setStatus(st);
                  search({ status: st });
                }}
              >
                {integrationStatusLabels[st]}
              </RailLink>
            ))}
          </RailGroup>

          <div className="border border-dashed border-border p-4">
            <p className="text-sm font-semibold">Not seeing yours?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              The connector SPI is open. Open an issue, or write the connector
              yourself.
            </p>
            <a
              href="https://github.com/invana/invana/issues/new"
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 inline-block text-sm font-medium text-primary hover:underline"
            >
              Request an integration →
            </a>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-12">
          {sections.map(({ status: st, items }) => (
            <section key={st}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border pb-3">
                <h2 className="text-lg font-semibold">
                  {integrationStatusLabels[st]}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {integrationStatusShort[st]}
                </p>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {items.length}
                </span>
              </div>
              <div className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
                {items.map((i) => (
                  <IntegrationCard key={i.slug} integration={i} />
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
                  search({ category: null, status: null, q: "" });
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

function asKind(value: string | null): IntegrationKind | null {
  return integrationKindOrder.includes(value as IntegrationKind)
    ? (value as IntegrationKind)
    : null;
}

function asStatus(value: string | null): IntegrationStatus | null {
  return integrationStatusOrder.includes(value as IntegrationStatus)
    ? (value as IntegrationStatus)
    : null;
}

function IntegrationCard({ integration: i }: { integration: Integration }) {
  return (
    <Link
      href={`/integrations/${i.slug}`}
      className="group relative flex flex-col gap-3 bg-background p-5 transition-colors hover:bg-secondary/40"
    >
      <CellCorners />
      <div className="flex items-start gap-3">
        <BrandMark brand={i.brand} name={i.name} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-semibold leading-tight">{i.name}</span>
          <span className="text-xs text-muted-foreground">{i.category}</span>
        </div>
      </div>
      <p className="text-sm text-foreground">{i.tagline}</p>
      <div className="mt-auto flex flex-col gap-2 pt-0.5">
        <div className="flex items-center justify-between gap-3">
          <IntegrationStatusChip status={i.status} />
          <span className="truncate font-mono text-xs text-muted-foreground">
            {i.tags.slice(0, 2).join(" · ")}
          </span>
        </div>
        {/* Only third-party entries carry this. Silence means we wrote it —
            twenty cards each saying "by Invana" is noise, one card saying who
            else built it is information. */}
        {i.provenance && (
          <span className="truncate text-xs text-muted-foreground">
            Third-party · {i.provenance.maintainer}
          </span>
        )}
      </div>
    </Link>
  );
}

/**
 * The vendor mark, where there is one.
 *
 * There used to be a letter-avatar fallback, which meant fourteen of the
 * twenty-three cards showed a grey square with a single letter — and six of
 * them showed the same letter "A" (Anthropic, Azure OpenAI, Amazon Neptune,
 * ArcadeDB, Aerospike, Azure Cosmos). The grid read as half-finished. A
 * consistent no-logo card beats an inconsistent logo grid, so where no mark
 * exists nothing is drawn and the name carries the card.
 */
export function BrandMark({
  brand,
  name,
  size = "sm",
}: {
  brand?: { path: string; hex: string };
  name: string;
  size?: "sm" | "lg";
}) {
  if (!brand) return null;
  const box = size === "lg" ? "size-14" : "size-10";
  const glyph = size === "lg" ? "size-8" : "size-5";
  return (
    <div
      className={`flex shrink-0 items-center justify-center border border-border bg-card text-foreground ${box}`}
    >
      {/* aria-hidden, not a titled role="img": the vendor's name is rendered as
          text immediately beside every mark, and a <title> here made screen
          readers say it twice — the same duplication the status legend had. */}
      <svg viewBox="0 0 24 24" className={glyph} fill="currentColor" aria-hidden="true">
        <path d={brand.path} />
      </svg>
    </div>
  );
}

function RailGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      {/* Body face, not mono — the site's one eyebrow style. */}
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
        /* Let modified clicks (new tab, download, middle-click) do the normal
           thing; intercept only the plain one. */
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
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
