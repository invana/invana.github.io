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
  {
    label: "Company",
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

/** Split a flat entry list into `count` balanced columns. */
function chunkColumns(entries: NavEntry[], count: number): NavGroup[] {
  const size = Math.ceil(entries.length / count);
  return Array.from({ length: count }, (_, i) => ({
    entries: entries.slice(i * size, (i + 1) * size),
  })).filter((g) => g.entries.length > 0);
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

export function SiteNavbar() {
  const products: NavEntry[] = listMarketingProducts().map((p) => ({
    href: `/products/${p.id}`,
    title: p.name,
    desc: p.tagline,
    icon: p.icon,
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
        <Link href="/" className="text-lg font-bold text-primary">
          Invana
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavDropdown
            label="Products"
            groups={chunkColumns(products, 2)}
            footer={{ href: "/products", label: "All products" }}
          />
          <NavDropdown
            label="Solutions"
            groups={solutionGroups}
            footer={{ href: "/solutions", label: "All solutions" }}
          />
          <NavDropdown label="Resources" groups={resourceGroups} />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/pricing">Pricing</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blog">Blog</Link>
          </Button>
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
