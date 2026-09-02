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
  DropdownMenuLabel,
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
import {
  Moon,
  Sun,
  ChevronDown,
  Github,
  Menu,
  type LucideIcon,
} from "lucide-react";
import { SiteSearch } from "@/components/site/site-search";
import type { SearchEntry } from "@/lib/search";
import { features6 } from "@/lib/platform";
import { GITHUB_REPO_URL, formatStars } from "@/lib/github";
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

/** Off-site destinations. Documentation left this site on 31-08-2026 (founder
 * directive): invana.github.io is the marketing site, docs.invana.io is the
 * documentation site, GitHub is the code. Nothing here is a route — these are
 * outbound links, and `next/link` renders absolute hrefs as plain anchors. */
const DOCS_URL = "https://docs.invana.io";
const GITHUB_URL = "https://github.com/invana";
/** The changelog left this site on 31-08-2026 (founder directive): it is
 * written where the changes are made — in the repo — and read from there, so it
 * cannot go stale relative to the code. */
const CHANGELOG_URL = "https://github.com/invana/invana/blob/main/CHANGELOG.md";

/* The "Resources" menu was removed on 31-08-2026 (founder directive). Its three
   entries did not need a menu of their own: Integrations belongs with the
   Platform and Developers menus, and Blog + Changelog are already top-level. */

