"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  className?: string;
  containerClassName?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
}

export function SectionWrapper({
  id,
  className,
  containerClassName,
  eyebrow,
  title,
  description,
  children,
}: SectionWrapperProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24 py-20 lg:py-28", className)}
      aria-labelledby={title ? `${id}-title` : undefined}
    >
      <div className={cn("mx-auto max-w-6xl px-6", containerClassName)}>
        {(eyebrow || title || description) && (
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-10 flex flex-col gap-3 lg:mb-14"
          >
            {eyebrow && (
              <span className="text-accent text-xs font-medium tracking-[0.25em] uppercase">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                id={`${id}-title`}
                className="font-heading text-4xl font-bold tracking-tight lg:text-5xl"
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">
                {description}
              </p>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}
