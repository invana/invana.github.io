import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/footer";
import { getIntegrations } from "@/lib/integrations";

// Marketing shell — plain Next.js + design-kit, no Fumadocs chrome.
export default function MarketingLayout({ children }: { children: ReactNode }) {
  // Brand logos for the "Why Invana" mega menu (client component can't read
  // the server-only integrations module, so resolve them here).
  const integrationBrands = getIntegrations()
    .filter((i) => i.brand)
    .slice(0, 9)
    .map((i) => ({ slug: i.slug, name: i.name, path: i.brand!.path }));

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNavbar integrationBrands={integrationBrands} />
      <main className="marketing flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
