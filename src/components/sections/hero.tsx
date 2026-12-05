import { ArrowDownToLine, ArrowRight, Clock } from "lucide-react";

import { ctaVariants } from "@/components/ui/cta";
import { Icon } from "@/components/ui/icon";
import { GITHUB_HANDLE, SITE } from "@/lib/constants";

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="spotlight absolute inset-0 -z-10" />

      <div className="mx-auto max-w-6xl px-6 pt-36 pb-20 sm:pt-44 lg:pb-28">
        <p className="label-mono text-text-muted inline-flex items-center gap-3">
          <span className="relative flex size-2" aria-hidden>
            <span className="bg-brand absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden" />
            <span className="bg-brand relative inline-flex size-2 rounded-full" />
          </span>
          {SITE.role}
          <span aria-hidden className="text-border hidden sm:inline">
            ·
          </span>
          <span className="text-text-subtle hidden sm:inline">{SITE.availability}</span>
        </p>

        <h1 className="mt-8 max-w-4xl text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
          {SITE.headline}
        </h1>

        <p className="text-text-muted mt-8 max-w-[62ch] text-lg leading-relaxed text-pretty">
          I&apos;m <span className="text-text">{SITE.name}</span>. {SITE.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" className={ctaVariants({ variant: "primary" })}>
            View case studies
            <ArrowRight aria-hidden />
          </a>
          <a
            href={SITE.resumePath}
            download={SITE.resumeFileName}
            className={ctaVariants({ variant: "secondary" })}
          >
            <ArrowDownToLine aria-hidden />
            Download CV
          </a>
        </div>

        <dl className="text-text-subtle mt-14 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
          <div className="flex items-start gap-2">
            <dt className="sr-only">Location</dt>
            <Icon name="pin" className="mt-px size-3.5 shrink-0" />
            <dd>{SITE.location}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Time zone</dt>
            <Clock aria-hidden className="mt-px size-3.5 shrink-0" />
            <dd>{SITE.timezone}</dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">GitHub</dt>
            <Icon name="github" className="mt-px size-3.5 shrink-0" />
            <dd>
              <a
                href={`https://github.com/${GITHUB_HANDLE}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-text -my-3.5 inline-block py-3.5 underline-offset-4 transition-colors hover:underline"
              >
                github.com/{GITHUB_HANDLE}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
