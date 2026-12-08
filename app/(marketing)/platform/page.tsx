import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Band, PageHead, PageRails, SectionHead } from "@/components/marketing/section";
import { FeatureBand } from "@/components/marketing/feature-band";
import { StatusChip } from "@/components/marketing/status-chip";
import { StatusLegend } from "@/components/marketing/status-legend";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { features, governance, interfaces, openSource } from "@/lib/platform";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, softwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Platform",
  description:
    "The five core features of Invana — governed access, your graph database with no copy, an ontology editor, the assistant and live boards, LLM observability — each marked as built today. Open source under Apache 2.0, and self-hosted.",
  path: "/platform",
});

/** The platform: the five core features in full, the ways in, and the open-source line. */
export default function PlatformPage() {
  return (
    <div className="relative">
      {/* The platform as an entity; declared on this page only. */}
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
              Invana is open source and under active development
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
        <Fragment key={f.id}>
        <Band id={f.id}>
          <FeatureBand
            id={f.id}
            header={
              <>
                <div className="flex items-center gap-3">
                  <f.icon aria-hidden className="size-7 text-primary" strokeWidth={1.75} />
                  <StatusChip status={f.status} />
                </div>
                <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight">{f.title}</h2>
                <p className="mt-3 max-w-md text-lg text-muted-foreground">{f.blurb}</p>
              </>
            }
          />
        </Band>
        {f.id === "governed-access" && (
          <Band id="governance">
            <SectionHead eyebrow="Governed AI access" title="What every agent may see, and where it may send it">
              Every LLM call and query passes one gateway. Each agent has a policy, each LLM provider and MCP server
              has a cap, the stricter wins, and the record of what was sent is yours.
            </SectionHead>
            <div className="mt-10">
              <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {governance.map((g) => (
                  <div key={g.name} className="relative flex flex-col bg-background p-6">
                    <CellCorners />
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold">{g.name}</p>
                      <StatusChip status={g.status} />
                    </div>
                    <p className="pt-2 text-sm text-foreground">{g.what}</p>
                  </div>
                ))}
              </FlushGrid>
            </div>
          </Band>
        )}
        </Fragment>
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

      <Band id="open-source">
        <SectionHead eyebrow="Open source" title="The whole platform, Apache 2.0">
          {openSource.licence}
        </SectionHead>
        <ul className="mt-10 flex max-w-3xl flex-col gap-4">
          {openSource.points.map((p) => (
            <li key={p} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
              <p className="text-foreground">{p}</p>
            </li>
          ))}
        </ul>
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
