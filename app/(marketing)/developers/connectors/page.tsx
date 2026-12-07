import { getCategories, getConnectors } from "@/lib/connectors";
import { ConnectorsDirectory } from "@/components/connectors/browser";
import { PageHead, PageRails } from "@/components/marketing/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Connectors",
  description:
    "Every system Invana connects to: graph databases, LLM providers, SQL databases, files, tools and any remote MCP server, each marked supported or compatible.",
  path: "/developers/connectors",
});

export default function ConnectorsIndex() {
  const connectors = getConnectors();
  const categories = getCategories();
  const supported = connectors.filter((c) => c.status === "supported").length;

  return (
    <div className="relative">
      <PageRails />

      <PageHead
        eyebrow="Developers · Connectors"
        title="Connectors: read your data where it lives."
        lead={
          <>
            Every source Invana reaches is a connector: a package with its own
            manifest, added under Settings › Connections.{" "}
            <span className="text-foreground">
              {supported} ship with Invana and are tested by us
            </span>
            ; any remote MCP server works through one of them.
          </>
        }
      />

      <section className="relative border-t border-dashed border-border">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-4">
          <ConnectorsDirectory connectors={connectors} categories={categories} />
        </div>
      </section>
    </div>
  );
}
