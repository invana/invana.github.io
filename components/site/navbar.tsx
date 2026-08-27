"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@invana/ui";
import {
  Moon,
  Sun,
  ChevronDown,
  Github,
  Search,
  type LucideIcon,
} from "lucide-react";
import { listProducts } from "@/lib/products";
import { listMarketingProducts } from "@/lib/marketing-products";
import { verticals, horizontals, listSolutions } from "@/lib/solutions";

export interface NavEntry {
  href: string;
  title: string;
  desc?: string;
  icon?: LucideIcon;
}

/** Integration brand logo resolved server-side (SVG path, drawn in currentColor). */
export interface NavBrand {
  slug: string;
  name: string;
  path: string;
}

/** A dropdown column. `label` renders as a small uppercase column heading;
 * unlabeled groups are plain columns (used to split long lists). */
interface NavGroup {
  label?: string;
  entries: NavEntry[];
}

/** Featured subsets for the Solutions dropdown; the full lists live at /solutions. */
const featuredVerticals = [
  "banking-financial-services",
  "insurance",
  "healthcare-life-sciences",
  "manufacturing-industrial",
  "telecom",
  "energy-utilities",
];
const featuredHorizontals = [
  "customer-support",
  "software-engineering-it",
  "finance-accounting",
  "data-analytics",
  "compliance-risk-audit",
  "back-office-document-ops",
];

const solutionGroups: NavGroup[] = [
  {
    label: "By industry",
    entries: verticals
      .filter((v) => featuredVerticals.includes(v.slug))
      .map((v) => ({
        href: `/solutions#${v.slug}`,
        title: v.name,
        desc: v.domains,
      })),
  },
  {
    label: "By function",
    entries: horizontals
      .filter((h) => featuredHorizontals.includes(h.slug))
      .map((h) => ({
        href: `/solutions#${h.slug}`,
        title: h.name,
        desc: h.domains,
      })),
  },
  {
    label: "Use cases",
    entries: listSolutions().map((s) => ({
      href: `/solutions/${s.slug}`,
      title: s.name,
      icon: s.icon,
    })),
  },
];

const resourceGroups: NavGroup[] = [
  {
    label: "Documentation",
    entries: [
      ...listProducts().map((p) => ({
        href: `/docs/${p.id}/latest`,
        title: `${p.name} docs`,
        desc: p.description,
      })),
      {
        href: "/docs/invana/latest/extending",
        title: "Extending Invana",
        desc: "Add database connectors and new capabilities.",
      },
      {
        href: "/docs/canvas/latest/extending",
        title: "Extending Canvas",
        desc: "Custom layouts, layers, and behaviours.",
      },
    ],
  },
  {
    label: "Build",
    entries: [
      {
        href: "/integrations",
        title: "Integrations",
        desc: "Invana connects to what you already run.",
      },
      {
        href: "/opensource",
        title: "Open source",
        desc: "Explore our open-source repositories.",
      },
      {
        href: "/contributing",
        title: "Contributing",
        desc: "How to contribute to Invana.",
      },
    ],
  },
];

const developerGroups: NavGroup[] = [
  {
    entries: [
      {
        href: "/docs",
        title: "Docs",
        desc: "Guides and documentation for every product.",
      },
      {
        href: "/api-reference",
        title: "API Reference",
        desc: "Endpoints, requests, and responses.",
      },
      {
        href: "/cookbooks",
        title: "Cookbooks",
        desc: "Practical recipes and examples.",
      },
    ],
  },
];

const companyGroups: NavGroup[] = [
  {
    entries: [
      {
        href: "/about",
        title: "About",
        desc: "The purpose and the vision because of which we exist.",
      },
      {
        href: "/contact",
        title: "Contact",
        desc: "Get in touch with us.",
      },
    ],
  },
];

