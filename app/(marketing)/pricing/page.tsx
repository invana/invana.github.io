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

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Everything is open source and free forever — Apache 2.0, self-hosted, all six products. What is paid is Enterprise: SSO, RBAC, retention, compliance exports and SLA. Never SaaS.",
};

const freeIncludes = [
  "All six products — Ingestion · Modeller · Explorer · Domains · Agents · Governance",
  "Self-hosted on your infrastructure, fully air-gapped if you need it",
  "Local AI models supported — nothing has to leave your network",
  "Every safety feature: the read-only guard, the ledger, approval gates, the kill switch, the agent register",
  "Apache 2.0 — no source-available tricks, no relicensing hedge",
];

const enterpriseIncludes = [
  "SSO / OIDC",
  "Role-based access control, teams and orgs",
  "Retention policies and compliance exports",
  "SLA, support, and air-gap assistance",
];

/**
 * REBUILT 01-09-2026 on the shared page system, and de-duplicated.
 *
 * The h1 was the single word "Pricing" — a nav label where every other page
 * leads with a sentence, while the actual news (free forever if you self-host)
 * sat in the paragraph under it. And on a 300-word page, "Apache 2.0" appeared
 * four times and `openPaid.licence` was printed twice one screen apart: once
 * verbatim in the open-source card, once again in the closing line. The closing
 * line is now the cross-link only.
 */
export default function PricingPage() {
  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Pricing"
        title="Free forever, if you run it yourself."
        lead={
          <>
            The whole thing is Apache 2.0 and self-hosted. What costs money is
            what an <span className="text-foreground">organisation</span> needs
            around it — not what a deployment needs.
          </>
        }
      />

      <Band id="tiers">
        <FlushGrid columns="grid-cols-1 lg:grid-cols-2">
          {/* Open source */}
          <div className="relative flex flex-col bg-background p-6 lg:p-8">
            <CellCorners />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Open source · Apache 2.0
            </p>
            {/* Not "Free forever" — that is the h1, and the two cards read as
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
              <Button asChild size="lg" className="rounded-full">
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
              Enterprise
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
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <Link href="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
        </FlushGrid>

        <div className="mt-8 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
          <p className="max-w-3xl text-lg">
            <span className="font-semibold">Safety is free, scale is paid.</span>{" "}
            Nothing that makes AI safe to run is ever behind a paywall — a
            product whose central claim is{" "}
            <em>&ldquo;you can verify this yourself&rdquo;</em> cannot put
            verification behind a purchase order.
          </p>
        </div>
      </Band>

      <Band id="never">
        <SectionHead eyebrow="And never" title="A hosted SaaS">
          Invana is self-hosted by choice — your data has no reason to visit us,
          at any price. There is no hosted version, and there never will be.
        </SectionHead>
        <p className="mt-8 text-sm text-muted-foreground">
          {/* The link text used to read "platform page" — a word retired as a
              page name on 31-08-2026, and a label that did not match its own
              destination. */}
          The full open-vs-paid line, feature by feature, is on the{" "}
          <Link href="/products#open-paid" className="font-medium text-primary">
            products page
          </Link>
          .
        </p>
      </Band>
    </div>
  );
}
