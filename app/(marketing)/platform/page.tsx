import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Band, PageHead, PageRails, SectionHead } from "@/components/marketing/section";
import { StatusChip } from "@/components/marketing/status-chip";
import { StatusLegend } from "@/components/marketing/status-legend";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { features, interfaces, openPaid } from "@/lib/platform";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, softwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Platform",
  description:
    "The five core features of Invana — governed access, your graph database with no copy, an ontology editor, the assistant and live boards, LLM observability — each marked as built today, and what is open source versus paid.",
  path: "/platform",
});

/** The platform: the five core features in full, the ways in, and the open-vs-paid line. */
export default function PlatformPage() {
  return (
    <div className="relative">
      {/* The platform as an entity; only /platform and /pricing declare it. */}
      <JsonLd schema={softwareApplicationSchema()} />
      <PageRails />

      <PageHead
        eyebrow="Platform"
        title="Five core features on one governed knowledge graph."
        lead={
          <>
            Connect your sources, model them, and let people and agents work
            under one set of rules.{" "}
            <span className="text-foreground">
              Invana is open source and in beta
            </span>
            , and every feature here is marked as the code stands today.
          </>
        }
      >
        <div className="mt-8">
          <StatusLegend />
        </div>
      </PageHead>

      {features.map((f) => (
        <Band key={f.id} id={f.id}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="flex items-center gap-3">
                <f.icon aria-hidden className="size-7 text-primary" strokeWidth={1.75} />
                <StatusChip status={f.status} />
              </div>
              <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight">{f.title}</h2>
              <p className="mt-3 max-w-md text-lg text-muted-foreground">{f.blurb}</p>
            </div>
            <ul className="flex flex-col gap-4 lg:pt-2">
              {f.points.map((p) => (
                <li key={p.lead} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                  <p className="text-foreground">
                    <span className="font-semibold">{p.lead}</span> {p.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Band>
      ))}

      <Band id="use-it">
        <SectionHead eyebrow="Use it your way" title="One engine, four ways in" />
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {interfaces.map((i) => (
              <div key={i.name} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{i.name}</p>
                  <StatusChip status={i.status} />
                </div>
                <p className="pt-2 text-sm text-foreground">{i.what}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
        <Link
          href="/developers/connectors"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          What it connects to
          <ArrowRight className="size-4" />
        </Link>
      </Band>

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
              <p className="max-w-2xl text-sm text-foreground">{r.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-muted-foreground">{openPaid.principle}</p>
      </Band>

      <Band id="cta">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            The honest way to evaluate this page is to run what it claims.
          </h2>
          <Link
            href="/developers#quickstart"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            Run it from source
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Band>
    </div>
  );
}
