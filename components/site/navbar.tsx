"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@invana/ui";
import { Moon, Sun, ChevronDown, Github } from "lucide-react";
import { listProducts } from "@/lib/products";

const devLinks = [
  {
    href: "/docs/canvas/latest/extending",
    title: "Extending Canvas",
    desc: "Custom layouts, layers, and behaviours.",
  },
  {
    href: "/docs/invana/latest/extending",
    title: "Extending Invana",
    desc: "Add database connectors and new capabilities.",
  },
  {
    href: "/opensource",
    title: "Our projects",
    desc: "Explore our open-source repositories.",
  },
  {
    href: "/contributing",
    title: "Contributing",
    desc: "How to contribute to Invana.",
  },
];

const navLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/integrations", label: "Integrations" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/contact", label: "Contact" },
];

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
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center gap-1 px-4">
        <Link href="/" className="mr-4 text-lg font-bold text-primary">
          Invana
        </Link>

        {/* Docs dropdown (products) */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1">
              Docs <ChevronDown className="size-3.5 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Products</DropdownMenuLabel>
            {listProducts().map((p) => (
              <DropdownMenuItem key={p.id} asChild>
                <Link href={`/docs/${p.id}/latest`}>{p.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* For Developers */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1">
              For Developers <ChevronDown className="size-3.5 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-80">
            <DropdownMenuLabel>Build on Invana</DropdownMenuLabel>
            {devLinks.map((l) => (
              <DropdownMenuItem key={l.href} asChild>
                <Link href={l.href} className="flex flex-col items-start gap-0.5">
                  <span className="font-medium">{l.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {l.desc}
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {navLinks.map((l) => (
          <Button key={l.href} variant="ghost" size="sm" asChild>
            <Link href={l.href}>{l.label}</Link>
          </Button>
        ))}

        <div className="ml-auto flex items-center gap-1">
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
