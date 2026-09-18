import { ArrowUp } from "lucide-react";

import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <a
            href="#hero"
            className="font-heading cursor-pointer text-xl font-extrabold tracking-tight"
            aria-label={`${SITE.name} — back to top`}
          >
            <span className="text-foreground">{SITE.name}</span>
            <span className="text-accent-alt">.</span>
          </a>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground cursor-pointer text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="text-muted-foreground hover:border-accent/40 hover:text-accent-alt inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-muted-foreground text-xs sm:text-sm">
            © {year} {SITE.name}. Designed and built from scratch with Next.js.
          </p>

          <div className="text-muted-foreground flex items-center gap-5 text-xs">
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-emerald-400"
                style={{ boxShadow: "0 0 8px rgba(52,211,153,0.7)" }}
              />
              {SITE.location}
            </span>

            <a
              href="#hero"
              className="hover:border-accent/40 hover:text-foreground inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium transition-colors"
            >
              <ArrowUp className="size-3" aria-hidden />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
