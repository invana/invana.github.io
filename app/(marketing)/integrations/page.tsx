import {
  getIntegrations,
  getCategories,
  integrationStatusLabels,
  integrationStatusMeanings,
  integrationStatusOrder,
} from "@/lib/integrations";
import { IntegrationsBrowser } from "@/components/integrations/browser";
import { IntegrationStatusChip } from "@/components/integrations/status";

export const metadata = {
  title: "Integrations",
  description:
    "Every database and model provider Invana connects to, each marked with what we have actually tested — supported, compatible, planned, or requested.",
};

export default function IntegrationsIndex() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Integrations
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Bring your own database and your own models — Invana connects to what you
        already run and never hosts it.{" "}
        <span className="text-foreground">
          Being listed here is not a claim that it works.
        </span>{" "}
        Each one is marked with what we have actually tested.
      </p>

      <dl className="mt-8 grid gap-x-8 gap-y-4 border border-border p-5 sm:grid-cols-2">
        {integrationStatusOrder.map((st) => (
          <div key={st} className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <dt className="shrink-0">
              <IntegrationStatusChip status={st} />
              <span className="sr-only">{integrationStatusLabels[st]}</span>
            </dt>
            <dd className="text-sm text-muted-foreground">
              {integrationStatusMeanings[st]}
            </dd>
          </div>
        ))}
      </dl>
      <IntegrationsBrowser
        integrations={getIntegrations()}
        categories={getCategories()}
      />
    </div>
  );
}
