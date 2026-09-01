import { getIntegrations, getCategories, getKinds } from "@/lib/integrations";
import { IntegrationsDirectory } from "@/components/integrations/browser";
import { PageHead, PageRails } from "@/components/marketing/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Integrations",
  description:
    "Every system Invana connects to — databases, warehouses, files, business apps, datasets and model providers — each marked with what we have actually tested: supported, compatible, planned, or requested.",
  path: "/integrations",
});

export default function IntegrationsIndex() {
  const integrations = getIntegrations();
  const categories = getCategories();
  const kinds = getKinds();
  const tested = integrations.filter((i) => i.status === "supported").length;

  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Integrations"
        title="Bring your own — data, systems and models."
        /* "Being listed is not a claim that it works" used to be 13.6px muted
           text at the far right of the header, where nobody would read it. It
           is one of the best sentences on the site and it now leads. */
        lead={
          <>
            Invana connects to what you already run — and never hosts it.{" "}
            <span className="text-foreground">
              Being listed is not a claim that it works
            </span>{" "}
            — {integrations.length} connections here, {tested} of them tested by
            us against a live instance.
          </>
        }
      />

      {/*
        No <Suspense> and no fallback copy of the grid. Filter state is local
        to the directory now, seeded from the URL after mount, so this page
        renders every card exactly once instead of twice.
      */}
      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-4">
          <IntegrationsDirectory
            integrations={integrations}
            categories={categories}
            kinds={kinds}
          />
        </div>
      </section>
    </div>
  );
}
