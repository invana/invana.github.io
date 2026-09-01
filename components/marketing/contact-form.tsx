"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@invana/ui";
import {
  Form,
  ObjectField,
  type FieldConfig,
  type ObjectFieldProps,
} from "@invana/forms";

/**
 * Pilot-intake form. No backend by design: submit composes a structured email
 * in the visitor's own mail client (mailto:), which also means their address
 * arrives verified.
 *
 * REWORKED 01-09-2026 (a). Two problems, both about where things sat rather
 * than what they said:
 *
 * 1. The mailto disclosure was BELOW the submit button. A visitor filled eight
 *    fields, pressed the button, and only then discovered a mail client was
 *    opening with a message they still had to send themselves. It now leads the
 *    form, framed as what it actually is — no form backend, no tracking — and
 *    the button says what pressing it does.
 * 2. Only three of the eight fields were ever needed to start a conversation.
 *    The rest are qualification, and qualification can happen in the reply, so
 *    they are optional and folded away behind one disclosure.
 *
 * MIGRATED TO @invana/forms 01-09-2026 (b). Every field below used to be a
 * native `<input>`/`<textarea>`/`<select>` styled by hand, because the site did
 * not depend on the design kit's form package. It does now, so the fields are
 * declared as data — `FieldConfig[]` — and `ObjectField` renders them. The two
 * arrays below ARE the form; there is no per-field markup left to drift from
 * the kit. See the note at the bottom for what the migration cost.
 */
const CONTACT_EMAIL = "hi@invana.io";

/**
 * The opt-out every optional select opens on, and the value the mailto treats
 * as "not answered".
 *
 * It is an option rather than a placeholder for two reasons. A Radix
 * `SelectItem` may not carry an empty value, so the native form's
 * `<option value="">` has no direct equivalent; and `ObjectField` drops
 * `FieldConfig.placeholder` for every field type except text/textarea/password
 * (see note 4 at the bottom), so a placeholder would silently render the kit's
 * own default, "Select type". As an option it also restores the native form's
 * behaviour exactly: the closed select reads "Prefer not to say".
 */
const UNANSWERED = "Prefer not to say";

/** `FieldConfig.options` wants `{label, value}`; our lists are plain strings. */
const asOptions = (values: string[]) => values.map((v) => ({ label: v, value: v }));

/** Options for an optional select: the opt-out first, then the real answers. */
const withOptOut = (values: string[]) => asOptions([UNANSWERED, ...values]);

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
 * The three fields that are actually needed to start a conversation.
 *
 * `colSpan: 2` fills the row in `ObjectField`'s default two-column grid, which
 * collapses to one column below `md` regardless.
 */
const CORE_FIELDS: FieldConfig[] = [
  {
    name: "who",
    type: "text",
    label: "Who you are",
    placeholder: "Name, role",
  },
  {
    name: "company",
    type: "text",
    label: "Company",
    placeholder: "Company or team",
  },
  {
    name: "question",
    type: "textarea",
    label: "What question should your graph answer?",
    placeholder:
      'e.g. "Which counterparties are within two hops of a sanctioned entity?" — the real question your team keeps asking',
    rows: 4,
    colSpan: 2,
  },
];

/**
 * Qualification. Optional, and folded away behind the disclosure below —
 * every one of these can be answered in the reply instead.
 *
 * The three selects are Radix now rather than native `<select>`; see
 * {@link UNANSWERED} for how the "Prefer not to say" default survived that.
 */
const QUALIFYING_FIELDS: FieldConfig[] = [
  {
    name: "database",
    type: "select",
    label: "Do you run a graph database today?",
    options: withOptOut(DATABASES),
    description:
      "“None yet” is a fine answer — bring the data, we’ll help with the rest.",
    colSpan: 2,
  },
  {
    // `orientation: 'horizontal'` is a non-wrapping flex row upstream, and
    // these four labels overflow it on a phone. Vertical until the kit's
    // CheckboxGroupField wraps.
    name: "environment",
    type: "checkbox",
    label: "Your environment",
    options: asOptions(ENVIRONMENTS),
    orientation: "vertical",
    colSpan: 2,
  },
  {
    name: "agents",
    type: "select",
    label: "AI agents in the picture?",
    options: withOptOut(AGENTS),
  },
  {
    name: "timeline",
    type: "select",
    label: "Timeline",
    options: withOptOut(TIMELINES),
  },
];

