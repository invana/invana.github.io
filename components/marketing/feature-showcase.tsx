import type { ReactNode } from "react";
import { StatusChip } from "@/components/marketing/status-chip";
import { Ont } from "@/components/marketing/grounded-ask";
import { capabilityGroups } from "@/lib/platform";

/**
 * The capability surface on /platform: one row per group, alternating
 * two-column layout — the owning feature, the group's pointer and its
 * capabilities on one side, an explainer visual on the other. Visuals reuse the
 * ontology-colour device (--ont-* tokens) and the storyboard's artifact-card
 * language.
 *
 * This is now the ONLY place the capability list is rendered. The page used to
 * print every one here and then print all 22 again, verbatim, in a flat
 * "feature map" table three thousand pixels lower — the same names and the same
 * sentences from the same array, roughly 700 of the page's 2,171 words. Every
 * capability therefore carries its status chip here, including the shipping
 * ones that used to be left unmarked because the table below did that job.
 */

/* ------------------------------- visuals -------------------------------- */

function Card({ label, children, chip }: { label: string; children: ReactNode; chip?: string }) {
  return (
    <div className="border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        {chip && (
          <span className="border border-border px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {chip}
          </span>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function ModellingVisual() {
  return (
    <Card label="kyc-core · published model" chip="v14">
      <svg viewBox="0 0 460 210" className="w-full text-muted-foreground">
        <line x1="105" y1="60" x2="215" y2="60" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="255" y1="60" x2="360" y2="60" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="92" y1="80" x2="215" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="4 3" />
        <text x="160" y="52" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="currentColor">owns</text>
        <text x="307" y="52" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="currentColor">sent</text>
        <text x="132" y="132" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="currentColor">linked_to</text>
        <circle cx="85" cy="60" r="20" fill="none" style={{ stroke: "var(--ont-customer)" }} strokeWidth="2" />
        <text x="85" y="98" textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: "var(--ont-customer)" }}>Customer</text>
        <circle cx="235" cy="60" r="20" fill="none" style={{ stroke: "var(--ont-account)" }} strokeWidth="2" />
        <text x="235" y="98" textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: "var(--ont-account)" }}>Account</text>
        <circle cx="380" cy="60" r="20" fill="none" style={{ stroke: "var(--ont-payment)" }} strokeWidth="2" />
        <text x="380" y="98" textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: "var(--ont-payment)" }}>Payment</text>
        <circle cx="235" cy="165" r="20" fill="none" style={{ stroke: "var(--ont-flagged)" }} strokeWidth="2" />
        <text x="235" y="202" textAnchor="middle" fontSize="11" fontWeight="600" style={{ fill: "var(--ont-flagged)" }}>Sanctioned Entity</text>
      </svg>
    </Card>
  );
}

