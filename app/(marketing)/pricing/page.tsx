import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button, Badge } from "@/components/dk";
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

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pricing</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        The short version: <span className="text-foreground">the platform is
        free, forever, for everyone who runs it themselves.</span> What costs
        money is what an organisation needs around it.
      </p>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {/* Open source */}
        <div className="rounded-xl border border-border bg-card p-8">
          <Badge variant="secondary">Open source · Apache 2.0</Badge>
          <h2 className="mt-4 text-2xl font-bold">Free forever</h2>
          <p className="mt-2 text-muted-foreground">
            The whole platform — not a permissive client library wrapped around
            a commercial core.
          </p>
          <ul className="mt-6 space-y-3">
            {freeIncludes.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <a href="https://github.com/invana" target="_blank" rel="noreferrer">
              Get the code →
            </a>
          </Button>
        </div>

        {/* Enterprise */}
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-border bg-card p-8">
            <Badge variant="secondary">Enterprise</Badge>
            <h2 className="mt-4 text-2xl font-bold">
              What an organisation pays for
            </h2>
            <p className="mt-2 text-muted-foreground">
              Who may do what, how long records are kept, what the auditor
              gets, and who answers the phone.
            </p>
            <ul className="mt-6 space-y-3">
              {enterpriseIncludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Pricing isn&rsquo;t public yet — we&rsquo;re working with a small
              number of pilot partners first.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-semibold">And never</h2>
            <p className="mt-2 text-muted-foreground">
              A hosted SaaS. Invana is self-hosted by choice — your data has no
              reason to visit us, at any price.
            </p>
          </div>
        </div>
      </div>

      <blockquote className="mt-10 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
        <p className="max-w-3xl text-lg">
          <span className="font-semibold">Safety is free, scale is paid.</span>{" "}
          Nothing that makes AI safe to run is ever behind a paywall — a product
          whose central claim is <em>&ldquo;you can verify this yourself&rdquo;</em>{" "}
          cannot put verification behind a purchase order.
        </p>
      </blockquote>

      <p className="mt-6 text-sm text-muted-foreground">
        The full open-vs-paid line, feature by feature, is on the{" "}
        <Link href="/products#open-paid" className="font-medium text-primary">
          platform page
        </Link>
        . {openPaid.licence}
      </p>
    </div>
  );
}
