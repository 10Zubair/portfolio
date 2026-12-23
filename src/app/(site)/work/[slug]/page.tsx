import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { AssetImage } from "@/components/ui/asset-image";
import { CaseVisual } from "@/components/ui/case-visual";
import { ctaVariants } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/reveal";
import { StackList } from "@/components/ui/stack-list";
import { CASE_STUDIES, getCaseStudy } from "@/lib/data/case-studies";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <article className="relative isolate">
      <div aria-hidden className="spotlight absolute inset-x-0 top-0 -z-10 h-[40rem]" />

      <header className="mx-auto max-w-6xl px-6 pt-32 pb-16 sm:pt-40">
        <Link
          href="/#work"
          className="text-text-muted hover:text-text group inline-flex min-h-11 items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          All case studies
        </Link>

        <p className="label-mono text-text-subtle mt-10">
          <span className="text-brand">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden className="mx-2">
            /
          </span>
          Case study
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
          {study.title}
        </h1>
        <p className="text-text-muted mt-6 max-w-[62ch] text-lg leading-relaxed text-pretty">
          {study.summary}
        </p>

        {study.link ? (
          <a
            href={study.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ctaVariants({ variant: "secondary" }), "mt-8")}
          >
            {study.link.label}
            <ArrowUpRight aria-hidden />
          </a>
        ) : null}

        <dl className="border-border bg-border mt-12 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-3">
          {[
            ["Context", study.client],
            ["Role", study.role],
            ["Period", study.period],
          ].map(([term, value]) => (
            <div key={term} className="bg-bg p-5">
              <dt className="label-mono text-text-subtle">{term}</dt>
              <dd className="mt-2 text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {study.screenshots?.length ? (
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <Reveal
            as="ul"
            aria-label="Screenshots"
            className={cn(
              "grid gap-4",
              study.screenshots.length === 2 && "sm:grid-cols-2",
              study.screenshots.length >= 3 && "sm:grid-cols-3",
            )}
          >
            {study.screenshots.map((shot, i) => (
              <li key={shot.src}>
                <AssetImage
                  src={shot.src}
                  alt={shot.alt}
                  label={`Screenshot ${i + 1}`}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="border-border aspect-[16/10] rounded-xl border"
                />
              </li>
            ))}
          </Reveal>
        </div>
      ) : null}

      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <CaseVisual kind={study.visual} className="py-10 sm:py-14" />
        </Reveal>
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-6 py-20 lg:space-y-20 lg:py-28">
        <CaseSection title="The problem">
          <p className="text-text max-w-[62ch] text-lg leading-relaxed text-pretty">
            {study.problem}
          </p>
        </CaseSection>

        {study.challenge ? (
          <CaseSection title="The hardest part">
            <p className="text-text max-w-[62ch] text-lg leading-relaxed text-pretty">
              {study.challenge}
            </p>
          </CaseSection>
        ) : null}

        <CaseSection title="What I built">
          <ol className="space-y-5">
            {study.built.map((item, i) => (
              <li key={item} className="flex max-w-[68ch] gap-4">
                <span className="text-brand w-6 shrink-0 pt-0.5 font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-text-muted leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection title="Outcomes">
          <ul className="border-border bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2">
            {study.outcomes.map((o) => (
              <li key={o.label} className="bg-bg p-6">
                {o.value ? (
                  <span className="text-brand block text-3xl font-semibold tracking-[-0.03em] tabular-nums">
                    {o.value}
                  </span>
                ) : null}
                <span
                  className={
                    o.value
                      ? "text-text-muted mt-2 block text-sm"
                      : "text-text block text-sm leading-relaxed"
                  }
                >
                  {o.label}
                </span>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection title="Stack">
          <StackList items={study.stack} />
        </CaseSection>
      </div>

      <nav aria-label="Next case study" className="border-border border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-16">
          <div>
            <p className="label-mono text-text-subtle">Next case study</p>
            <Link
              href={`/work/${next.slug}`}
              className="hover:text-brand mt-3 block text-2xl font-semibold tracking-[-0.02em] transition-colors sm:text-3xl"
            >
              {next.title}
            </Link>
          </div>
          <Link href={`/work/${next.slug}`} className={ctaVariants({ variant: "secondary" })}>
            Read next
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </nav>
    </article>
  );
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-5 lg:grid-cols-[14rem_1fr] lg:gap-12">
      <h2 className="label-mono text-text-subtle lg:pt-1.5">{title}</h2>
      <div>{children}</div>
    </Reveal>
  );
}
