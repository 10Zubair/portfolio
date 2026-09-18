"use client";

import { motion, useReducedMotion } from "motion/react";

import { SITE } from "@/lib/constants";
import { STATS } from "@/lib/data/stats";
import { SKILLS } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

const QUICK_SKILLS = SKILLS.slice(0, 12).map((s) => s.name);

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export function About() {
  const reduce = useReducedMotion();

  const leftAnim = reduce
    ? {}
    : {
        initial: { opacity: 0, x: -24 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, ease: "easeOut" as const },
      };

  const rightAnim = reduce
    ? {}
    : {
        initial: { opacity: 0, x: 24 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, delay: 0.15, ease: "easeOut" as const },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div {...leftAnim} className="flex flex-col gap-6">
            <span className="text-accent text-xs font-medium tracking-[0.25em] uppercase">
              About Me
            </span>
            <h2
              id="about-title"
              className="font-heading text-4xl font-bold tracking-tight lg:text-5xl"
            >
              Designing & engineering, end-to-end.
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">{SITE.bio}</p>

            <div className="mt-2">
              <p className="text-foreground mb-3 text-sm font-medium">Skills</p>
              <ul className="flex flex-wrap gap-2">
                {QUICK_SKILLS.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 0.35,
                      delay: 0.2 + i * 0.04,
                      ease: "easeOut",
                    }}
                    className={cn(
                      "border-accent/30 bg-accent/10 text-accent-alt rounded-full border px-3 py-1 text-sm font-medium",
                    )}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div {...rightAnim} className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <ProfileCard />
            <StatsGrid />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProfileCard() {
  const initials = getInitials(SITE.name);
  return (
    <div className="relative aspect-square w-full">
      <span
        aria-hidden
        className="border-accent absolute -top-3 -left-3 size-14 border-t-2 border-l-2"
      />
      <span
        aria-hidden
        className="border-accent absolute -right-3 -bottom-3 size-14 border-r-2 border-b-2"
      />

      <div
        className={cn(
          "shadow-card relative h-full w-full overflow-hidden rounded-xl border border-white/10",
        )}
        style={{
          background: "linear-gradient(135deg, #0f1f3d 0%, #2563eb 65%, #0a1628 130%)",
        }}
      >
        <div className="bg-grid-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] opacity-25" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18), transparent 55%)",
          }}
        />

        <div className="relative flex h-full flex-col items-center justify-center gap-3">
          <span
            aria-hidden
            className="font-heading text-[7rem] leading-none font-extrabold tracking-tighter text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.4)] sm:text-[9rem]"
          >
            {initials}
          </span>
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium tracking-[0.2em] text-white uppercase backdrop-blur">
            {SITE.role}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-black/20 px-4 py-3 backdrop-blur-sm">
          <span className="flex items-center gap-2 text-xs text-white/80">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-emerald-400"
              style={{ boxShadow: "0 0 8px rgba(52,211,153,0.8)" }}
            />
            Available
          </span>
          <span className="font-heading text-xs font-bold tracking-[0.2em] text-white/70 uppercase">
            {SITE.name.toLowerCase()}.dev
          </span>
        </div>
      </div>
    </div>
  );
}

function StatsGrid() {
  return (
    <ul className="mt-6 grid grid-cols-3 gap-3">
      {STATS.map((stat) => (
        <li
          key={stat.label}
          className="rounded-xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-md"
        >
          <div className="font-heading text-accent text-2xl font-extrabold tracking-tight sm:text-3xl">
            {stat.value}
          </div>
          <div className="text-muted-foreground mt-1 text-xs">{stat.label}</div>
        </li>
      ))}
    </ul>
  );
}
