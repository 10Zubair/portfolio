"use client";

import { motion, useReducedMotion } from "motion/react";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SKILLS } from "@/lib/data/skills";

const FEATURED_CATEGORIES = ["Frontend", "Backend", "DevOps"] as const;

const TECH = SKILLS.filter((s) =>
  FEATURED_CATEGORIES.includes(s.category as (typeof FEATURED_CATEGORIES)[number]),
).slice(0, 8);

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export function TechStack() {
  const reduce = useReducedMotion();

  return (
    <SectionWrapper
      id="tech-stack"
      eyebrow="Tech Stack"
      title="Tools I reach for."
      description="A pragmatic toolbox I use to ship reliable, performant products."
    >
      <motion.ul
        variants={reduce ? undefined : container}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4 xl:grid-cols-8"
      >
        {TECH.map((t) => {
          const Icon = t.icon;
          return (
            <motion.li
              key={t.name}
              variants={reduce ? undefined : item}
              whileHover={reduce ? undefined : { y: -6, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 350, damping: 22 }}
              className="group"
            >
              <div className="hover:border-accent/40 hover:bg-accent/5 flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-5 backdrop-blur-md transition-colors">
                <Icon className="text-accent-alt size-8 transition-colors" aria-hidden />
                <span className="text-muted-foreground group-hover:text-foreground text-xs font-medium transition-colors">
                  {t.name}
                </span>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </SectionWrapper>
  );
}
