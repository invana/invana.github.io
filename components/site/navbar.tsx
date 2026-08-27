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
import { layers } from "@/lib/platform";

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
        href: "/products",
        title: "Products",
        desc: "The repos you clone — Modeller, Graph Engine, Agents, Studio.",
      },
      {
        href: "/contributing",
        title: "Contributing",
        desc: "How to contribute to Invana.",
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

/** Platform mega menu — the four layers, integration logos, and quick links.
 *
 * Leads with L1-L4, not with product tiles: layers are what Invana *does*
 * (buyer-facing), products are the repos you clone (developer-facing, now under
 * Developers). Leading with products here re-created the duality D9 removed. */
function PlatformDropdown({ brands }: { brands: NavBrand[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          Platform <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto p-0">
        <div className="flex divide-x divide-border">
          {/* Platform + integrations */}
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">The four layers</p>
            <div className="grid grid-cols-2 gap-2">
              {layers.map((l) => (
                <DropdownMenuItem
                  key={l.id}
                  asChild
                  className="rounded-lg border border-border p-3"
                >
                  <Link href="/platform" className="flex items-start gap-3">
                    <span className="shrink-0 font-mono text-xs text-primary">
                      {l.code}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {l.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {l.short}
                      </span>
                    </span>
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
              { href: "/platform", title: "The four layers" },
              { href: "/why-invana", title: "How we compare" },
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
            <PlatformDropdown brands={integrationBrands} />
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
