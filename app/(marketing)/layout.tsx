import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/footer";
import { getUseCases } from "@/lib/use-cases";

// Marketing shell — plain Next.js + design-kit, no Fumadocs chrome.
export default function MarketingLayout({ children }: { children: ReactNode }) {
  // Solutions = use cases; loaded here because lib/use-cases.ts is server-only.
  const solutions = getUseCases().map((u) => ({
    href: `/use-cases/${u.slug}`,
    title: u.title,
    desc: u.summary,
  }));
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNavbar solutions={solutions} />
      <main className="marketing flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
