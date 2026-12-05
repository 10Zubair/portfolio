"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownToLine, Menu, X } from "lucide-react";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

// "hero" is observed too, so no link is highlighted at the top of the page.
const SECTION_IDS = ["hero", ...NAV_LINKS.map((l) => l.id)];

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Off the homepage, section links point back to it.
  const hrefFor = (hash: string) => (onHome ? hash : `/${hash}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled || open
          ? "border-border bg-bg/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6"
      >
        <Link
          href="/"
          className="group flex min-h-11 min-w-11 items-center gap-2.5"
          aria-label={`${SITE.name}, home`}
        >
          <span className="border-border bg-bg-elev group-hover:border-brand/60 grid size-9 place-items-center rounded-md border font-mono text-xs font-semibold tracking-tight transition-colors">
            {SITE.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">{SITE.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = onHome && active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={hrefFor(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative flex min-h-11 items-center px-3 text-sm transition-colors",
                    isActive ? "text-text" : "text-text-muted hover:text-text",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      "bg-brand absolute inset-x-3 bottom-2 h-px origin-left transition-transform duration-200",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden md:inline-flex" />
          <a
            href={SITE.resumePath}
            download={SITE.resumeFileName}
            className="border-border hover:border-text-subtle bg-bg-elev inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors"
          >
            <ArrowDownToLine aria-hidden className="size-4" />
            Resume
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="border-border grid size-11 cursor-pointer place-items-center rounded-full border md:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-border bg-bg border-t md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={hrefFor(link.href)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-12 items-center text-base transition-colors",
                    onHome && active === link.id ? "text-brand" : "text-text-muted",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="border-border mx-auto max-w-6xl border-t px-6 py-4">
            <p className="label-mono text-text-subtle mb-3">Theme</p>
            <ThemeToggle showLabels className="flex w-full" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
