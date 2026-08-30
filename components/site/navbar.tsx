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
import { products6 } from "@/lib/platform";
import { solutions } from "@/lib/solutions";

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
        href: "/products#products",
        title: "Products",
        desc: "The six products — what each does, and what it deliberately isn't.",
      },
      {
        href: "/solutions",
        title: "Solutions",
        desc: "The nine things you can do with one governed model.",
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

/** Products mega menu — the six products (08-2026.2), integration logos, and
 * quick links. Products are what someone opens; tiers are architecture and
 * appear only as the small code beside each name. "Platform" is retired as a
 * navigation label (31-08-2026) — the two menus are Products and Solutions. */
function ProductsDropdown({ brands }: { brands: NavBrand[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          Products <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto p-0">
        <div className="flex divide-x divide-border">
          {/* Products + integrations */}
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">The six products</p>
            <div className="grid grid-cols-2 gap-2">
              {products6.map((pr) => (
                <DropdownMenuItem
                  key={pr.id}
                  asChild
                  className="rounded-lg border border-border p-3"
                >
                  <Link href="/products#products" className="flex items-start gap-3">
                    <span className="shrink-0 font-mono text-xs text-primary">
                      {pr.tier}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {pr.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {pr.job}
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
            <p className="mb-3 text-sm font-semibold">Explore</p>
            {[
              { href: "/why-invana", title: "Why Invana — how we compare" },
              { href: "/products", title: "The full feature map" },
              { href: "/solutions", title: "Solutions — what you can do" },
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

/** Solutions mega menu — the nine outcomes (solutions.md §2), in the same card
 * grid as the products menu. Outcome name leads; the technical role sits
 * underneath, because that is what an engineer searches for.
 *
 * NOTE: the plan's universal / needs-a-domain split is internal go-to-market
 * vocabulary and must never appear on a public surface. It stays in
 * `solutions.md` and in `lib/solutions.ts`; it is not rendered here. */
function SolutionsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          Solutions <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto p-0">
        <div className="flex divide-x divide-border">
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">
              What you can do with one model
            </p>
            <div className="grid grid-cols-2 gap-2">
              {solutions.map((s) => (
                <DropdownMenuItem
                  key={s.id}
                  asChild
                  className="rounded-lg border border-border p-3"
                >
                  <Link
                    href={`/solutions/${s.id}`}
                    className="flex items-start gap-3"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {s.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {s.role}
                      </span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>
          </div>

          <div className="flex w-64 flex-col p-4">
            <p className="mb-3 text-sm font-semibold">Explore</p>
            {[
              { href: "/solutions", title: "All nine solutions" },
              { href: "/products", title: "The products behind them" },
              { href: "/why-invana", title: "Why Invana — how we compare" },
              { href: "/pricing", title: "Pricing" },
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
            <ProductsDropdown brands={integrationBrands} />
            <SolutionsDropdown />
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
