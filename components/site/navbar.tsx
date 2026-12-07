"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@invana/ui";
import { Moon, Sun, ChevronDown, Github, Menu } from "lucide-react";
import { SiteSearch } from "@/components/site/site-search";
import { BrandMark } from "@/components/connectors/browser";
import type { SearchEntry } from "@/lib/search";
import { features } from "@/lib/platform";
import { developerResources, DOCS_URL, CHANGELOG_URL, GITHUB_URL } from "@/lib/developers";
import { GITHUB_REPO_URL, formatStars } from "@/lib/github";

/** A connector's mark for the Platform menu, resolved server-side and handed down. */
export interface NavConnector {
  slug: string;
  name: string;
  logo?: string;
  glyph?: string;
}

interface NavEntry {
  href: string;
  title: string;
  desc?: string;
}

const GET_STARTED = "/developers#quickstart";

const developerEntries: NavEntry[] = developerResources.map((r) => ({
  href: r.href,
  title: r.external ? `${r.title} ↗` : r.title,
  desc: r.desc,
}));

const companyEntries: NavEntry[] = [
  { href: "/about", title: "About", desc: "The purpose and the vision because of which we exist." },
  { href: "/contact", title: "Contact", desc: "Get in touch with us." },
];

/** The Platform menu's side rail; what the menu body does not already show. */
const platformExplore: NavEntry[] = [
  { href: "/platform", title: "The whole platform" },
  { href: "/pricing", title: "Pricing" },
  { href: DOCS_URL, title: "Docs ↗" },
  { href: GITHUB_URL, title: "Open source projects ↗" },
  { href: CHANGELOG_URL, title: "Changelog ↗" },
];

/** Opaque header menus: the kit's dropdown is a translucent glass panel by default. */
const MENU_PANEL =
  "w-auto p-0 bg-popover supports-[backdrop-filter]:bg-popover backdrop-blur-none shadow-md";

function Trigger({ label }: { label: string }) {
  return (
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="sm" className="gap-1">
        {label} <ChevronDown className="size-3.5 opacity-60" />
      </Button>
    </DropdownMenuTrigger>
  );
}

