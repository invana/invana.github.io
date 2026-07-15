import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { Button, Badge } from "@/components/dk";

export const metadata = {
  title: "Pricing",
  description: "Find pricing for our products and services.",
};

const freeIncludes = [
  "All open-source tools for building knowledge graphs",
  "Connect Neo4j, JanusGraph, ArcadeDB",
  "Unified query layer (Gremlin / Cypher / SQL)",
  "Community support on GitHub",
];

const resources = [
  { label: "GitHub issues", url: "https://github.com/invana" },
  { label: "Tutorials on YouTube", url: "https://youtube.com" },
  { label: "Stories on Medium", url: "https://medium.com/invana" },
  { label: "Apache TinkerPop documentation", url: "https://tinkerpop.apache.org" },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pricing</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Find pricing for our products and services.
      </p>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {/* Free plan */}
        <div className="rounded-xl border border-border bg-card p-8">
          <Badge variant="secondary">Open source</Badge>
          <h2 className="mt-4 text-2xl font-bold">Free for open source</h2>
          <p className="mt-2 text-muted-foreground">
            Download and use our tools for building knowledge graphs, from the
            open source, for free.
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
            <Link href="/docs/invana/latest">Get Started →</Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            ❤️ Thanks to the open-source contributors who made Invana&apos;s
            vision possible, in their own way. 🙏
          </p>
        </div>

        {/* Support + resources */}
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-2xl font-bold">Need support?</h2>
            <p className="mt-2 text-muted-foreground">
              Get in touch if you need help with training, consulting, or a
              product demo.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link href="/contact">Schedule a call</Link>
            </Button>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-semibold">Resources for help</h2>
            <ul className="mt-4 space-y-2">
              {resources.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    {r.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
