import Link from "next/link";
import { listProducts } from "@/lib/products";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-4">
        <div className="sm:col-span-1">
          <div className="text-lg font-bold text-primary">Invana</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Build systems that learn.
          </p>
        </div>
        <FooterCol title="Docs">
          {listProducts().map((p) => (
            <FooterLink key={p.id} href={`/docs/${p.id}/latest`}>
              {p.name}
            </FooterLink>
          ))}
        </FooterCol>
        <FooterCol title="Product">
          <FooterLink href="/products">Products</FooterLink>
          <FooterLink href="/solutions">Solutions</FooterLink>
          <FooterLink href="/why-invana">How we compare</FooterLink>
          <FooterLink href="/integrations">Integrations</FooterLink>
          <FooterLink href="/products">Products</FooterLink>
        </FooterCol>
        <FooterCol title="Explore">
          <FooterLink href="/docs">Docs</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href="/changelog">Changelog</FooterLink>
          <FooterLink href="/contributing">Contributing</FooterLink>
        </FooterCol>
        <FooterCol title="Company">
          <FooterLink href="/about">About</FooterLink>
          <FooterLink href="/pricing">Pricing</FooterLink>
          <FooterLink href="/opensource">Open source</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
          <FooterLink href="https://github.com/invana">GitHub</FooterLink>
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
