import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/dk";
import { Band, SectionHead } from "@/components/marketing/section";
import { LandscapeTable } from "@/components/marketing/landscape-table";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { coordinates } from "@/lib/platform";

export const metadata: Metadata = {
  title: "Why Invana",
  description:
    "How Invana differs from every neighbouring category in the AI landscape — what each does well, where it stops, and what we add on top rather than instead.",
};

const selfHosted = [
  {
    title: "The graph never leaves",
    body: "Queries run against your database, from your network. We hold no copy.",
  },
  {
    title: "The ledger never leaves",
    body: "Decision records are the sensitive artefact. They stay on your side of the boundary.",
  },
  {
    title: "Local models are first-class",
    body: "Ollama is a supported binding, not a compatibility note.",
  },
  {
    title: "No vendor between you and an audit",
    body: "When a regulator asks, you open your own database.",
  },
  {
    title: "The exit is free",
    body: "Open source, your infrastructure, standard formats. Leaving costs you nothing but the decision.",
  },
];

export default function WhyInvanaPage() {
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
            Why Invana
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl">
            Said against the actual map.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            The AI landscape has good products in every band, and several of
            them are our channel rather than our competition. Invana is not a
            better version of any of them — it occupies the seam between two of
            them that nobody else holds:{" "}
            <span className="text-foreground">
              the governed handoff from data to agents.
            </span>
          </p>
        </div>
      </section>

      {/* Coordinates */}
      <Band id="coordinates">
        <SectionHead
          eyebrow="The position"
          title="Four coordinates held together by no one else"
        >
          Any one of these is available elsewhere. The combination is not.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {coordinates.map((c, i) => (
              <div
                key={c.title}
                className="relative flex flex-col bg-background p-6"
              >
                <CellCorners />
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="pt-3 font-semibold">{c.title}</p>
                <p className="pt-2 text-sm text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* The landscape */}
      <Band id="landscape">
        <SectionHead
          eyebrow="The landscape"
          title="Every neighbouring category, read honestly"
        >
          What they genuinely do well, exactly where they stop, and what Invana
          adds on top rather than instead. Where a category is a channel or a
          client rather than a rival, it says so.
        </SectionHead>
        <div className="mt-10">
          <LandscapeTable />
        </div>
      </Band>

      {/* Domain packages */}
      <Band id="packages">
        <SectionHead
          eyebrow="The white space"
          title="The one thing with no incumbent anywhere"
        >
          A domain package is a versioned, installable bundle of an ontology,
          its skills, its agent definitions and its dataset mappings.
        </SectionHead>
        <blockquote className="mt-8 border-l-2 border-primary bg-card px-6 py-6 lg:px-8">
          <p className="max-w-3xl text-lg">
            dbt did it for analytics models. Docker Hub did it for runtimes.{" "}
            <span className="font-semibold">
              Nobody has done it for the knowledge domains agents stand on.
            </span>
          </p>
        </blockquote>
        <p className="mt-6 max-w-3xl text-muted-foreground">
          Install a KYC domain into an empty Atlas, point it at your own data
          through its mappings, and talk to it over MCP the same afternoon.
          Community packages compound in a way a closed platform structurally
          cannot copy.
        </p>
      </Band>

      {/* Self-hosted */}
      <Band id="self-hosted">
        <SectionHead
          eyebrow="Self-hosted"
          title="What running it yourself actually buys you"
        >
          Memory and context tooling is consolidating into managed clouds. We
          are going the other way, on purpose.
        </SectionHead>
        <div className="mt-10 border border-border">
          {selfHosted.map((s) => (
            <div
              key={s.title}
              className="grid gap-x-8 gap-y-1 border-b border-border px-5 py-4 last:border-b-0 lg:grid-cols-[18rem_1fr] lg:items-baseline"
            >
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </Band>

      {/* Licensing */}
      <Band id="licensing">
        <SectionHead
          eyebrow="Licensing"
          title="Free where it should be. Paid where it costs us."
        >
          The core platform is open source and self-hosted, permanently. The
          paid line is the enterprise tier — the things large organisations need
          and small ones do not.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid>
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                Free · open source, self-hosted
              </p>
              <p className="pt-3 font-semibold">The whole product</p>
              <p className="pt-2 text-sm text-muted-foreground">
                All four layers, Studio, the API, the CLI, the MCP surface and
                domain packages. Run it on a laptop, a homelab box or your own
                cluster. No seat count, no telemetry, no account.
              </p>
            </div>
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Paid · enterprise licence
              </p>
              <p className="pt-3 font-semibold">What an enterprise adds</p>
              <p className="pt-2 text-sm text-muted-foreground">
                SSO and OIDC, role separation beyond binary membership,
                retention policies, compliance-shaped exports, and support with
                a name attached to it.
              </p>
            </div>
            <div className="relative flex flex-col bg-background p-6 lg:p-8">
              <CellCorners />
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Now · design partners
              </p>
              <p className="pt-3 font-semibold">Build it with us</p>
              <p className="pt-2 text-sm text-muted-foreground">
                A small number of design partners get preview access, direct
                influence over roadmap sequencing, and help modelling their
                first domain. In exchange we want honest feedback and a
                reference.
              </p>
            </div>
          </FlushGrid>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/contact">Become a design partner</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link href="/platform">See the full feature map</Link>
          </Button>
        </div>
      </Band>
    </div>
  );
}
