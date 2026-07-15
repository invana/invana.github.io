import type { ReactNode } from "react";
import { SiteNavbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/footer";

// Marketing shell — plain Next.js + design-kit, no Fumadocs chrome.
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNavbar />
      <main className="marketing flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