function ConnectingVisual() {
  return (
    <Card label="One query layer" chip="your data stays put">
      {/* Neo4j is drawn as run, the rest as on the SPI. The strip used to show
          all five identically, which read as five working connectors. */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="border border-primary/50 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
          Neo4j
        </span>
        {["Memgraph", "JanusGraph", "Neptune", "ArcadeDB"].map((db) => (
          <span key={db} className="border border-dashed border-border bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground">
            {db}
          </span>
        ))}
      </div>
      <div className="mt-3 border border-border bg-background px-3 py-2 text-center font-mono text-xs text-muted-foreground">
        ▲ solid: run end to end · dashed: on the open SPI ▲
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Sources map onto the model:{" "}
        <span className="font-mono text-xs">name:</span>{" "}
        <Ont c="customer">Meridian Trading</Ont>{" "}
        <span className="font-mono text-xs">account_no:</span>{" "}
        <Ont c="account">AC-2291</Ont>
      </p>
    </Card>
  );
}

function ExploringVisual() {
  return (
    <Card label="Canvas · 3 counterparties found" chip="expand any node">
      <svg viewBox="0 0 460 150" className="w-full text-muted-foreground">
        <line x1="80" y1="45" x2="218" y2="78" style={{ stroke: "var(--ont-flagged)" }} strokeWidth="1.5" opacity="0.5" />
        <line x1="100" y1="118" x2="218" y2="84" style={{ stroke: "var(--ont-flagged)" }} strokeWidth="1.5" opacity="0.5" />
        <line x1="368" y1="52" x2="252" y2="76" style={{ stroke: "var(--ont-flagged)" }} strokeWidth="1.5" opacity="0.5" />
        <circle cx="78" cy="42" r="15" fill="none" style={{ stroke: "var(--ont-customer)" }} strokeWidth="2" />
        <text x="78" y="24" textAnchor="middle" fontSize="10" fontWeight="600" style={{ fill: "var(--ont-customer)" }}>Meridian</text>
        <circle cx="98" cy="120" r="15" fill="none" style={{ stroke: "var(--ont-customer)" }} strokeWidth="2" />
        <text x="98" y="147" textAnchor="middle" fontSize="10" fontWeight="600" style={{ fill: "var(--ont-customer)" }}>Apex</text>
        <circle cx="372" cy="50" r="15" fill="none" style={{ stroke: "var(--ont-customer)" }} strokeWidth="2" />
        <text x="372" y="30" textAnchor="middle" fontSize="10" fontWeight="600" style={{ fill: "var(--ont-customer)" }}>Northline</text>
        <circle cx="235" cy="80" r="17" fill="none" style={{ stroke: "var(--ont-flagged)" }} strokeWidth="2.5" />
        <text x="235" y="112" textAnchor="middle" fontSize="10" fontWeight="600" style={{ fill: "var(--ont-flagged)" }}>Volkov Holdings</text>
      </svg>
      <p className="mt-3 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
        receipt: query · 112 records · model v14 · 240 ms
      </p>
    </Card>
  );
}

function AgentsVisual() {
  return (
    <Card label="agent: kyc-screener · scope" chip="enforced at grounding">
      <div className="flex flex-wrap items-center gap-2">
        <Ont c="customer">Customer</Ont>
        <Ont c="account">Account</Ont>
        <Ont c="payment">Payment</Ont>
        <span className="border border-border px-2 py-0.5 text-xs text-muted-foreground">
          Investigation · not in scope
        </span>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Effective permission = this agent&rsquo;s grant ∩ the requester&rsquo;s.
        A question outside the slice is refused before it is even asked.
      </p>
      <p className="mt-3 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
        served over MCP — to the AI tools your team already uses
      </p>
    </Card>
  );
}

function GoverningVisual() {
  return (
    <Card label="Ledger · kyc-core" chip="live">
      <div className="space-y-2 text-sm">
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate text-muted-foreground">
            <span className="font-medium text-foreground">sam</span> · person — asked about{" "}
            <Ont c="flagged">sanctioned entities</Ont>
          </p>
          <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-primary">allowed</span>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate text-muted-foreground">
            <span className="font-medium text-foreground">kyc-screener</span> · agent — same question, same record
          </p>
          <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-primary">allowed</span>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="min-w-0 truncate text-muted-foreground">
            <span className="font-medium text-foreground">kyc-screener</span> · agent — proposes merging 2{" "}
            <Ont c="customer">Customer</Ont> records
          </p>
          <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-warning">awaiting approval</span>
        </div>
      </div>
      <p className="mt-3 border-t border-border pt-2.5 font-mono text-xs text-muted-foreground">
        one record, whoever asked · exportable
      </p>
    </Card>
  );
}

function SharingVisual() {
  return (
    <Card label="domain package" chip="open format">
      <div className="border border-border bg-background p-3">
        <p className="font-mono text-sm">kyc-domain · v2.1</p>
        <p className="mt-1 text-xs text-muted-foreground">
          the model · the rules · the data mappings
        </p>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Hand it to another team — they install it and mount{" "}
        <span className="text-foreground">their own data</span> through it.
        Neither side sends the other a single record.
      </p>
    </Card>
  );
}

function SelfHostVisual() {
  return (
    <Card label="your infrastructure" chip="air-gap ok">
      <p className="font-mono text-sm text-muted-foreground">
        $ docker compose up
        <br />
        <span className="text-foreground">✓ studio running · nothing leaves your network</span>
      </p>
      <p className="mt-3 border-t border-border pt-2.5 text-sm text-muted-foreground">
        Bring your own AI provider — hosted or entirely local. Credentials
        encrypted at rest.
      </p>
    </Card>
  );
}

const visuals: Record<string, () => ReactNode> = {
  modelling: ModellingVisual,
  connecting: ConnectingVisual,
  exploring: ExploringVisual,
  agents: AgentsVisual,
  governing: GoverningVisual,
  sharing: SharingVisual,
  selfhosting: SelfHostVisual,
};

/* -------------------------------- layout --------------------------------- */

export function FeatureShowcase() {
  return (
    <div className="space-y-14 lg:space-y-16">
      {capabilityGroups.map((g, i) => {
        const Visual = visuals[g.id];
        const flip = i % 2 === 1;
        return (
          <div key={g.id} id={g.id} className="grid scroll-mt-20 items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className={flip ? "lg:order-2" : ""}>
              {/* The owning feature, named. Six of these seven groups are one
                  feature's capability set; the seventh (self-hosting) is how
                  all of them run, and says so rather than inventing a seventh
                  feature. */}
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {g.feature ?? "Every feature"}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{g.name}</h3>
              <p className="mt-2 text-foreground">{g.pointer}</p>
              <ul className="mt-5 space-y-3.5">
                {g.capabilities.map((c) => (
                  <li key={c.name} className="grid grid-cols-[auto_1fr] items-baseline gap-x-3">
                    <span className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-primary" />
                    <span className="min-w-0 text-sm">
                      <span className="font-medium">{c.name}</span>
                      <span className="ml-2 inline-block align-middle">
                        <StatusChip status={c.status} />
                      </span>
                      <span className="text-foreground"> — {c.line}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={flip ? "lg:order-1" : ""}>{Visual && <Visual />}</div>
          </div>
        );
      })}
    </div>
  );
}
