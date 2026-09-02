import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Band,
  PageHead,
  PageRails,
  SectionHead,
} from "@/components/marketing/section";
import { StatusLegend } from "@/components/marketing/status-legend";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { features6, capabilityGroups, openPaid, notOurs } from "@/lib/platform";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, softwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Platform",
  description:
    "The six features of the Invana platform, honestly marked — every capability marked shipping, in build or planned, and exactly what is open source versus paid.",
  path: "/platform",
});

const allCapabilities = capabilityGroups.flatMap((g) => g.capabilities);
const shipping = allCapabilities.filter((c) => c.status === "shipping").length;

/** Statuses actually present in the listing — the legend shows only these. */
const statusesInUse = [...new Set(allCapabilities.map((c) => c.status))];

export default function PlatformPage() {
  return (
    <div className="relative">
      {/* The platform itself, as an entity. Only these two pages declare it —
          it is one thing, and repeating the node on every page would split it.
          The offer is the free edition, which genuinely is $0; Enterprise has no
          public price and is deliberately not modelled as a second offer. */}
      <JsonLd schema={softwareApplicationSchema()} />
      <PageRails />

      <PageHead
        eyebrow="Platform"
        title="One platform, six features, honestly marked."
        lead={
          <>
            Everything Invana has or intends to have, with an honest marker on
            each capability.{" "}
            <span className="text-foreground">
              Nothing here is cut, only sequenced
            </span>{" "}
            — except the things we will never build, which are stated too.
          </>
        }
      >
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
      </PageHead>

      {/* The six features */}
      <Band id="features">
        <SectionHead
          eyebrow="The features"
          title="Six features, defined by the job each one does"
        >
          Each feature is named for the job it does. Knowing what a feature is{" "}
          <em>not</em> responsible for is what keeps every capability in the
          right place — so each carries its boundary too. Studio, the workspace
          they all live in, is deliberately not a seventh.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {features6.map((f) => (
              <div key={f.id} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="font-semibold">{f.name}</p>
                <p className="pt-2 flex-1 text-sm text-foreground">{f.job}</p>
                <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="font-semibold uppercase tracking-[0.14em]">
                    Not its job:
                  </span>{" "}
                  {f.notItsJob}
                </p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/*
        The features — ONE listing.

        This page used to carry two: a showcase of all 22 capabilities with
        their visuals, headed "Seven capabilities, one platform", and then a
        flat "feature map" table printing the same 22 names and the same 22
        sentences from the same array, three thousand pixels lower. Roughly 700
        of the page's 2,171 words were the second copy. The heading also set up
        a second taxonomy — six things, then seven capabilities, with
        near-synonymous names — so a reader could not tell whether that was six
        things renamed or thirteen things.

        Now: one list, grouped by the feature that owns it, every capability
        carrying its status. The seventh group is self-hosting, which is how all
        six features run rather than a feature of its own, and says so.
      */}
      <Band id="capabilities">
        <SectionHead
          eyebrow="The capabilities"
          title="Every capability, by the feature that owns it"
        >
          Six features, six sets of capabilities — plus self-hosting, which is
          how all of them run. The markers come from the code, not from the
          marketing. If you are evaluating Invana today, read only what is
          shipping.
        </SectionHead>
        <div className="mt-8">
          <StatusLegend only={statusesInUse} />
        </div>
        <div className="mt-14">
          <FeatureShowcase />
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
              {/* max-w-2xl on the paragraph, not on the grid: the description
                  column was running to ~115 characters at the full 1224px rail,
                  well past the 45-75 a reader can track. */}
              <p className="max-w-2xl text-sm text-foreground">{r.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-muted-foreground">{openPaid.principle}</p>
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
              <p className="max-w-2xl text-sm text-foreground">{n.why}</p>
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