/**
 * `ObjectField` addresses fields as `${name}.${field.name}`, so the form state
 * is one nested object rather than seven flat keys. `pilot` is that parent.
 *
 * Validation moved here with the migration. The native fields carried
 * `required`, so the browser policed them with its own tooltip; `ObjectField`
 * has no per-field rules hook, so the contract is a schema and the kit's
 * `FormMessage` renders the failure under the field it belongs to.
 */
const schema = z.object({
  pilot: z.object({
    who: z.string().trim().min(1, "Please tell us who you are."),
    company: z.string().trim().min(1, "Please tell us where you work."),
    question: z
      .string()
      .trim()
      .min(1, "The question is the part we most want to read."),
    database: z.string().optional(),
    environment: z.array(z.string()).optional(),
    agents: z.string().optional(),
    timeline: z.string().optional(),
  }),
});

type PilotIntake = z.infer<typeof schema>;

const EMPTY: PilotIntake = {
  pilot: {
    who: "",
    company: "",
    question: "",
    database: UNANSWERED,
    environment: [],
    agents: UNANSWERED,
    timeline: UNANSWERED,
  },
};

/** An optional answer as it should read in the email: a dash for "not given". */
const answered = (value?: string) =>
  value && value !== UNANSWERED ? value : "—";

export function ContactForm() {
  const form = useForm<PilotIntake>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
    mode: "onSubmit",
  });

  /**
   * UPSTREAM TYPING NIT — see note 3 at the bottom of the file. `ObjectField`
   * declares `control: Control<any>`, and react-hook-form 7.81's `Control` is
   * not assignable to that from a typed form: `Control<T>` carries a
   * `ValidateForm<T>` whose `name` is a union of T's own paths, so `any` is
   * *narrower*, not wider, and the assignment fails. The cast is safe —
   * `ObjectField` only forwards the control to `<Controller>` — and it is done
   * once here rather than at each call site.
   */
  const control = form.control as unknown as ObjectFieldProps["control"];

  const onSubmit = ({ pilot }: PilotIntake) => {
    const subject = `Pilot request — ${pilot.company || "your team"} | Invana`;
    const body = [
      `Who: ${pilot.who}`,
      `Company: ${pilot.company}`,
      `Graph database today: ${answered(pilot.database)}`,
      `Environment: ${pilot.environment?.join(", ") || "—"}`,
      `AI agents: ${answered(pilot.agents)}`,
      `Timeline: ${answered(pilot.timeline)}`,
      ``,
      `The question our graph should answer:`,
      pilot.question,
    ].join("\n");
    // Opens the visitor's mail client with the message prefilled.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        /**
         * The two arbitrary variants are an upstream workaround, not styling —
         * see note 5 at the bottom. At `size="md"` the kit's `Input` is `h-10`
         * with no shadow while its `SelectTrigger` is `h-9` with `shadow-sm`,
         * so a select is 4px shorter than the text field beside it and sits
         * slightly raised on a site that is deliberately flat. Measured, not
         * eyeballed: 40px vs 36px. `role="combobox"` is what Radix puts on the
         * trigger, so the selector hits exactly the three triggers and nothing
         * else. Delete both when @invana/forms squares this up.
         */
        className="space-y-6 border border-border bg-card p-6 sm:p-8 [&_button[role=combobox]]:h-10 [&_button[role=combobox]]:shadow-none"
      >
        {/* Said first, not last. */}
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            No form backend, no tracking.
          </span>{" "}
          This writes the message into your own email client — nothing is stored
          on this site, and you send it yourself.
        </p>

        <ObjectField
          control={control}
          name="pilot"
          fields={CORE_FIELDS}
          labelPosition="top"
          size="md"
        />

        {/* Qualification, optional, folded away. Kept as native
            `<details>`/`<summary>` rather than the kit's Accordion: it is the
            semantic element for a disclosure, it needs no JavaScript, and the
            kit's Accordion group inside `ObjectField` renders open by default,
            which is the one thing this disclosure must not do. */}
        <details className="group border border-border bg-background">
          <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium marker:content-none">
            {/* aria-hidden: <summary> already announces its own expanded state,
                and "plus sign" / "minus sign" read as noise before the label. */}
            <span aria-hidden className="text-primary group-open:hidden">
              ＋{" "}
            </span>
            <span aria-hidden className="hidden text-primary group-open:inline">
              －{" "}
            </span>
            Help us come prepared{" "}
            <span className="font-normal text-muted-foreground">
              — four optional questions
            </span>
          </summary>

          <div className="border-t border-border p-4">
            <ObjectField
              control={control}
              name="pilot"
              fields={QUALIFYING_FIELDS}
              labelPosition="top"
              size="md"
            />
          </div>
        </details>

        <Button type="submit" size="lg" className="w-full">
          Open this in my email app
        </Button>
      </form>
    </Form>
  );
}