function ListDropdown({ label, entries }: { label: string; entries: NavEntry[] }) {
  return (
    <DropdownMenu>
      <Trigger label={label} />
      <DropdownMenuContent align="start" className={MENU_PANEL}>
        <div className="w-72 p-2">
          {entries.map((e) => (
            <DropdownMenuItem key={e.href} asChild>
              <Link href={e.href} className="flex flex-col items-start gap-0.5">
                <span className="font-medium">{e.title}</span>
                {e.desc && (
                  <span className="line-clamp-2 text-xs text-muted-foreground">{e.desc}</span>
                )}
              </Link>
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Platform mega menu: the five core features, the connector strip, and an Explore rail. */
function PlatformDropdown({ connectors }: { connectors: NavConnector[] }) {
  return (
    <DropdownMenu>
      <Trigger label="Platform" />
      <DropdownMenuContent align="start" className={MENU_PANEL}>
        <div className="flex divide-x divide-border">
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">Core features</p>
            <div className="grid grid-cols-2 gap-2">
              {features.map((f) => (
                <DropdownMenuItem key={f.id} asChild className="border border-border p-3">
                  <Link href={`/platform#${f.id}`} className="flex items-start gap-3">
                    <f.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{f.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">{f.blurb}</span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>

            <p className="mb-3 mt-5 text-sm font-semibold">Connectors</p>
            <DropdownMenuItem asChild className="border border-border p-3">
              <Link href="/developers/connectors" className="flex items-center gap-2">
                {connectors.slice(0, 8).map((c) => (
                  <BrandMark key={c.slug} connector={c} />
                ))}
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">See all →</span>
              </Link>
            </DropdownMenuItem>
          </div>

          <div className="flex w-64 flex-col p-4">
            <p className="mb-3 text-sm font-semibold">Explore</p>
            {platformExplore.map((e) => (
              <DropdownMenuItem key={e.href} asChild>
                <Link href={e.href}>{e.title}</Link>
              </DropdownMenuItem>
            ))}
            <div className="mt-4 bg-secondary p-4 text-center">
              <p className="text-sm font-semibold">New here?</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Clone it, point it at your graph, ask it a question.
              </p>
              <Button size="sm" className="mt-3 w-full" asChild>
                <Link href={GET_STARTED}>Get started</Link>
              </Button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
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

function MobileLink({ entry, onNavigate }: { entry: NavEntry; onNavigate: () => void }) {
  return (
    <Link
      href={entry.href}
      onClick={onNavigate}
      className="flex flex-col gap-0.5 rounded-lg px-3 py-2 hover:bg-secondary"
    >
      <span className="text-sm font-medium">{entry.title}</span>
      {entry.desc && (
        <span className="line-clamp-2 text-xs text-muted-foreground">{entry.desc}</span>
      )}
    </Link>
  );
}

function MobileSection({ value, label, children }: { value: string; label: string; children: ReactNode }) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="px-3 text-sm font-medium">{label}</AccordionTrigger>
      <AccordionContent className="pb-2">
        <div className="flex flex-col">{children}</div>
      </AccordionContent>
    </AccordionItem>
  );
}

/** Below `lg`: the same destinations in the same order, as an accordion in a sheet. */
function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <Menu className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="shrink-0 border-b border-border px-4 py-3">
          <SheetTitle className="text-left text-lg font-bold text-primary">Invana</SheetTitle>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          <Accordion type="single" collapsible className="w-full">
            <MobileSection value="platform" label="Platform">
              {features.map((f) => (
                <MobileLink
                  key={f.id}
                  entry={{ href: `/platform#${f.id}`, title: f.title, desc: f.blurb }}
                  onNavigate={close}
                />
              ))}
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Explore
              </p>
              {platformExplore.map((e) => (
                <MobileLink key={e.href} entry={{ href: e.href, title: e.title }} onNavigate={close} />
              ))}
            </MobileSection>
            <MobileSection value="developers" label="Developers">
              {developerEntries.map((e) => (
                <MobileLink key={e.href} entry={e} onNavigate={close} />
              ))}
            </MobileSection>
            <MobileSection value="company" label="Company">
              {companyEntries.map((e) => (
                <MobileLink key={e.href} entry={e} onNavigate={close} />
              ))}
            </MobileSection>
          </Accordion>

          <div className="mt-2 flex flex-col border-t border-border pt-2">
            <MobileLink entry={{ href: "/pricing", title: "Pricing" }} onNavigate={close} />
          </div>
        </div>

        <div className="shrink-0 space-y-2 border-t border-border p-4">
          <Button size="sm" className="w-full" asChild>
            <Link href={GET_STARTED} onClick={close}>
              Get started
            </Link>
          </Button>
          <Button size="sm" variant="outline" className="w-full" asChild>
            <Link href="/contact" onClick={close}>
              Contact us
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/**
 * The site header: Platform · Developers · Company · Pricing on the left; the
 * Get started CTA, search, the GitHub star button and the theme toggle on the
 * right. The desktop rail switches on at `lg`; below it, the sheet.
 */
export function SiteNavbar({
  connectors = [],
  searchIndex = [],
  githubStars = null,
}: {
  connectors?: NavConnector[];
  /** Built server-side in lib/search.ts. */
  searchIndex?: SearchEntry[];
  /** Fetched server-side in lib/github.ts; `null` hides the number. */
  githubStars?: number | null;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-2 lg:gap-4">
          <MobileNav />
          <Link href="/" className="text-lg font-bold text-primary">
            Invana
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <PlatformDropdown connectors={connectors} />
            <ListDropdown label="Developers" entries={developerEntries} />
            <ListDropdown label="Company" entries={companyEntries} />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/pricing">Pricing</Link>
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button size="sm" asChild className="hidden sm:inline-flex">
            <Link href={GET_STARTED}>Get started</Link>
          </Button>
          <SiteSearch entries={searchIndex} />
          <Button
            variant="outline"
            size="sm"
            asChild
            className="px-2 sm:px-3"
            aria-label={
              githubStars === null
                ? "Star Invana on GitHub"
                : `Star Invana on GitHub — ${githubStars} stars`
            }
          >
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
              <Github className="size-4" />
              <span className="hidden sm:inline">Star</span>
              {githubStars !== null && (
                <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                  {formatStars(githubStars)}
                </span>
              )}
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
