import { Github, GitFork } from "lucide-react";
import { StatusChip } from "@/components/marketing/status-chip";
import { startingLine } from "@/lib/platform";
import { getProjects } from "@/lib/projects";

export const metadata = {
  title: "Open source",
  description: "We build in the open. Explore and contribute to our projects.",
};

export default function OpenSourcePage() {
  const projects = getProjects();
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Open source
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        We build in the open, and release most of our work under the Apache
        License 2.0. Explore and contribute to our projects.
      </p>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div
            key={p.name}
            className="flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
              <Github className="size-5" />
            </div>
            <h2 className="mt-4 font-mono text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 flex-1 text-muted-foreground">{p.description}</p>
            <div className="mt-5 flex items-center gap-4 text-sm">
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                <Github className="size-4" /> View
              </a>
              <a
                href={`${p.repo}/fork`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <GitFork className="size-4" /> Fork &amp; contribute →
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Honest build status — for the person about to clone */}
      <div className="mt-20">
        <h2 className="text-2xl font-bold tracking-tight">
          Building in the open means telling you what isn&rsquo;t built
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Verified against the source tree, not from memory. If you are
          evaluating Invana today, evaluate the left column.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <StatusChip status="shipping" />
              <p className="font-semibold">Real today — you can run it</p>
            </div>
            <ul className="mt-5 space-y-3">
              {startingLine.real.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <StatusChip status="building" />
              <p className="font-semibold">Not there yet — in the plan, not in the tree</p>
            </div>
            <ul className="mt-5 space-y-3">
              {startingLine.missing.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warning" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