/* ---------------------------------------------------------------------------
 * DESIGN-KIT NOTE — what adopting @invana/forms actually cost (01-09-2026).
 *
 * The file used to end with a list of reasons this migration had not happened.
 * Two of the three turned out to be wrong when measured, so they are recorded
 * here corrected, not deleted — the next "we can't adopt X" note should be
 * checked the same way before it is believed.
 *
 *   - "It drags a design-system bump across every page." It did not.
 *     @invana/styling 0.0.14 → 0.0.19 is byte-identical apart from the version
 *     string, and @invana/ui 0.0.19 is purely additive over 0.0.14 (one new
 *     export, PanelStack); buttonVariants and badgeVariants are unchanged.
 *   - "lucide-react ^1 clashes with this site's ^0.469." It does not.
 *     lucide-react is a *dependency* of @invana/ui and @invana/forms, not a
 *     peer, so the kit resolves its own copy and the site keeps ^0.469.
 *   - "It peers on react-hook-form, which this site doesn't use." True, and
 *     paid: react-hook-form + @hookform/resolvers are now direct dependencies.
 *     They buy per-field validation messages the native `required` attribute
 *     could not render, so the cost bought something.
 *
 * Four upstream findings, worth fixing in the kit rather than worked around
 * here forever:
 *   1. @invana/forms ships without "use client" banners, exactly like
 *      @invana/ui — so it cannot be imported from a Server Component. This
 *      file is a client component already, but a Server Component would need
 *      the `@/components/dk` shim treatment. Fix: tsup `banner`.
 *   2. CheckboxGroupField's `orientation: 'horizontal'` is a non-wrapping flex
 *      row (`flex flex-row items-center gap-x-4`). Long option labels overflow
 *      on narrow screens with no way to opt into wrapping, which is why the
 *      environment checkboxes above stack vertically.
 *   3. `ObjectFieldProps.control` is typed `Control<any>`, which react-hook-form
 *      7.81 will not accept a typed `Control<T>` for (see the cast in the
 *      component). Fix: make `ObjectFieldProps` generic —
 *      `control: Control<TFieldValues>` — or type it `Control<any, any, any>`,
 *      so consumers with a typed form don't each need the same cast.
 *   4. A BUG, not a nit: `ObjectField` silently drops `FieldConfig.placeholder`
 *      for every field type except text, textarea and password. `renderField`
 *      builds its `common` props object without `placeholder` and only the
 *      three text cases add it back, so a `select` renders the kit's hardcoded
 *      default, "Select type", no matter what the config says. Caught on this
 *      page, where three selects each announced "Select type" to a visitor.
 *      Fix: put `placeholder: field.placeholder` in `common`.
 *
 *   5. At `size="md"` the kit's own controls disagree with each other: `Input`
 *      is `h-10` with no shadow, `SelectTrigger` is `h-9` with `shadow-sm`.
 *      A select is therefore 4px shorter than the text field beside it and
 *      slightly raised (measured on this page: 40px vs 36px). `SIZE.md` leaves
 *      both `input` and `select` empty, so the mismatch is the components'
 *      defaults showing through rather than anything the size table decides.
 *      Fix: give `SIZE.md.select` `h-10` and drop `shadow-sm` from
 *      `SelectTrigger` — it is the only control in the package that has one.
 *      Worked around on the `<form>` element above.
 *
 * A sixth, felt rather than found: `FieldConfig` has no place for validation
 * rules, so `ObjectField` cannot mark a field required. The schema above covers
 * it, but a `required?: boolean` that reached `<Controller rules>` would let
 * simple forms skip a resolver entirely.
 * ------------------------------------------------------------------------- */
