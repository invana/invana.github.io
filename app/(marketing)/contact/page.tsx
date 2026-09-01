import { Mail } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageRails, EYEBROW } from "@/components/marketing/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Start a pilot",
  description:
    "Start a pilot with Invana: preview access, roadmap influence, and help modelling your first domain — in exchange for honest feedback and a reference.",
  path: "/contact",
});

const CONTACT_EMAIL = "hi@invana.io";

/**
 * REBUILT 01-09-2026. Three separate preambles ran before a single field —
 * the pilot paragraph, a "Need support?" block and a "Let's catch up for a
 * chat" block, all saying a version of *get in touch* on the page whose only
 * job is to get in touch. One deal, stated once, then the form.
 */
const theDeal = [
  "Preview access to what is in build, and a say in what moves up the roadmap.",
  "We model your first domain with you — deciding what things mean is the hard part.",
  "In exchange: honest feedback, and a reference when it works.",
];

export default function ContactPage() {
  return (
    <div className="relative">
      <PageRails />

      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: the deal */}
          <div>
            <p className={EYEBROW}>Contact</p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
              Start a pilot with us
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              A small number of pilot partners, taken on one at a time. Just
              have a question instead? The same form works.
            </p>

            <ul className="mt-8 space-y-3 border-l-2 border-primary pl-5">
              {theDeal.map((t) => (
                <li key={t} className="max-w-xl text-foreground">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
              <Mail className="size-4 shrink-0 text-primary" />
              <span className="text-sm text-muted-foreground">
                Or write to us directly at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </span>
            </div>
          </div>

          {/* Right: the form, visible from the top */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
