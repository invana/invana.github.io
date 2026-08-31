import { Suspense } from "react";
import { getIntegrations, getCategories } from "@/lib/integrations";
import {
  IntegrationsBrowser,
  IntegrationsDirectory,
} from "@/components/integrations/browser";

export const metadata = {
  title: "Integrations",
  description:
    "Every database and model provider Invana connects to, each marked with what we have actually tested — supported, compatible, planned, or requested.",
};

export default function IntegrationsIndex() {
  const integrations = getIntegrations();
  const categories = getCategories();
  const tested = integrations.filter((i) => i.status === "supported").length;

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:gap-12">
        <div className="max-w-2xl flex-1">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Integrations
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Bring your own database and your own models. Invana connects to what
            you already run — and never hosts it.
          </p>
        </div>
        <div className="flex flex-col gap-1.5 md:items-end md:pb-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {integrations.length} connections · {tested} tested by us
          </p>
          <p className="text-sm text-muted-foreground">
            Being listed is not a claim that it works.
          </p>
        </div>
      </div>

      {/* The browser reads the filter state out of the URL, which makes it a
          dynamic hook. The fallback is the same directory rendered unfiltered,
          so the prerendered HTML still carries the whole grid — the page stays
          static and every integration stays in the crawlable markup. */}
      <Suspense
        fallback={
          <IntegrationsDirectory
            integrations={integrations}
            categories={categories}
          />
        }
      >
        <IntegrationsBrowser
          integrations={integrations}
          categories={categories}
        />
      </Suspense>
    </div>
  );
}
