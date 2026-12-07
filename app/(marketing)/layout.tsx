import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/footer";
import { getConnectors } from "@/lib/connectors";
import { buildSearchIndex } from "@/lib/search";
import { getGithubStars } from "@/lib/github";

/** The marketing shell. Server-only data (connectors, search, stars) is resolved here for the client navbar. */
export default async function MarketingLayout({ children }: { children: ReactNode }) {
  const connectors = getConnectors()
    .filter((c) => c.status === "supported" && c.logo)
    .map(({ slug, name, logo }) => ({ slug, name, logo }));
  const githubStars = await getGithubStars();

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNavbar connectors={connectors} searchIndex={buildSearchIndex()} githubStars={githubStars} />
      <main className="marketing flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
