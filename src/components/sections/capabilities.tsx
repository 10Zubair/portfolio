import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE } from "@/lib/constants";
import { CAPABILITY_GROUPS } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

export function Capabilities() {
  return (
    <section id="capabilities" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          title="The stack I ship with"
          description="TypeScript end to end, from React frontends to NestJS and edge backends, with particular depth in payments and AI integration."
        />

        <ul className="border-border bg-border mt-16 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-6">
          {CAPABILITY_GROUPS.map((group, i) => (
            <Reveal
              as="li"
              key={group.category}
              delay={(i % 3) * 40}
              className={cn(
                "bg-bg p-6",
                // Desktop rows of 2 / 3 / 2 on a 6-column grid: the two highlighted
                // groups lead, so 7 groups fill every cell.
                i < 2 || i >= 5 ? "lg:col-span-3" : "lg:col-span-2",
                // Two columns: the 7th card would sit alone, so it spans the row.
                i === CAPABILITY_GROUPS.length - 1 && "sm:col-span-2",
              )}
            >
              <h3
                className={cn(
                  "label-mono flex items-center gap-2",
                  group.highlight ? "text-brand" : "text-text-muted",
                )}
              >
                {group.highlight ? (
                  <span aria-hidden className="bg-brand size-1.5 rounded-full" />
                ) : null}
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-text text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="label-mono text-text-subtle">Education</p>
            <p className="mt-2 text-sm">
              {SITE.education.degree}, {SITE.education.school}
              <span className="text-text-subtle"> · {SITE.education.year}</span>
            </p>
          </div>
          <div>
            <p className="label-mono text-text-subtle">Languages</p>
            <p className="mt-2 text-sm">{SITE.languages}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
