import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/dk";
import {
  Band,
  PageHead,
  PageRails,
  SectionHead,
} from "@/components/marketing/section";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { openPaid } from "@/lib/platform";
import { JsonLd } from "@/components/site/json-ld";
import { pageMetadata, softwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Two editions, both self-hosted. Invana is Apache 2.0 and free — all five core features, every safety capability. Invana Enterprise adds SSO, RBAC, retention, compliance exports and an SLA, and we can host and operate it for you.",
  path: "/pricing",
});

const freeIncludes = [
  "All five core features — governed access · your graph database, no copy · ontology editor · assistant and live boards · LLM observability",
  "Self-hosted on your infrastructure",
  "Local LLMs supported through Ollama and LM Studio — prompts never have to leave your network",
  "Every safety capability: worlds, guardrails, proposals instead of writes, and a trace of every LLM and tool call",
  "Apache 2.0 — the whole platform, not a permissive client library wrapped around a commercial core",
];

const enterpriseIncludes = [
  "Everything in the open-source edition — Enterprise is a licence on the same install, not a fork",
  "SSO / OIDC",
  "Role-based access control, teams and orgs",
  "Retention policies and compliance exports",
  "SLA, support, and air-gap assistance",
  // D28: the managed option, stated as one line and nothing more — no price,
  // no SLA number, no signup flow. Capacity is one to two customers while the
  // team is one person; it is quoted per deal, never offered self-serve.
  "Runs on your infrastructure — or we host and operate it for you",
];

/**
 * REBUILT 01-09-2026 on the shared page system, and de-duplicated.
 *
 * REVISED the same day (D28): the page leads on the two editions. The h1 says
 * "free forever" by founder direction (01-09-2026), overriding the D27 phrase
 * ban for this line — see decisions/ before changing it back.
 *
 * The h1 was the single word "Pricing" — a nav label where every other page
 * leads with a sentence, while the actual news (the free self-hosted edition)
 * sat in the paragraph under it. And on a 300-word page, "Apache 2.0" appeared
 * four times and `openPaid.licence` was printed twice one screen apart: once
 * verbatim in the open-source card, once again in the closing line. The closing
 * line is now the cross-link only.
 */
export default function PricingPage() {
  return (
    <div className="relative">
      {/* The platform itself, as an entity. Only these two pages declare it —
          it is one thing, and repeating the node on every page would split it.
          The offer is the free edition, which genuinely is $0; Enterprise has no
          public price and is deliberately not modelled as a second offer. */}
      <JsonLd schema={softwareApplicationSchema()} />
      <PageRails />

      <PageHead
        eyebrow="Pricing"
        title="Two editions. The open-source one is free forever."
        lead={
          <>
            Invana is Apache 2.0 and free to run on your own infrastructure.
            Invana Enterprise is a paid licence on the same install, and it adds
            what an <span className="text-foreground">organisation</span> needs
            around the platform — not what a deployment needs.
          </>
        }
      />

      <Band id="tiers">
        <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
          {/* Open source */}
          <div className="relative flex flex-col bg-background p-6 lg:p-8">
            <CellCorners />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Invana · Open source · Apache 2.0
            </p>
            {/* The h1 carries the "free forever" line; the two cards read as
                a pair: what you get free / what an organisation pays for. */}
            <h2 className="mt-3 text-2xl font-bold">What you get free</h2>
            <p className="mt-2 max-w-2xl text-foreground">
              {openPaid.licence}
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {freeIncludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild size="lg">
                <a href="https://github.com/invana" target="_blank" rel="noreferrer">
                  Get the code →
                </a>
              </Button>
            </div>
          </div>

          {/* Enterprise */}
          <div className="relative flex flex-col bg-background p-6 lg:p-8">
            <CellCorners />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Invana Enterprise · Paid licence
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              What an organisation pays for
            </h2>
            <p className="mt-2 max-w-2xl text-foreground">
              Who may do what, how long records are kept, what the auditor gets,
              and who answers the phone.
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {enterpriseIncludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Pricing isn&rsquo;t public yet — we&rsquo;re working with a small
              number of pilot partners first.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
        </FlushGrid>

        <div className="mt-8 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
          <p className="max-w-3xl text-lg">
            <span className="font-semibold">Safety is free, scale is paid.</span>{" "}
            Nothing that keeps LLMs in bounds is behind a paywall — a platform
            whose central claim is{" "}
            <em>&ldquo;you can verify this yourself&rdquo;</em> cannot put
            verification behind a purchase order.
          </p>
        </div>
      </Band>

      {/* Was "And never — a hosted SaaS · there never will be" until 01-09-2026.
          Withdrawn as an over-promise (D27, founder): we state what Invana is,
          not what it will never be. The band now describes delivery — both
          editions self-hosted, plus the managed option (D28) in one sentence
          with no price and no signup flow. */}
      <Band id="self-hosted">
        <SectionHead eyebrow="How it is delivered" title="Self-hosted, both editions">
          You run Invana on your own infrastructure, with the model provider you
          choose — including a local one. The free edition is the whole
          platform, not a trial of it: all five core features, every safety
          capability, Apache 2.0.
          If you would rather not run Enterprise yourself, we can host and
          operate it for you.
        </SectionHead>
        <p className="mt-8 text-sm text-muted-foreground">
          {/* Read "platform page" until 31-08-2026, then "products page" while
              "platform" was retired as a page name, and "platform page" again
              from 02-09-2026 (D31). The label matches its destination. */}
          The full open-vs-paid line, feature by feature, is on the{" "}
          <Link href="/platform#open-paid" className="font-medium text-primary">
            platform page
          </Link>
          .
        </p>
      </Band>
    </div>
  );
}
