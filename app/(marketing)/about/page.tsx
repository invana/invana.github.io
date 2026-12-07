import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import { Button } from "@/components/dk";
import {
  Band,
  PageHead,
  PageRails,
  SectionHead,
} from "@/components/marketing/section";
import { FlushGrid, CellCorners } from "@/components/marketing/flush-grid";
import { commitments, features, hero, people } from "@/lib/platform";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Why Invana exists: nine years of graph tooling, restarted in the open — one governed ontology for the people and the AI agents that decide on it.",
  path: "/about",
});

/** The sectors we are heading for, stated as direction, not as customers. */
const domainsWeAreHeadingFor = [
  "Financial services",
  "Healthcare & life sciences",
  "Manufacturing & supply chain",
  "Energy & infrastructure",
  "Commerce & media",
  "Legal, audit & compliance",
  "Public sector & research",
  "Software & security",
];

/** Why Invana exists: the story, the direction, the commitments and the people it is for. */
export default function AboutPage() {
  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Why we exist"
        title="Intelligence for the people solving humanity’s hardest problems."
        lead={
          <>
            The hardest problems run on relationships — who owns what, what
            depends on what, what moved where — and the decisions made on them
            have to be{" "}
            <span className="text-foreground">
              explainable, evidenced, and defensible
            </span>
            . Invana exists to make that possible: one governed ontology your
            people explore and your AI agents use as context.
          </>
        }
      />

      {/* The story */}
      <Band id="story">
        <SectionHead
          eyebrow="The story"
          title="Nine years of building graph tooling, in several shapes — now restarted as one open-source project, built in the open"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <p className="text-foreground">
            Invana began as data-collection tooling, became a
            graph-database-backed knowledge platform, and grew a thread that
            never changed: the graph. Along the way came the piece almost
            nobody else has — one client that speaks both major graph query
            dialects, so nothing built on it is tied to a single database
            vendor.
          </p>
          <p className="text-foreground">
            Founded by Ravi Raja Merugu, and deliberately open source and
            self-hosted: your data never visits us, the code is Apache 2.0, and
            every safety mechanism ships free. What is paid is what an
            organisation needs around it — never the software itself, and never
            a hosted service.
          </p>
        </div>
      </Band>

      {/* Where this is heading */}
      <Band id="domains">
        <SectionHead
          eyebrow="Where we’re heading"
          title="Wherever a wrong answer costs more than money — and every answer has to show its work"
        >
          Stated as direction, not as customers: we start where organisations
          already run graph data and already answer to a regulator, and grow
          outward from there, in the open.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {domainsWeAreHeadingFor.map((d) => (
              <div key={d} className="relative bg-background p-6 font-medium">
                <CellCorners />
                {d}
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* The commitments */}
      <Band id="commitments">
        <SectionHead
          eyebrow="The rules"
          title="What we hold ourselves to"
        />
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <div key={c.title} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="pt-3 font-semibold">{c.title}</p>
                <p className="pt-2 max-w-2xl text-sm text-foreground">{c.body}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* What we're building — names and a link, not the catalogue again */}
      <Band id="building">
        <SectionHead eyebrow="What we’re building" title="Five core features on one governed knowledge graph" />
        <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg font-medium">
          {features.map((f, i) => (
            <span key={f.id} className="flex items-center gap-3">
              {i > 0 && <span className="text-muted-foreground">·</span>}
              {f.title}
            </span>
          ))}
        </p>
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/platform">What each one does →</Link>
          </Button>
        </div>
      </Band>

      {/* Who uses it */}
      <Band id="people">
        <SectionHead
          eyebrow="Who uses it"
          title="Four people, four first mornings"
        >
          The jobs the platform does today, told as the people doing them.
        </SectionHead>
        <div className="mt-10">
          <FlushGrid columns="grid-cols-1 sm:grid-cols-2">
            {people.map((p) => (
              <div key={p.name} className="relative flex flex-col bg-background p-6">
                <CellCorners />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <span className="text-primary">{p.name}</span> · {p.role}
                </p>
                <p className="mt-3 max-w-2xl text-sm text-foreground">{p.story}</p>
              </div>
            ))}
          </FlushGrid>
        </div>
      </Band>

      {/* CTA */}
      <Band id="cta">
        <div className="border-l-2 border-primary bg-card px-6 py-8 lg:px-10 lg:py-10">
          <h2 className="max-w-3xl text-balance text-2xl font-medium tracking-tight sm:text-3xl">
            {hero.tagline}
          </h2>
          <div className="mt-7 flex flex-wrap gap-3">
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
      </Band>
    </div>
  );
}
