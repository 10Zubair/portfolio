"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";

import {
  THEME_PREFERENCES,
  applyTheme,
  readPreference,
  resolveTheme,
  storePreference,
  subscribePreference,
  watchSystemTheme,
  type ThemePreference,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS: Record<ThemePreference, { label: string; icon: LucideIcon }> = {
  light: { label: "Light", icon: Sun },
  dark: { label: "Dark", icon: Moon },
  system: { label: "System", icon: Monitor },
};

/**
 * Light / Dark / System segmented control. The boot script in <head> has
 * already applied the stored choice; this only reflects and changes it.
 */
export function ThemeToggle({
  showLabels = false,
  className,
}: {
  showLabels?: boolean;
  className?: string;
}) {
  // `null` on the server, which cannot know the stored choice.
  const preference = useSyncExternalStore<ThemePreference | null>(
    subscribePreference,
    readPreference,
    () => null,
  );

  // While on "System", follow OS changes live.
  useEffect(() => {
    if (preference !== "system") return;
    return watchSystemTheme(() => applyTheme("system"));
  }, [preference]);

  const choose = (next: ThemePreference, origin: HTMLElement) => {
    const commit = () => {
      applyTheme(next);
      storePreference(next);
    };

    const root = document.documentElement;
    const before = root.dataset.theme;
    const willChange = resolveTheme(next) !== before;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!willChange || reduceMotion) {
      commit();
      return;
    }

    if (!document.startViewTransition) {
      // Fallback: a short colour crossfade.
      root.classList.add("theme-fade");
      commit();
      window.setTimeout(() => root.classList.remove("theme-fade"), 320);
      return;
    }

    // Grow the new theme as a circle from the centre of the pressed button.
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${radius}px`);

    document.startViewTransition(commit);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn(
        "border-border bg-bg-elev inline-flex items-center gap-0.5 rounded-full border p-0.5",
        className,
      )}
    >
      {THEME_PREFERENCES.map((value) => {
        const { label, icon: Glyph } = OPTIONS[value];
        const checked = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={showLabels ? undefined : label}
            title={showLabels ? undefined : label}
            onClick={(e) => choose(value, e.currentTarget)}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition-colors duration-200",
              showLabels ? "min-h-11 flex-1 px-4 text-sm" : "size-11 pointer-fine:size-9",
              checked ? "bg-surface text-text" : "text-text-subtle hover:text-text",
            )}
          >
            <Glyph aria-hidden className="size-4" />
            {showLabels ? label : null}
          </button>
        );
      })}
    </div>
  );
}
