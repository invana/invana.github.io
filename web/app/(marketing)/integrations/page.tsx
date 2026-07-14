import { getIntegrations, getCategories } from "@/lib/integrations";
import { IntegrationsBrowser } from "@/components/integrations/browser";

export const metadata = { title: "Integrations" };

export default function IntegrationsIndex() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Integrations
      </h1>
      <p className="mt-4 text-muted-foreground">
        Connect Invana to your databases and LLM providers.
      </p>
      <IntegrationsBrowser
        integrations={getIntegrations()}
        categories={getCategories()}
      />
    </div>
  );
}
