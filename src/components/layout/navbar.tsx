"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { useActiveSection } from "@/hooks/use-active-section";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-md",
        "bg-[rgba(10,22,40,0.55)]",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a
          href="#hero"
          className="font-heading cursor-pointer text-xl font-extrabold tracking-tight"
          aria-label={`${SITE.name} — home`}
        >
          <span className="text-foreground">{SITE.name}</span>
          <span className="text-accent-alt">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "font-semibold text-white"
                      : "text-muted-foreground hover:text-foreground font-medium",
                  )}
                >
                  <span className="relative">
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="bg-accent absolute right-0 -bottom-1.5 left-0 h-[3px] rounded-full"
                        style={{
                          boxShadow: "0 0 10px rgba(37,99,235,0.6)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={cn(
              "bg-accent hidden cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white md:inline-flex",
              "hover:bg-accent/90 transition-colors",
            )}
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="text-foreground inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors hover:bg-white/10 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[rgba(10,22,40,0.85)] backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={close}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent/10 text-accent-alt"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
