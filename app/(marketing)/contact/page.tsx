import { Mail, LifeBuoy, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the Invana team.",
};

const CONTACT_EMAIL = "hi@invana.io";

const points = [
  {
    icon: LifeBuoy,
    title: "Need support?",
    body: "Get in touch if you need help with training, consulting, or a product demo.",
  },
  {
    icon: MessageSquare,
    title: "Let's catch up for a chat",
    body: "We love sharing our experience with knowledge graphs — unifying data from many sources, understanding the connections, and finding insights.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Contact</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Have questions about knowledge graphs? You&apos;re in the right place.
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        {/* Supporting copy */}
        <div className="space-y-8">
          {points.map((p) => (
            <div key={p.title} className="flex gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <p.icon className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <p className="mt-1 text-muted-foreground">{p.body}</p>
              </div>
            </div>
          ))}

          <div className="flex gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
              <Mail className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Email us</h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 inline-block font-medium text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <ContactForm />
      </div>
    </div>
  );
}
