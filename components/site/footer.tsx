import Link from "next/link";
import { hero } from "@/lib/platform";
import { CHANGELOG_URL, DOCS_URL, GITHUB_URL } from "@/lib/developers";

/** The site footer: the description, then Platform, Developers and Company links. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-4">
        <div className="sm:col-span-1">
          <div className="text-lg font-bold text-primary">Invana</div>
          <p className="mt-2 text-sm text-muted-foreground">{hero.description}</p>
        </div>
        <FooterCol title="Platform">
          <FooterLink href="/platform">Platform</FooterLink>
          <FooterLink href="/pricing">Pricing</FooterLink>
        </FooterCol>
        <FooterCol title="Developers">
          <FooterLink href="/developers">Developers</FooterLink>
          <FooterLink href="/developers/connectors">Connectors</FooterLink>
          <FooterLink href={DOCS_URL}>Docs ↗</FooterLink>
          <FooterLink href={GITHUB_URL}>GitHub ↗</FooterLink>
          <FooterLink href={CHANGELOG_URL}>Changelog ↗</FooterLink>
        </FooterCol>
        <FooterCol title="Company">
          <FooterLink href="/about">About</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Invana. Apache-2.0.
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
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
      <Link href={href} className="text-sm text-muted-foreground hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
