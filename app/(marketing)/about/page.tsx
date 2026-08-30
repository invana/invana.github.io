import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import { Badge, Button } from "@/components/dk";
import { commitments, products6, hero, people } from "@/lib/platform";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Invana exists: nine years of graph tooling, restarted in the open — one governed ontology for the people and the AI agents that decide on it.",
};

const domains = [
  "Financial crime & compliance",
  "Supply chain & logistics",
  "Healthcare & life sciences",
  "Energy & infrastructure",
  "Aerospace & engineering",
  "Public-interest research",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mx-auto max-w-5xl border-x border-dashed border-border/70"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:py-32">
          <div className="flex justify-center">
            <Badge variant="secondary" className="gap-2">
              <span className="size-1.5 rounded-full bg-primary" />
              Why we exist
            </Badge>
          </div>
          <h1 className="mx-auto mt-8 max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Intelligence for the people solving humanity&rsquo;s hardest
            problems.
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
            The hardest problems run on relationships — who owns what, what
            depends on what, what moved where — and the decisions made on them
            have to be <span className="text-foreground">explainable, evidenced, and
            defensible</span>. Invana exists to make that possible: one governed
            ontology your people explore and your AI agents use as context.
          </p>
        </div>
      </section>

      {/* The story */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The story
          </p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <p className="text-2xl font-medium leading-snug tracking-tight text-balance">
              Nine years of building graph tooling, in several shapes — now
              restarted as one open-source platform, built in the open.
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Invana began as data-collection tooling, became a
                graph-database-backed knowledge platform, and grew a thread that
                never changed: the graph. Along the way came the piece almost
                nobody else has — one client that speaks both major graph query
                dialects, so nothing built on it is tied to a single database
                vendor.
              </p>
              <p>
                Founded by Ravi Raja Merugu, and deliberately open source and
                self-hosted: your data never visits us, the code is Apache 2.0,
                and every safety mechanism ships free. What is paid is what an
                organisation needs around it — never the platform itself, and
                never a hosted service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where this is heading */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The domains we&rsquo;re building toward
          </p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
            <p className="text-2xl font-medium leading-snug tracking-tight text-balance">
              Wherever a wrong answer costs more than money — and every answer
              has to show its work.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {domains.map((d) => (
                <div
                  key={d}
                  className="rounded-lg border border-border px-4 py-4 font-medium"
                >
                  {d}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            Stated as direction, not as customers: we start where organisations
            already run graph data and already answer to a regulator — and grow
            outward from there, in the open.
          </p>
        </div>
      </section>

      {/* The commitments */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The rules we hold ourselves to
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <div key={c.title} className="rounded-xl border border-border p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-semibold">{c.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The six products, in one strip */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            What we&rsquo;re building
          </p>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Six products on one governed model — each defined by the job it
            does.
          </p>
          <ol className="mt-10 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {products6.map((p, i) => (
              <li key={p.id} className="flex items-baseline gap-4 px-5 py-4">
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
                <span className="font-medium">{p.name}</span>
                <span className="ml-auto max-w-md text-right text-sm text-muted-foreground">
                  {p.job}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/platform#products">The products, in full →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Who uses it */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Who uses it
          </p>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Four people, four first mornings — the jobs the product does today,
            told as the people doing them.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {people.map((p) => (
              <div key={p.name} className="rounded-xl border border-border p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <span className="text-primary">{p.name}</span> · {p.role}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{p.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="mx-auto max-w-3xl text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            {hero.tagline}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Start a pilot with us</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://github.com/invana" target="_blank" rel="noreferrer">
                <Github className="mr-2 size-4" />
                Building in the open
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