const developerGroups: NavGroup[] = [
  {
    entries: [
      {
        href: DOCS_URL,
        title: "Docs ↗",
        desc: "Install, model, query — the documentation site.",
      },
      {
        href: "/integrations",
        title: "Integrations",
        desc: "Invana connects to what you already run.",
      },
      {
        href: GITHUB_URL,
        title: "Open source projects ↗",
        desc: "Every repo we build in the open — read the code, open an issue, send a patch.",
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

/** The "Explore" rails of the two mega menus — shared with the mobile sheet so
 * the two surfaces can't drift apart.
 *
 * TRIMMED 01-09-2026. The two rails carried eleven links between them, three
 * destinations twice, and entries duplicating something already visible in the
 * same panel: "Solutions" sat in the Platform rail beside the Solutions menu
 * itself, and "Integrations" sat directly under the integration logo strip.
 * Each rail now carries only what its own menu does not already show. */
const platformExplore: NavEntry[] = [
  { href: "/why-invana", title: "Why Invana — how we compare" },
  { href: "/platform", title: "The full capability map" },
  { href: DOCS_URL, title: "Docs ↗" },
  { href: GITHUB_URL, title: "Open source projects ↗" },
  { href: CHANGELOG_URL, title: "Changelog ↗" },
];

const solutionsExplore: NavEntry[] = [
  { href: "/solutions", title: "All eight solutions" },
  { href: "/platform", title: "The platform behind them" },
  { href: "/pricing", title: "Pricing" },
];

/** The design kit's DropdownMenuContent ships a glass panel — translucent
 * `bg-popover/80`, a `backdrop-blur-md` and an `shadow-xl` — which reads as a
 * glossy sheet floating over the page and lets the hero bleed through the menu.
 * The header menus are opaque surfaces instead: solid popover fill, no blur, a
 * plain shadow. Kept as one constant so the three panels cannot drift apart.
 * (If the kit ever drops the gloss from `@invana/ui`, this can go.) */
const MENU_PANEL =
  "w-auto p-0 bg-popover supports-[backdrop-filter]:bg-popover backdrop-blur-none shadow-md";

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
      <DropdownMenuContent align="start" className={MENU_PANEL}>
        <div className="flex divide-x divide-border">
          {groups.map((g, i) => (
            <div key={g.label ?? i} className="w-64 p-2">
              {g.label && (
                <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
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

/** Platform mega menu — the six features (08-2026.2), integration logos, and
 * quick links. A feature is what someone opens, so each card carries the name
 * and the job — no build-order code (the T1–T5 tiers are internal and were
 * pulled from every surface on 31-08-2026).
 *
 * The label was "Products" from 31-08-2026 to 02-09-2026, when D31 reversed it:
 * the hero calls Invana an "Open-source platform", so the menu it points at is
 * the Platform and the six inside it are its features. The two menus are
 * Platform and Solutions. */
function PlatformDropdown({ brands }: { brands: NavBrand[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1">
          Platform <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className={MENU_PANEL}>
        <div className="flex divide-x divide-border">
          {/* Features + integrations */}
          <div className="w-lg p-4">
            <p className="mb-3 text-sm font-semibold">The six features</p>
            <div className="grid grid-cols-2 gap-2">
              {features6.map((ft) => (
                <DropdownMenuItem
                  key={ft.id}
                  asChild
                  className="border border-border p-3"
                >
                  <Link href="/platform#features" className="flex items-start gap-3">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {ft.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {ft.job}
                      </span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>

            <p className="mb-3 mt-5 text-sm font-semibold">Integrations</p>
            <DropdownMenuItem
              asChild
              className="border border-border p-3"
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
            {platformExplore.map((e) => (
              <DropdownMenuItem key={e.href} asChild>
                <Link href={e.href}>{e.title}</Link>
              </DropdownMenuItem>
            ))}
            {/* Both mega menus used to end with the identical "Have questions?
                / Contact us" card — the same promo twice in one header. Each
                now carries the next step that fits its own menu. */}
            <div className="mt-4 bg-secondary p-4 text-center">
              <p className="text-sm font-semibold">New here?</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Clone it, point it at your graph, ask it a question.
              </p>
              <Button size="sm" className="mt-3 w-full" asChild>
                <Link href="/get-started">Get started</Link>
              </Button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Solutions mega menu — the eight outcomes (solutions.md §2), in the same card
 * grid as the platform menu. Outcome name leads; the technical role sits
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
      <DropdownMenuContent align="start" className={MENU_PANEL}>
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
                  className="border border-border p-3"
                >
                  <Link
                    href={`/solutions#${s.id}`}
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
            {solutionsExplore.map((e) => (
              <DropdownMenuItem key={e.href} asChild>
                <Link href={e.href}>{e.title}</Link>
              </DropdownMenuItem>
            ))}
            <div className="mt-4 bg-secondary p-4 text-center">
              <p className="text-sm font-semibold">Not sure which fits?</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Tell us the question your data should answer.
              </p>
              <Button size="sm" className="mt-3 w-full" asChild>
                <Link href="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* The search button lived here until 31-08-2026. It opened Orama search over
   the docs index; docs now live at docs.invana.io, so the marketing site has
   nothing to search and the button is gone rather than empty. */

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

/** One row in the mobile sheet — title and optional description, matching the
 * desktop feature cards. */
function MobileLink({
  href,
  title,
  desc,
  onNavigate,
}: {
  href: string;
  title: string;
  desc?: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex items-start gap-3 rounded-lg px-3 py-2 hover:bg-secondary"
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm font-medium">{title}</span>
        {desc && (
          <span className="line-clamp-2 text-xs text-muted-foreground">
            {desc}
          </span>
        )}
      </span>
    </Link>
  );
}

function MobileSection({
  value,
  label,
  children,
}: {
  value: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="px-3 text-sm font-medium">
        {label}
      </AccordionTrigger>
      <AccordionContent className="pb-2">
        <div className="flex flex-col">{children}</div>
      </AccordionContent>
    </AccordionItem>
  );
}

/** A dropdown's groups, flattened into the sheet: labelled groups keep their
 * heading, unlabelled ones run together. */
function MobileGroups({
  groups,
  onNavigate,
}: {
  groups: NavGroup[];
  onNavigate: () => void;
}) {
  return (
    <>
      {groups.map((g, i) => (
        <div key={g.label ?? i} className="flex flex-col">
          {g.label && (
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {g.label}
            </p>
          )}
          {g.entries.map((e) => (
            <MobileLink
              key={e.href}
              href={e.href}
              title={e.title}
              desc={e.desc}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ))}
    </>
  );
}

/** Mobile navigation — the below-`md` counterpart to the desktop dropdowns.
 * Same destinations in the same order, as an accordion in a sheet; every link
 * closes the sheet on navigation. Integration logos are the one thing left out:
 * a logo strip is a desktop affordance, and /integrations is one tap away. */
function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="lg:hidden"
        >
          <Menu className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-sm"
      >
        <SheetHeader className="shrink-0 border-b border-border px-4 py-3">
          <SheetTitle className="text-left text-lg font-bold text-primary">
            Invana
          </SheetTitle>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          <Accordion type="single" collapsible className="w-full">
            <MobileSection value="platform" label="Platform">
              {features6.map((ft) => (
                <MobileLink
                  key={ft.id}
                  href="/platform#features"
                  title={ft.name}
                  desc={ft.job}
                  onNavigate={close}
                />
              ))}
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Explore
              </p>
              {platformExplore.map((e) => (
                <MobileLink
                  key={e.href}
                  href={e.href}
                  title={e.title}
                  onNavigate={close}
                />
              ))}
            </MobileSection>

            <MobileSection value="solutions" label="Solutions">
              {solutions.map((sol) => (
                <MobileLink
                  key={sol.id}
                  href={`/solutions#${sol.id}`}
                  title={sol.name}
                  desc={sol.role}
                  onNavigate={close}
                />
              ))}
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Explore
              </p>
              {solutionsExplore.map((e) => (
                <MobileLink
                  key={e.href}
                  href={e.href}
                  title={e.title}
                  onNavigate={close}
                />
              ))}
            </MobileSection>

            <MobileSection value="developers" label="Developers">
              <MobileGroups groups={developerGroups} onNavigate={close} />
            </MobileSection>

            <MobileSection value="company" label="Company">
              <MobileGroups groups={companyGroups} onNavigate={close} />
            </MobileSection>
          </Accordion>

          {/* Mirrors the desktop top-level links. Changelog and Docs left this
              list with their desktop buttons (31-08-2026) — both still sit in
              the Platform and Developers sections above. */}
          <div className="mt-2 flex flex-col border-t border-border pt-2">
            {[
              { href: "/pricing", title: "Pricing" },
              { href: "/blog", title: "Blog" },
            ].map((e) => (
              <MobileLink
                key={e.href}
                href={e.href}
                title={e.title}
                onNavigate={close}
              />
            ))}
          </div>
        </div>

        <div className="shrink-0 space-y-2 border-t border-border p-4">
          <Button size="sm" className="w-full" asChild>
            <Link href="/get-started" onClick={close}>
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

export function SiteNavbar({
  integrationBrands = [],
  searchIndex = [],
  githubStars = null,
}: {
  integrationBrands?: NavBrand[];
  /** Built server-side in lib/search.ts and handed down, like the brands. */
  searchIndex?: SearchEntry[];
  /** Fetched server-side in lib/github.ts; `null` hides the number. */
  githubStars?: number | null;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
        {/* The desktop rail switches on at `lg`, not `md` (founder, 02-09-2026:
            "responsive in mobile and tablet"). Four dropdowns plus Pricing and
            Blog, against the CTA and three icons on the right, needs ~1000px;
            at md the two clusters collided and pushed the theme toggle off the
            right edge of an 830px tablet. Same four menus, same order — only
            the width at which the sheet hands over. */}
        <div className="flex items-center gap-2 lg:gap-4">
          <MobileNav />
          <Link href="/" className="text-lg font-bold text-primary">
            Invana
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <PlatformDropdown brands={integrationBrands} />
            <SolutionsDropdown />
            <NavDropdown label="Developers" groups={developerGroups} />
            <NavDropdown label="Company" groups={companyGroups} />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/pricing">Pricing</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/blog">Blog</Link>
            </Button>
          </div>
        </div>

        {/* Right cluster — one CTA, then the two utilities. The Changelog and
            Docs buttons were removed from here on 31-08-2026 (founder
            directive): both are off-site links and both are still reachable —
            Docs in the Developers menu and the Platform Explore rail,
            Changelog in that same rail and the footer. The header's right edge
            is for the action, not for outbound reading. */}
        {/* gap-4, not the left rail's gap-1: the left items are ghost buttons
            carrying px-3 of their own, so their labels read ~30px apart. The
            icon buttons here have far less internal padding, and at gap-1 the
            right edge read visibly tighter than the left (founder, 31-08-2026).
            gap-4 lands icon-to-icon at ~28px — the same rhythm. */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Button size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/get-started">Get started</Link>
          </Button>
          {/* Search sits immediately right of the CTA (founder, 01-09-2026),
              which reverses the 31-08-2026 "there is no search box" directive.
              It is an icon, not a field: a full input here would compete with
              the CTA for the eye, and the palette it opens is the same width
              on every viewport. ⌘K opens it from anywhere. */}
          <SiteSearch entries={searchIndex} />
          {/* Star button (founder, 03-09-2026) — replaces the icon-only
              GitHub link. Header, not hero: the hero's two CTAs stay a pair,
              and this is for the developer who already likes the page and
              needs one tap to act. The count is baked in at build and is a
              fact about the repo — it ships alone, no growth language. On
              phones it collapses to the icon so the right cluster still fits
              beside the search and theme buttons. */}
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
