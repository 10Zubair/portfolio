import type { Metadata } from "next";

import { Icon } from "@/components/ui/icon";
import { SITE, SOCIAL_LINKS, STATS } from "@/lib/constants";
import { EXPERIENCE } from "@/lib/data/experience";
import { CASE_STUDIES } from "@/lib/data/case-studies";
import { CV_SKILL_GROUPS } from "@/lib/data/skills";

export const metadata: Metadata = {
  title: "CV",
  description: SITE.tagline,
  robots: { index: false, follow: false },
};

const strip = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/^mailto:/, "");

/**
 * The CV, rendered as a real page in the site's design and turned into
 * `public/resume.pdf` by `npm run resume`. It reads the same data modules the
 * site does, so the two cannot drift.
 */
export default function CvPage() {
  return (
    <article className="bg-bg mx-auto w-full max-w-[210mm] px-10 py-10 print:max-w-none print:px-8 print:py-8">
      <header className="border-border flex flex-wrap items-end justify-between gap-6 border-b pb-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{SITE.name}</h1>
          <p className="text-brand mt-1 font-semibold">{SITE.role}</p>
        </div>

        <ul className="text-text-muted space-y-1 text-right text-xs">
          <li>{SITE.location}</li>
          {SOCIAL_LINKS.map((social) => (
            <li key={social.label} className="flex items-center justify-end gap-2">
              <Icon name={social.icon} className="size-3" />
              {social.display ?? strip(social.href)}
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-6">
        <p className="text-text-muted text-sm leading-relaxed">{SITE.about}</p>
      </section>

      <ul className="mt-6 grid grid-cols-4 gap-3">
        {STATS.map((stat) => (
          <li key={stat.label} className="border-border bg-bg-elev rounded-lg border px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{stat.value}</p>
            <p className="text-text-muted text-[0.6875rem]">{stat.label}</p>
          </li>
        ))}
      </ul>

      <CvSection title="Experience">
        {EXPERIENCE.map((entry) => (
          <div key={`${entry.company}-${entry.start}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-sm font-semibold">{entry.role}</h3>
              <p className="text-text-muted text-xs">
                {entry.start} – {entry.end}
              </p>
            </div>
            <p className="text-brand text-xs">
              {entry.company}, {entry.location}
            </p>
            {entry.summary ? (
              <p className="text-text-muted mt-1.5 text-xs leading-relaxed">{entry.summary}</p>
            ) : null}
            {entry.engagements.map((eng) => (
              <div key={eng.name} className="mt-2.5">
                <p className="text-xs font-medium">
                  {eng.name} <span className="text-text-muted font-normal">· {eng.period}</span>
                </p>
                <ul className="text-text-muted mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed">
                  {eng.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </CvSection>

      <CvSection title="Selected projects">
        {CASE_STUDIES.map((study) => (
          <div key={study.slug}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-sm font-semibold">{study.title}</h3>
              <p className="text-text-muted text-xs">{study.period}</p>
            </div>
            <p className="text-text-muted mt-1 text-xs leading-relaxed">{study.summary}</p>
          </div>
        ))}
      </CvSection>

      <CvSection title="Technical skills">
        <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {CV_SKILL_GROUPS.map((group) => (
            <div key={group.category} className="flex gap-3 text-xs">
              <dt className="text-brand w-28 shrink-0 font-semibold">{group.category}</dt>
              <dd className="text-text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </CvSection>
    </article>
  );
}

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 break-inside-avoid">
      <h2 className="text-brand text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
        {title}
      </h2>
      <div className="border-border mt-2.5 space-y-3 border-t pt-3">{children}</div>
    </section>
  );
}
