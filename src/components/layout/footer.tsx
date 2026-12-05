import { Icon } from "@/components/ui/icon";
import { SITE, SOCIAL_LINKS, isExternal } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8">
        <p className="text-text-subtle font-mono text-xs">
          © {year} {SITE.name} · {SITE.role}
        </p>

        <ul className="flex items-center gap-1">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(isExternal(link.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                aria-label={link.label}
                className="text-text-muted hover:text-text grid size-11 place-items-center transition-colors"
              >
                <Icon name={link.icon} className="size-[1.125rem]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
