import { ArrowDownToLine } from "lucide-react";

import { CopyEmail } from "@/components/ui/copy-email";
import { ctaVariants } from "@/components/ui/cta";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SITE, SOCIAL_LINKS, isExternal } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-border relative isolate scroll-mt-20 overflow-hidden border-t"
    >
      <div aria-hidden className="spotlight absolute inset-0 -z-10 rotate-180" />
      <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <Reveal>
          <p className="label-mono text-text-subtle">
            <span className="text-brand">04</span>
            <span aria-hidden className="mx-2">
              /
            </span>
            Contact
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
            Let&apos;s build something that ships.
          </h2>
          <p className="text-text-muted mt-6 max-w-[56ch] text-lg leading-relaxed">
            {SITE.availability}, {SITE.timezone}. The quickest way to reach me is email.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center gap-3">
          <CopyEmail email={SITE.email} />
          <a
            href={SITE.resumePath}
            download={SITE.resumeFileName}
            className={ctaVariants({ variant: "secondary" })}
          >
            <ArrowDownToLine aria-hidden />
            Download CV
          </a>
        </Reveal>

        <Reveal
          as="ul"
          className="border-border bg-border mt-14 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-3"
        >
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label} className="bg-bg">
              <a
                href={link.href}
                {...(isExternal(link.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group hover:bg-bg-elev flex min-h-11 items-center gap-4 p-5 transition-colors"
              >
                <span className="border-border text-text-muted group-hover:text-brand grid size-10 shrink-0 place-items-center rounded-full border transition-colors">
                  <Icon name={link.icon} className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="label-mono text-text-subtle block">{link.label}</span>
                  <span className="text-text mt-1 block text-sm break-all">{link.display}</span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
