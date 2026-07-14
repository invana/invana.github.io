import { getIntegrations, getCategories } from "@/lib/integrations";
import { IntegrationsBrowser } from "@/components/integrations/browser";

export const metadata = { title: "Integrations" };

export default function IntegrationsIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Integrations</h1>
      <p className="mt-2 text-muted-foreground">
        Connect Invana to your databases and LLM providers.
      </p>
      <IntegrationsBrowser
        integrations={getIntegrations()}
        categories={getCategories()}
      />
    </div>
  );
}
