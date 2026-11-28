"use client";

import Link from "next/link";
import { Command } from "lucide-react";
import { site } from "@/content/site";
import { GitHubIcon } from "./icons";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "VIGIL" },
  { href: "/#taco", label: "TACO" },
  { href: "/#activity", label: "Activity" },
  { href: "/#principles", label: "Approach" },
  { href: "/#contact", label: "Contact" },
];

export function openPalette() {
  window.dispatchEvent(new Event("open-palette"));
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="grid size-6 place-items-center rounded-full bg-foreground font-mono text-2xs font-semibold text-background">
            IS
          </span>
          <span className="text-sm font-medium">{site.name}</span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-120 hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden h-8 items-center gap-2 rounded-full border border-border px-3 text-xs text-muted-foreground transition-colors duration-120 hover:text-foreground lg:inline-flex"
          >
            <span className="pulse-dot size-2 rounded-full bg-success" aria-hidden />
            Open to internships &amp; grad roles
          </Link>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-120 hover:bg-surface-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitHubIcon />
          </a>
          <button
            type="button"
            onClick={openPalette}
            className="flex h-8 items-center gap-2 rounded-md border border-border-strong bg-surface-2 pl-2.5 pr-1.5 text-sm text-muted-foreground transition-colors duration-120 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px"
          >
            <span className="hidden sm:inline">Jump to…</span>
            <span className="sm:hidden">Menu</span>
            <span className="keycap gap-0.5">
              <Command size={10} strokeWidth={2} aria-hidden />K
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
