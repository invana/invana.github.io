"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Integration } from "@/lib/integrations";
import {
  categoryFromSlug,
  categorySlug,
} from "@/lib/integration-category";
import {
  integrationStatusLabels,
  integrationStatusOrder,
  integrationStatusRank,
  integrationStatusShort,
  type IntegrationStatus,
} from "@/lib/integration-status";
import { IntegrationStatusChip } from "@/components/integrations/status";

/**
 * The directory. Filters live in a left rail rather than in chip rows above the
 * grid: the rail scales past the ~23 entries the chips were sized for, and it
 * gives the support legend a home next to the statuses it explains instead of a
 * block the visitor has to read before seeing a single integration.
 *
 * Results are ranked by support status, not alphabetically — the five we have
 * actually tested are what a visitor should meet first.
 *
 * FILTER STATE LIVES IN THE URL (`?category=databases&status=supported&q=…`),
 * not in component state, so a filtered view survives reload, can be shared, and
 * can be linked to from elsewhere — the detail breadcrumb links back to its own
 * category this way. The rail is built from real <Link>s rather than buttons, so
 * the filters are navigable and work without waiting on hydration.
 */
export function IntegrationsBrowser(props: {
  integrations: Integration[];
  categories: string[];
}) {
  const params = useSearchParams();
  return (
    <IntegrationsDirectory
      {...props}
      category={categoryFromSlug(params.get("category"), props.categories)}
      status={asStatus(params.get("status"))}
      query={params.get("q") ?? ""}
    />
  );
}

/**
 * Presentational half — takes the filter state as plain props so the page can
 * also render it unfiltered as the Suspense fallback, which is what keeps
 * `/integrations` statically prerendered with the whole grid in its HTML.
 */
export function IntegrationsDirectory({
  integrations,
  categories,
  category = null,
  status = null,
  query = "",
}: {
  integrations: Integration[];
  categories: string[];
  category?: string | null;
  status?: IntegrationStatus | null;
  query?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Typing is local so the input never waits on a navigation; the URL is kept in
  // step with replace() (no history entry per keystroke). The effect only fires
  // when the URL changed from somewhere else — back/forward, or a rail link.
  const [draft, setDraft] = useState(query);
  useEffect(() => {
    setDraft((d) => (d === query ? d : query));
  }, [query]);

  const href = (patch: {
    category?: string | null;
    status?: IntegrationStatus | null;
    q?: string;
  }) => {
    const next = new URLSearchParams();
    const c = "category" in patch ? patch.category : category;
    const s = "status" in patch ? patch.status : status;
    const q = "q" in patch ? patch.q : draft;
    if (c) next.set("category", categorySlug(c));
    if (s) next.set("status", s);
    if (q?.trim()) next.set("q", q.trim());
    const qs = next.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  const onSearch = (value: string) => {
    setDraft(value);
    router.replace(href({ q: value }), { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = draft.trim().toLowerCase();
    return integrations
      .filter((i) => {
        if (category && i.category !== category) return false;
        if (status && i.status !== status) return false;
        if (!q) return true;
        return (
          i.name.toLowerCase().includes(q) ||
          i.tagline.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort(
        (a, b) =>
          integrationStatusRank[a.status] - integrationStatusRank[b.status] ||
          a.name.localeCompare(b.name)
      );
  }, [integrations, draft, category, status]);

  return (
    <div>
      <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex w-full items-center sm:max-w-md">
          <SearchIcon className="pointer-events-none absolute left-4 size-[18px] text-muted-foreground" />
          <input
            type="search"
            placeholder="Search databases, models, query languages"
            value={draft}
            onChange={(e) => onSearch(e.target.value)}
            className="h-12 w-full rounded-md border border-input bg-card pl-11 pr-4 text-base outline-none focus:border-primary"
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length === integrations.length
            ? `Showing all ${integrations.length}`
            : `Showing ${filtered.length} of ${integrations.length}`}
        </span>
      </div>

      <div className="mt-9 flex flex-col gap-10 lg:flex-row lg:items-start">
        <aside className="flex flex-col gap-8 lg:sticky lg:top-6 lg:w-[260px] lg:shrink-0">
          <RailGroup label="Category">
            <RailLink
              active={!category}
              count={integrations.length}
              href={href({ category: null })}
            >
              All integrations
            </RailLink>
            {categories.map((c) => (
              <RailLink
                key={c}
                active={category === c}
                count={integrations.filter((i) => i.category === c).length}
                href={href({ category: c })}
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
            >
              Any status
            </RailLink>
            {integrationStatusOrder.map((st) => (
              <RailLink
                key={st}
                active={status === st}
                count={integrations.filter((i) => i.status === st).length}
                href={href({ status: st })}
              >
                {integrationStatusLabels[st]}
              </RailLink>
            ))}
          </RailGroup>

          <dl className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
            {integrationStatusOrder.map((st) => (
              <div key={st} className="flex flex-col gap-1.5">
                <dt>
                  <IntegrationStatusChip status={st} />
                </dt>
                <dd className="text-xs leading-snug text-muted-foreground">
                  {integrationStatusShort[st]}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-2.5 rounded-lg border border-dashed border-border p-4">
            <p className="text-sm font-semibold">Not seeing yours?</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              The connector SPI is open. Open an issue, or write the connector
              yourself.
            </p>
            <a
              href="https://github.com/invana/invana/issues/new"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-primary hover:underline"
            >
              Request an integration →
            </a>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((i) => (
              <IntegrationCard key={i.slug} integration={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-20 text-center">
              <p className="text-base font-semibold">Nothing matches that.</p>
              <p className="text-sm text-muted-foreground">
                Try a broader filter, or ask us for the connector.
              </p>
              <Link
                href={pathname}
                className="mt-2 text-sm font-medium text-primary hover:underline"
              >
                Clear filters
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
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
      className="flex flex-col gap-3.5 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
    >
      <div className="flex items-start gap-3">
        <BrandMark brand={i.brand} name={i.name} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-base font-semibold leading-tight">{i.name}</span>
          <span className="text-xs text-muted-foreground">{i.category}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{i.tagline}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-0.5">
        <IntegrationStatusChip status={i.status} />
        <span className="truncate font-mono text-xs text-muted-foreground">
          {i.tags.slice(0, 2).join(" · ")}
        </span>
      </div>
    </Link>
  );
}

export function BrandMark({
  brand,
  name,
  size = "sm",
}: {
  brand?: { path: string; hex: string };
  name: string;
  size?: "sm" | "lg";
}) {
  const box =
    size === "lg"
      ? "size-15 rounded-[10px] text-xl"
      : "size-10 rounded-md text-base";
  const glyph = size === "lg" ? "size-8" : "size-[21px]";
  return (
    <div
      className={`flex shrink-0 items-center justify-center bg-muted text-foreground ${box}`}
    >
      {brand ? (
        <svg
          viewBox="0 0 24 24"
          className={glyph}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={brand.path} />
        </svg>
      ) : (
        <span className="font-bold text-muted-foreground">
          {name.charAt(0)}
        </span>
      )}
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
      <p className="px-2.5 pb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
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
  children,
}: {
  active: boolean;
  count: number;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={
        "flex items-center gap-2.5 rounded-md border px-2.5 py-1.5 text-left text-sm transition-colors lg:w-full lg:justify-between " +
        (active
          ? "border-border bg-accent font-semibold text-foreground"
          : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground")
      }
    >
      <span>{children}</span>
      <span className="font-mono text-xs opacity-75">{count}</span>
    </Link>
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
