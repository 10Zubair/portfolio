import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCE } from "@/lib/data/experience";

export function Experience() {
  return (
    <section id="experience" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Five years at Devsloop Tech"
          description="From MERN microservices for a US property platform to owning billing for a 1M+ user AI product and building a localization platform alone."
        />

        <ol className="mt-16 space-y-16">
          {EXPERIENCE.map((entry) => (
            <li
              key={`${entry.role}-${entry.start}`}
              className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-12"
            >
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="label-mono text-brand">
                  {entry.start} – {entry.end}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{entry.role}</h3>
                <p className="text-text-muted mt-1 text-sm">{entry.company}</p>
                <p className="text-text-subtle mt-0.5 text-sm">{entry.location}</p>
              </Reveal>

              <div>
                {entry.summary ? (
                  <Reveal>
                    <p className="text-text mb-8 max-w-[62ch] leading-relaxed">{entry.summary}</p>
                  </Reveal>
                ) : null}

                <ol className="border-border space-y-10 border-l">
                  {entry.engagements.map((eng, i) => (
                    <Reveal as="li" key={eng.name} delay={i * 40} className="relative pl-6 sm:pl-8">
                      <span
                        aria-hidden
                        className="bg-bg border-text-subtle absolute top-1.5 -left-[5px] size-[9px] rounded-full border"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h4 className="font-medium">{eng.name}</h4>
                        <p className="text-text-subtle font-mono text-xs">{eng.period}</p>
                      </div>
                      <ul className="text-text-muted mt-4 max-w-[68ch] space-y-2.5 text-[0.9375rem] leading-relaxed">
                        {eng.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span aria-hidden className="bg-border mt-[0.7em] h-px w-3 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
