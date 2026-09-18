"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { SITE, SOCIAL_LINKS } from "@/lib/constants";

export function Contact() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.span
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
        >
          <span
            aria-hidden
            className="size-1.5 rounded-full bg-emerald-400"
            style={{ boxShadow: "0 0 8px rgba(52,211,153,0.8)" }}
          />
          {SITE.availabilityNote}
        </motion.span>

        <motion.h2
          id="contact-title"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
          className="font-heading mt-6 text-4xl font-extrabold tracking-tight lg:text-6xl"
        >
          Let&apos;s build something.
        </motion.h2>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
        >
          Have a product in mind, an idea you want pressure-tested, or a team you want to add to? I
          usually respond within a day.
        </motion.p>

        <motion.a
          href={`mailto:${SITE.email}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          whileHover={reduce ? undefined : { scale: 1.02 }}
          className="font-heading text-foreground relative mt-8 inline-block text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span className="relative inline-block">
            {SITE.email}
            {hovered && !reduce && (
              <motion.span
                layoutId="contact-underline"
                className="bg-accent absolute right-0 -bottom-1 left-0 h-[3px] rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </span>
        </motion.a>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="mt-8"
        >
          <motion.a
            href={`mailto:${SITE.email}`}
            whileHover={reduce ? undefined : { scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="group bg-accent shadow-card hover:bg-accent/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white transition-colors"
          >
            Send an email
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </motion.a>
        </motion.div>

        <motion.ul
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
          className="mt-10 flex items-center gap-4"
        >
          {SOCIAL_LINKS.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.label}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  whileHover={reduce ? undefined : { scale: 1.15, y: -2 }}
                  whileTap={reduce ? undefined : { scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className="text-muted-foreground hover:border-accent/50 hover:text-accent inline-flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md transition-colors"
                >
                  <Icon className="size-5" aria-hidden />
                </motion.a>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
