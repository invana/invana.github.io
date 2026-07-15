import Link from "next/link";
import { Button } from "@/components/dk";

export const metadata = {
  title: "About",
  description: "The purpose and the vision because of which we exist.",
};

const sections = [
  {
    emoji: "🔬",
    title: "The purpose and the vision",
    body: "Democratising knowledge graphs for everyone. We're creating an event-based intelligence engine — because we can't afford to take a bad decision. Always be curious.",
  },
  {
    emoji: "🔭",
    title: "What we believe in",
    body: "The Information Era brought tons of data to the internet. We just have to create intelligence out of it, to solve our problems — one by one. Feed your problem with enough data to find the possible solutions.",
  },
  {
    emoji: "🖍️",
    title: "What we're crafting",
    body: "We want to design and build a tool kit to simulate problems with possible solutions, and see the cost of loss and gain for any event. Let's call it a Tool Kit for Brewing Intelligence, for now.",
  },
  {
    emoji: "✨",
    title: "Open sourced with love",
    body: "One cannot do it alone. To bring together the minds of people who believe in what we believe, we've open sourced our projects on GitHub. Your contributions of code or design feedback are very much appreciated. We release most of our solutions under the Apache License, Version 2.0.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        About Invana
      </h1>
      <p className="mt-4 text-muted-foreground">
        The purpose and the vision because of which we exist.
      </p>

      <div className="mt-14 space-y-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="flex items-center gap-3 text-2xl font-semibold">
              <span aria-hidden>{s.emoji}</span>
              {s.title}
            </h2>
            <p className="mt-3 text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/opensource">See our projects</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href="https://github.com/invana" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </Button>
      </div>
    </div>
  );
}
