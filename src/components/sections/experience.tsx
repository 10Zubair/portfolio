"use client";

import { motion, useReducedMotion } from "motion/react";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { EXPERIENCE } from "@/lib/data/experience";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <SectionWrapper
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
      containerClassName="max-w-5xl"
    >
      <ol className="relative flex flex-col gap-6 border-l border-white/10 pl-6">
        {EXPERIENCE.map((job, i) => (
          <motion.li
            key={`${job.company}-${job.start}`}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            className="relative"
          >
            <span
              aria-hidden
              className="border-accent absolute top-2 -left-[31px] size-3 rounded-full border-2 bg-[var(--color-navy)]"
            />
            <article className="shadow-card rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-foreground text-xl font-bold">{job.role}</h3>
                <span className="text-accent-alt text-xs font-medium tracking-[0.15em] uppercase">
                  {job.start} — {job.end}
                </span>
              </div>
              <p className="text-muted-foreground mt-1 text-sm font-medium">
                {job.company}
                {job.location ? ` · ${job.location}` : null}
              </p>
              <ul className="text-muted-foreground mt-4 flex flex-col gap-2 text-sm leading-relaxed">
                {job.achievements.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden className="bg-accent mt-2 size-1.5 shrink-0 rounded-full" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
