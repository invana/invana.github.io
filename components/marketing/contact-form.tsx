"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@invana/ui";
import { ChevronDown } from "lucide-react";

/**
 * Pilot-intake form. No backend by design: submit composes a structured email
 * in the visitor's own mail client (mailto:), which also means their address
 * arrives verified.
 *
 * REWORKED 01-09-2026. Two problems, both about where things sat rather than
 * what they said:
 *
 * 1. The mailto disclosure was BELOW the submit button. A visitor filled eight
 *    fields, pressed the button, and only then discovered a mail client was
 *    opening with a message they still had to send themselves. It now leads the
 *    form, framed as what it actually is — no form backend, no tracking — and
 *    the button says what pressing it does.
 * 2. Only three of the eight fields were ever needed to start a conversation.
 *    The rest are qualification, and qualification can happen in the reply, so
 *    they are optional and folded away behind one disclosure.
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

/**
 * `appearance-none` is the important part, and it is why the selects looked
 * wrong next to the text inputs.
 *
 * `@invana/ui` ships no form fields at all — no Input, Textarea, Checkbox or
 * Select (it has `RichSelect`, a Popover-based control for app chrome, and
 * `SearchInput`, but neither is a native form field). They live in
 * `@invana/forms`, which is NOT installed here — see the note at the bottom of
 * this file. So these are native elements styled with design-kit tokens.
 *
 * A native `<select>` keeps the operating system's own chrome — its own
 * rounding, its own fill, its own chevron — and ignores `background`,
 * `border-radius` and most of `border` until `appearance: none` is set. It was
 * never set. That mismatch became obvious on 01-09-2026 when the fields were
 * squared to match the site: `<input>` and `<textarea>` went square, and the
 * three `<select>`s kept macOS's rounded button beside them.
 *
 * With `appearance-none` the select loses the OS chevron too, so `SelectField`
 * below draws one and reserves `pr-10` for it.
 */
const fieldClass =
  "w-full appearance-none rounded-control border border-input bg-background px-4 py-2.5 outline-none placeholder:text-muted-foreground focus:border-primary";

/** A native <select> that matches the text fields beside it. */
function SelectField({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldClass} pr-10`}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </div>
  );
}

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
      className="space-y-6 border border-border bg-card p-6 sm:p-8"
    >
      {/* Said first, not last. */}
      <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">
          No form backend, no tracking.
        </span>{" "}
        This writes the message into your own email client — nothing is stored
        on this site, and you send it yourself.
      </p>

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

      {/* Qualification, optional, folded away. Everything below this line can
          be answered in the reply instead. */}
      <details className="group border border-border bg-background">
        <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium marker:content-none">
          {/* aria-hidden: <summary> already announces its own expanded state,
              and "plus sign" / "minus sign" read as noise before the label. */}
          <span aria-hidden className="text-primary group-open:hidden">＋ </span>
          <span aria-hidden className="hidden text-primary group-open:inline">
            －{" "}
          </span>
          Help us come prepared{" "}
          <span className="font-normal text-muted-foreground">
            — four optional questions
          </span>
        </summary>

        <div className="space-y-6 border-t border-border p-4">
          <div className="space-y-2">
            <SelectField
              id="database"
              label="Do you run a graph database today?"
              value={database}
              onChange={setDatabase}
            >
              <option value="">Prefer not to say</option>
              {DATABASES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </SelectField>
            <p className="text-xs text-muted-foreground">
              &ldquo;None yet&rdquo; is a fine answer — bring the data,
              we&rsquo;ll help with the rest.
            </p>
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
                    className="size-4 accent-primary"
                  />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <SelectField
              id="agents"
              label="AI agents in the picture?"
              value={agents}
              onChange={setAgents}
            >
              <option value="">Prefer not to say</option>
              {AGENTS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </SelectField>
            <SelectField
              id="timeline"
              label="Timeline"
              value={timeline}
              onChange={setTimeline}
            >
              <option value="">Prefer not to say</option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      </details>

      <Button type="submit" size="lg" className="w-full">
        Open this in my email app
      </Button>
    </form>
  );
}

/* ---------------------------------------------------------------------------
 * DESIGN-KIT GAP — @invana/forms is not installed here.
 *
 * The kit DOES have proper form primitives: `@invana/forms` (published, 0.0.19)
 * ships Radix-based Select, Input, Textarea, Checkbox, RadioGroup, Switch and
 * Slider. This site does not depend on it, so the three selects, two inputs and
 * one textarea above are native elements styled by hand.
 *
 * Adopting it is a real decision, not a drop-in — the reasons it has not
 * happened yet, recorded so the next person does not re-derive them:
 *   - it peers on `react-hook-form@^7`, which this site does not use and would
 *     not otherwise need for one form;
 *   - it depends on `lucide-react@^1`, a different major from the `^0.469`
 *     this site is on;
 *   - it peers on `@invana/ui` / `@invana/styling`, which are pinned here at
 *     0.0.14 against the kit's current 0.0.19 — so it likely drags a
 *     design-system bump across every page with it.
 *
 * None of that is a reason not to do it; it is a reason to do it deliberately,
 * on its own, with the site re-checked afterwards. Until then: native fields,
 * `appearance-none`, tokens.
 * ------------------------------------------------------------------------- */
