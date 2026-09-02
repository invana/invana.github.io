import Link from "next/link";
import { hero } from "@/lib/platform";

/** Off-site: documentation moved to docs.invana.io on 31-08-2026, the changelog
 * moved into the repo the same day, and the code has always lived on GitHub.
 * None of these is a route on this site. */
const DOCS_URL = "https://docs.invana.io";
const GITHUB_URL = "https://github.com/invana";
const CHANGELOG_URL = "https://github.com/invana/invana/blob/main/CHANGELOG.md";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-4">
        <div className="sm:col-span-1">
          <div className="text-lg font-bold text-primary">Invana</div>
          {/* The ratified description, not a tagline of its own. This slot
              carried "Build systems that learn." on all 14 templates — a fourth
              tagline competing with the hero, the meta description and the social
              card. One line, one home (products.md §1). */}
          <p className="mt-2 text-sm text-muted-foreground">
            {hero.description}
          </p>
        </div>
        <FooterCol title="Platform">
          <FooterLink href="/platform">Platform</FooterLink>
          <FooterLink href="/solutions">Solutions</FooterLink>
          <FooterLink href="/why-invana">How we compare</FooterLink>
          <FooterLink href="/integrations">Integrations</FooterLink>
        </FooterCol>
        <FooterCol title="Explore">
          <FooterLink href={DOCS_URL}>Docs ↗</FooterLink>
          <FooterLink href={GITHUB_URL}>GitHub ↗</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href={CHANGELOG_URL}>Changelog ↗</FooterLink>
        </FooterCol>
        <FooterCol title="Company">
          <FooterLink href="/about">About</FooterLink>
          <FooterLink href="/pricing">Pricing</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Invana. Apache-2.0.
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 text-sm font-semibold">{title}</div>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}
