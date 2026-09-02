"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  DialogTitle,
} from "@invana/ui";
import { Search } from "lucide-react";
import type { SearchEntry } from "@/lib/search";

/**
 * Header search — an icon button beside the Get started CTA, opening the
 * design kit's command palette. ⌘K / Ctrl-K anywhere on the site opens it too.
 *
 * The whole index ships with the shell (see lib/search.ts): the site is small,
 * so filtering happens in the browser with no request, no crawler and no
 * third-party search service — which also means nothing about what a visitor
 * types leaves their machine.
 *
 * Added 01-09-2026 (founder request). This reverses the 31-08-2026 directive
 * that the site carry no search box; the right edge now holds the action, the
 * search, and the two utilities.
 */
export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Fixed group order, so the palette reads the same way every time rather
  // than in whatever order the index happened to be built.
  const groups = useMemo(() => {
    const order = [
      "Pages",
      "Solutions",
      "Platform",
      "Integrations",
      "Blog",
      "Elsewhere",
    ];
    return order
      .map((group) => ({
        group,
        items: entries.filter((e) => e.group === group),
      }))
      .filter((g) => g.items.length > 0);
  }, [entries]);

  function go(href: string) {
    setOpen(false);
    // Absolute hrefs in the index are the off-site destinations (docs, GitHub).
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noreferrer");
    } else {
      router.push(href);
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Search"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4" />
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        {/* CommandDialog renders a DialogContent with no title of its own;
            without this Radix warns and screen readers announce nothing. */}
        <DialogTitle className="sr-only">Search Invana</DialogTitle>
        <CommandInput placeholder="Search pages, solutions, features, posts…" />
        <CommandList>
          <CommandEmpty>Nothing here matches that.</CommandEmpty>
          {groups.map(({ group, items }) => (
            <CommandGroup key={group} heading={group}>
              {items.map((entry) => (
                <CommandItem
                  key={`${group}:${entry.href}:${entry.title}`}
                  // cmdk matches on `value`, so the invisible keywords are
                  // searchable while only title + desc are rendered.
                  value={`${entry.title} ${entry.desc ?? ""} ${entry.keywords ?? ""}`}
                  onSelect={() => go(entry.href)}
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate">{entry.title}</span>
                    {entry.desc ? (
                      <span className="truncate text-xs text-muted-foreground">
                        {entry.desc}
                      </span>
                    ) : null}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
