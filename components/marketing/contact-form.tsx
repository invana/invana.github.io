"use client";

import { useState } from "react";
import { Button } from "@invana/ui";

const SERVICES = ["Training", "Consulting", "Product Demo"];
const CONTACT_EMAIL = "hi@invana.io";

const fieldClass =
  "w-full rounded-md border border-input bg-background px-4 py-2.5 outline-none placeholder:text-muted-foreground focus:border-primary";

export function ContactForm() {
  const [whoYouAre, setWhoYouAre] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  const toggleService = (s: string) =>
    setServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Request regarding ${
      services.join(" and ") || "your"
    } services | Invana`;
    const body = `Request details: ${description}\n\nRequest by ${whoYouAre}`;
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
      <div className="space-y-2">
        <label htmlFor="whoYouAre" className="block text-sm font-medium">
          Who you are
        </label>
        <input
          id="whoYouAre"
          type="text"
          required
          value={whoYouAre}
          onChange={(e) => setWhoYouAre(e.target.value)}
          placeholder="e.g. Ravi Raja, Founder of Invana"
          className={fieldClass}
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">
          Areas you&apos;re interested in
        </legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {SERVICES.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={services.includes(s)}
                onChange={() => toggleService(s)}
                className="size-4 rounded border-input accent-primary"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="description" className="block text-sm font-medium">
          How can we help?
        </label>
        <textarea
          id="description"
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about the problem you're trying to solve, or request a demo."
          className={fieldClass}
        />
      </div>

      <Button type="submit" size="lg">
        Send message
      </Button>
      <p className="text-sm text-muted-foreground">
        On submit, this opens your email client with the message prefilled.
      </p>
    </form>
  );
}
