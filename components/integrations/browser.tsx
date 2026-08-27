"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge, Card, CardHeader, CardTitle, CardDescription } from "@invana/ui";
import type { Integration } from "@/lib/integrations";
import {
  integrationStatusLabels,
  integrationStatusOrder,
  type IntegrationStatus,
} from "@/lib/integration-status";
import { IntegrationStatusChip } from "@/components/integrations/status";

export function IntegrationsBrowser({
  integrations,
  categories,
}: {
  integrations: Integration[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<IntegrationStatus | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return integrations.filter((i) => {
      if (category && i.category !== category) return false;
      if (status && i.status !== status) return false;
      if (!q) return true;
      return (
        i.name.toLowerCase().includes(q) ||
        i.tagline.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [integrations, query, category, status]);

  return (
    <div>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <input
          type="search"
          placeholder="Search integrations…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-xs rounded-md border border-input bg-card px-4 py-2.5 text-base outline-none focus:border-primary"
        />
        <div className="flex flex-wrap gap-2">
          <Chip active={!category} onClick={() => setCategory(null)}>
            All
          </Chip>
          {categories.map((c) => (
            <Chip
              key={c}
              active={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Chip active={!status} onClick={() => setStatus(null)}>
          Any status
        </Chip>
        {integrationStatusOrder.map((st) => (
          <Chip
            key={st}
            active={status === st}
            onClick={() => setStatus(st)}
          >
            {integrationStatusLabels[st]} (
            {integrations.filter((i) => i.status === st).length})
          </Chip>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((i) => (
          <Link key={i.slug} href={`/integrations/${i.slug}`}>
            <Card className="h-full transition-colors hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BrandMark brand={i.brand} name={i.name} />
                  <div>
                    <CardTitle className="text-base">{i.name}</CardTitle>
                    <div className="text-xs text-muted-foreground">
                      {i.category}
                    </div>
                  </div>
                </div>
                <CardDescription className="mt-3">{i.tagline}</CardDescription>
                <div className="mt-3">
                  <IntegrationStatusChip status={i.status} />
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          No integrations match your search.
        </p>
      )}
    </div>
  );
}

export function BrandMark({
  brand,
  name,
}: {
  brand?: { path: string; hex: string };
  name: string;
}) {
  if (brand) {
    return (
      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={brand.path} />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-sm font-bold text-secondary-foreground">
      {name.charAt(0)}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "rounded-full border px-3 py-1 text-sm transition-colors " +
        (active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground")
      }
    >
      {children}
    </button>
  );
}
