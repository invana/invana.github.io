import { Github, GitFork } from "lucide-react";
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
    </div>
  );
}
