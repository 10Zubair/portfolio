import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CaseVisual } from "@/components/ui/case-visual";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StackList } from "@/components/ui/stack-list";
import { CASE_STUDIES } from "@/lib/data/case-studies";
import { cn } from "@/lib/utils";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 lg:py-32">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title="Case studies from production"
        description="Platforms, billing systems and products I've built or owned, each running for real users."
      />

      <ol className="mt-16 space-y-20 lg:space-y-28">
        {CASE_STUDIES.map((study, i) => {
          const featured = study.outcomes.filter((o) => o.value).slice(0, 3);
          return (
            <li key={study.slug}>
              <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <p className="label-mono text-text-subtle">
                    <span className="text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden className="mx-2">
                      —
                    </span>
                    {study.period}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-balance sm:text-3xl">
                    <Link
                      href={`/work/${study.slug}`}
                      className="hover:text-brand transition-colors"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <p className="text-text-subtle mt-2 text-sm">
                    {study.client} · {study.role}
                  </p>
                  <p className="text-text-muted mt-5 leading-relaxed text-pretty">
                    {study.summary}
                  </p>

                  {featured.length > 0 ? (
                    <ul
                      aria-label="Outcomes"
                      className="border-border mt-8 grid gap-4 border-t pt-6 sm:grid-cols-3"
                    >
                      {featured.map((o) => (
                        <li key={o.label} className="flex items-baseline gap-4 sm:block">
                          {/* Phones: one row per outcome. From `sm`: three columns. */}
                          <span className="text-brand block w-20 shrink-0 text-2xl font-semibold tabular-nums sm:w-auto">
                            {o.value}
                          </span>
                          <span className="text-text-subtle block text-sm leading-snug sm:mt-1 sm:text-xs">
                            {o.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <StackList items={study.stack.slice(0, 6)} className="mt-6" />

                  <Link
                    href={`/work/${study.slug}`}
                    className="group text-text mt-8 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
                  >
                    <span className="decoration-brand underline-offset-4 group-hover:underline">
                      Read case study
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="sr-only">: {study.title}</span>
                  </Link>
                </div>

                <CaseVisual kind={study.visual} className={cn(i % 2 === 1 && "lg:order-1")} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