function NavDropdown({
  label,
  groups,
  footer,
}: {
  label: string;
  groups: NavGroup[];
  footer?: { href: string; label: string };
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          {label} <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto p-0">
        <div className="flex divide-x divide-border">
          {groups.map((g, i) => (
            <div key={g.label ?? i} className="w-64 p-2">
              {g.label && (
                <DropdownMenuLabel className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {g.label}
                </DropdownMenuLabel>
              )}
              {g.entries.map((e) => (
                <DropdownMenuItem key={e.href} asChild>
                  <Link href={e.href} className="flex items-start gap-3">
                    {e.icon && (
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                        <e.icon className="size-4" />
                      </span>
                    )}
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-medium">{e.title}</span>
                      {e.desc && (
                        <span className="line-clamp-2 text-xs text-muted-foreground">
                          {e.desc}
                        </span>
                      )}
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>
          ))}
        </div>
        {footer && (
          <div className="border-t border-border p-2">
            <DropdownMenuItem asChild>
              <Link href={footer.href} className="text-muted-foreground">
                {footer.label} →
              </Link>
            </DropdownMenuItem>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** "Why Invana" mega menu — the platform view: product tiles, integration
 * logos, and quick links (SqlDBM-style layout). */
function WhyInvanaDropdown({ brands }: { brands: NavBrand[] }) {
  const products = listMarketingProducts();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          Why Invana <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto p-0">
        <div className="flex divide-x divide-border">
          {/* Platform + integrations */}
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">Platform</p>
            <div className="grid grid-cols-2 gap-2">
              {products.map((p) => (
                <DropdownMenuItem
                  key={p.id}
                  asChild
                  className="rounded-lg border border-border p-3"
                >
                  <Link href={`/products/${p.id}`} className="flex items-center gap-3">
                    <p.icon className="size-4 shrink-0 text-primary" />
                    <span className="truncate font-medium">{p.name}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>

            <p className="mb-3 mt-5 text-sm font-semibold">Integrations</p>
            <DropdownMenuItem
              asChild
              className="rounded-lg border border-border p-3"
            >
              <Link href="/integrations" className="flex items-center gap-3">
                {brands.map((b) => (
                  <svg
                    key={b.slug}
                    viewBox="0 0 24 24"
                    className="size-5 shrink-0"
                    fill="currentColor"
                    aria-label={b.name}
                  >
                    <path d={b.path} />
                  </svg>
                ))}
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                  See all →
                </span>
              </Link>
            </DropdownMenuItem>
          </div>

          {/* Why Invana? sidebar */}
          <div className="flex w-64 flex-col p-4">
            <p className="mb-3 text-sm font-semibold">Why Invana?</p>
            {[
              { href: "/why-invana", title: "How we compare" },
              { href: "/platform", title: "Platform & feature map" },
              { href: "/products", title: "All products" },
              { href: "/integrations", title: "Integrations" },
              { href: "/opensource", title: "Open source" },
              { href: "/changelog", title: "Changelog" },
            ].map((e) => (
              <DropdownMenuItem key={e.href} asChild>
                <Link href={e.href}>{e.title}</Link>
              </DropdownMenuItem>
            ))}
            <div className="mt-4 rounded-lg bg-secondary p-4 text-center">
              <p className="text-sm font-semibold">Have questions?</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Get in touch with us.
              </p>
              <Button size="sm" className="mt-3 w-full" asChild>
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SearchButton() {
  const { enabled, setOpenSearch } = useSearchContext();
  if (!enabled) return null;
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Search"
      onClick={() => setOpenSearch(true)}
    >
      <Search className="size-4" />
    </Button>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-4 hidden dark:block" />
      <Moon className="size-4 block dark:hidden" />
    </Button>
  );
}

export function SiteNavbar({
  integrationBrands = [],
}: {
  integrationBrands?: NavBrand[];
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-lg font-bold text-primary">
            Invana
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <WhyInvanaDropdown brands={integrationBrands} />
            <NavDropdown
              label="Solutions"
              groups={solutionGroups}
              footer={{ href: "/solutions", label: "All solutions" }}
            />
            <NavDropdown label="Developers" groups={developerGroups} />
            <NavDropdown label="Resources" groups={resourceGroups} />
            <NavDropdown label="Company" groups={companyGroups} />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/pricing">Pricing</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/blog">Blog</Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
            <Link href="/changelog">Changelog</Link>
          </Button>
          <SearchButton />
          <Button variant="ghost" size="icon" asChild aria-label="GitHub">
            <a href="https://github.com/invana" target="_blank" rel="noreferrer">
              <Github className="size-4" />
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
