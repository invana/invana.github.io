import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Band, SectionHead } from "@/components/marketing/section";
import { StatusLegend } from "@/components/marketing/feature-map";
import { StatusChip } from "@/components/marketing/status-chip";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { tiers, products6, featureGroups, openPaid, notOurs } from "@/lib/platform";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The six Invana products, honestly marked — five tiers of architecture, every feature marked shipping, in build or planned, and exactly what is open source versus paid.",
};

const shipping = featureGroups
  .flatMap((g) => g.features)
  .filter((f) => f.status === "shipping").length;

export default function ProductsPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl border-x border-border/70"
      />

      {/* Intro */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Products
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl">
            The whole surface, honestly marked.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Everything Invana has or intends to have, with an honest marker on
            each capability.{" "}
            <span className="text-foreground">
              Nothing here is cut, only sequenced
            </span>{" "}
            — except the things we will never build, which are stated too.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary">
              {shipping} capabilities work today
            </span>
            <Link
              href="/why-invana"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              How this compares to the rest of the landscape
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The five tiers */}
      <Band id="tiers">
        <SectionHead
          eyebrow="The architecture"
          title="Five tiers, each real before the next is announced"
        >
          Tiers are how Invana is built and in what order. The rule the plan
          enforces: no tier is announced before the tier under it is
          demonstrably solid.
        </SectionHead>
        <div className="mt-10 border border-border">
          {tiers.map((t) => (
            <div
              key={t.code}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[4rem_14rem_1fr_8rem] lg:items-baseline"
            >
              <p className="font-mono text-sm text-primary">{t.code}</p>
              <p className="font-medium">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.plain}</p>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground lg:justify-self-end">
                {t.state}
              </p>
            </div>
          ))}
        </div>
      </Band>

      {/* The six products */}
      <Band id="products">
        <SectionHead
          eyebrow="The products"
          title="Six products, defined by the job each one does"
        >
          Tiers are architecture; products are what someone opens. Knowing what
          a product is <em>not</em> responsible for is what keeps every feature
          in the right place — so each carries its boundary too. Studio, the
          workspace they all live in, is deliberately not a seventh product.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {products6.map((p) => (
              <div key={p.id} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <div className="flex items-baseline justify-between">
                  <p className="font-semibold">{p.name}</p>
                  <span className="font-mono text-xs text-muted-foreground">{p.tier}</span>
                </div>
                <p className="pt-2 flex-1 text-sm text-muted-foreground">{p.job}</p>
                <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="font-mono uppercase tracking-wider">Not its job:</span>{" "}
                  {p.notItsJob}
                </p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* The showcase */}
      <Band id="showcase">
        <SectionHead
          eyebrow="The capabilities"
          title="Seven capabilities, one platform"
        >
          Each with its pointer and a picture of the moment it exists for. The
          dense, status-by-status reference follows below.
        </SectionHead>
        <div className="mt-14">
          <FeatureShowcase />
        </div>
      </Band>

      {/* The full feature map */}
      <Band id="features">
        <SectionHead eyebrow="The feature map" title="Every feature, status by status">
          The roadmap decides these markers, not the marketing. If you are
          evaluating Invana today, filter for what is shipping.
        </SectionHead>
        <div className="mt-8">
          <StatusLegend />
        </div>
        <div className="mt-8 space-y-px">
          {featureGroups.map((g) => (
            <div key={g.id} id={g.id} className="border border-border bg-background">
              <div className="border-b border-border bg-card px-5 py-4 sm:flex sm:items-baseline sm:gap-4">
                <p className="font-semibold">{g.name}</p>
                <p className="text-sm text-muted-foreground">{g.pointer}</p>
              </div>
              <div className="divide-y divide-border">
                {g.features.map((f) => (
                  <div
                    key={f.name}
                    className="grid gap-x-8 gap-y-1 px-5 py-3.5 lg:grid-cols-[16rem_1fr_auto] lg:items-baseline"
                  >
                    <p className="font-medium">{f.name}</p>
                    <p className="text-sm text-muted-foreground">{f.line}</p>
                    <div className="lg:justify-self-end">
                      <StatusChip status={f.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Band>

      {/* Open source and paid */}
      <Band id="open-paid">
        <SectionHead eyebrow="Open source, and what is paid" title="Safety is free, scale is paid">
          {openPaid.licence}
        </SectionHead>
        <div className="mt-10 border border-border">
          {openPaid.rows.map((r) => (
            <div
              key={r.label}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[10rem_1fr]"
            >
              <p className="font-medium">{r.label}</p>
              <p className="text-sm text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-muted-foreground">{openPaid.principle}</p>
      </Band>

      {/* What Invana does not do */}
      <Band id="not-ours">
        <SectionHead eyebrow="An honest boundary" title="What Invana does not do">
          Stated plainly, because an honest boundary is worth more than a long
          feature list.
        </SectionHead>
        <div className="mt-10 border border-border">
          {notOurs.map((n) => (
            <div
              key={n.title}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[16rem_1fr]"
            >
              <p className="font-medium">{n.title}</p>
              <p className="text-sm text-muted-foreground">{n.why}</p>
            </div>
          ))}
        </div>
      </Band>

      {/* CTA */}
      <Band id="cta">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            The honest way to evaluate this page is to run what it claims.
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/invana"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Read the code on GitHub
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </Band>
    </div>
  );
}
