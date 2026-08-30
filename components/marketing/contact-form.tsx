"use client";

import { useState } from "react";
import { Button } from "@invana/ui";

/**
 * Pilot-intake form. No backend yet by design: submit composes a structured
 * email in the visitor's own mail client (mailto:), which also means their
 * address arrives verified. Fields mirror @sales' pilot qualification —
 * a graph database (or the intent), a real question, and environment needs.
 */
const CONTACT_EMAIL = "hi@invana.io";

const DATABASES = [
  "Neo4j",
  "Memgraph",
  "JanusGraph",
  "Neptune",
  "ArcadeDB",
  "Other",
  "None yet — evaluating",
];

const ENVIRONMENTS = [
  "Must be self-hosted",
  "Air-gapped environment",
  "Local AI models only",
  "Cloud is fine",
];

const AGENTS = [
  "Already running AI agents/assistants",
  "Planning to in the next year",
  "Not yet — people first",
];

const TIMELINES = ["Ready to pilot now", "This quarter", "Exploring for later"];

const fieldClass =
  "w-full rounded-md border border-input bg-background px-4 py-2.5 outline-none placeholder:text-muted-foreground focus:border-primary";

export function ContactForm() {
  const [who, setWho] = useState("");
  const [company, setCompany] = useState("");
  const [database, setDatabase] = useState("");
  const [environment, setEnvironment] = useState<string[]>([]);
  const [agents, setAgents] = useState("");
  const [timeline, setTimeline] = useState("");
  const [question, setQuestion] = useState("");

  const toggleEnv = (s: string) =>
    setEnvironment((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Pilot request — ${company || "your team"} | Invana`;
    const body = [
      `Who: ${who}`,
      `Company: ${company}`,
      `Graph database today: ${database || "—"}`,
      `Environment: ${environment.join(", ") || "—"}`,
      `AI agents: ${agents || "—"}`,
      `Timeline: ${timeline || "—"}`,
      ``,
      `The question our graph should answer:`,
      question,
    ].join("\n");
    // Opens the visitor's mail client with the message prefilled.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="who" className="block text-sm font-medium">
            Who you are
          </label>
          <input
            id="who"
            type="text"
            required
            value={who}
            onChange={(e) => setWho(e.target.value)}
            placeholder="Name, role"
            className={fieldClass}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="company" className="block text-sm font-medium">
            Company
          </label>
          <input
            id="company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or team"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="database" className="block text-sm font-medium">
          Do you run a graph database today?
        </label>
        <select
          id="database"
          required
          value={database}
          onChange={(e) => setDatabase(e.target.value)}
          className={fieldClass}
        >
          <option value="" disabled>
            Choose one
          </option>
          {DATABASES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          &ldquo;None yet&rdquo; is a fine answer — bring the data, we&rsquo;ll
          help with the rest.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="question" className="block text-sm font-medium">
          What question should your graph answer?
        </label>
        <textarea
          id="question"
          required
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder='e.g. "Which counterparties are within two hops of a sanctioned entity?" — the real question your team keeps asking'
          className={fieldClass}
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Your environment</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {ENVIRONMENTS.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={environment.includes(s)}
                onChange={() => toggleEnv(s)}
                className="size-4 rounded border-input accent-primary"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="agents" className="block text-sm font-medium">
            AI agents in the picture?
          </label>
          <select
            id="agents"
            value={agents}
            onChange={(e) => setAgents(e.target.value)}
            className={fieldClass}
          >
            <option value="">Optional</option>
            {AGENTS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="timeline" className="block text-sm font-medium">
            Timeline
          </label>
          <select
            id="timeline"
            required
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={fieldClass}
          >
            <option value="" disabled>
              Choose one
            </option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full">
        Start the conversation
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Submitting opens an email in your own mail client — nothing is stored
        on this site.
      </p>
    </form>
  );
}
