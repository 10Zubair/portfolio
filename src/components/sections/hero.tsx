"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { OpenToWork } from "@/components/ui/open-to-work";
import { ResumeButton } from "@/components/ui/resume-button";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TYPE_SPEED_MS = 75;
const ERASE_SPEED_MS = 40;
const PAUSE_AFTER_TYPE_MS = 1400;
const PAUSE_AFTER_ERASE_MS = 350;

type TypewriterPhase = "typing" | "pausing" | "erasing";

function useTypewriter(words: readonly string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<TypewriterPhase>("typing");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      const id = setTimeout(() => setIndex((i) => (i + 1) % words.length), PAUSE_AFTER_TYPE_MS * 2);
      return () => clearTimeout(id);
    }

    const current = words[index] ?? "";

    if (phase === "typing") {
      if (text.length < current.length) {
        const id = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPE_SPEED_MS);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("pausing"), PAUSE_AFTER_TYPE_MS);
      return () => clearTimeout(id);
    }

    if (phase === "pausing") {
      const id = setTimeout(() => setPhase("erasing"), PAUSE_AFTER_ERASE_MS);
      return () => clearTimeout(id);
    }

    if (text.length > 0) {
      const id = setTimeout(() => setText(text.slice(0, -1)), ERASE_SPEED_MS);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setPhase("typing");
    }, PAUSE_AFTER_ERASE_MS);
    return () => clearTimeout(id);
  }, [text, phase, index, words, reduce]);

  if (reduce) return words[index] ?? "";
  return text;
}

export function Hero() {
  const typed = useTypewriter(SITE.scrambleRoles);
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-20 sm:pt-40">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <motion.div {...fade(0)}>
              {SITE.openToWork ? (
                <OpenToWork />
              ) : (
                <span className="text-accent text-xs font-medium tracking-[0.25em] uppercase">
                  {SITE.role}
                </span>
              )}
            </motion.div>

            <motion.h1
              id="hero-title"
              {...fade(0.05)}
              className="font-heading text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl"
            >
              Hi, I&apos;m <span className="text-gradient">{SITE.name}.</span>
            </motion.h1>

            <motion.div
              {...fade(0.15)}
              className="flex min-h-[3.5rem] items-baseline gap-2 sm:min-h-[4.5rem]"
            >
              <span className="font-heading text-accent-alt text-2xl font-bold sm:text-4xl lg:text-5xl">
                {typed}
              </span>
              <span
                className={cn(
                  "bg-accent-alt inline-block h-7 w-[3px] translate-y-1 rounded-sm sm:h-10 sm:w-1 lg:h-12",
                  "animate-pulse",
                )}
                aria-hidden
              />
            </motion.div>

            <motion.p
              {...fade(0.25)}
              className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg"
            >
              {SITE.tagline}
            </motion.p>

            <motion.div {...fade(0.35)} className="mt-4 flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={cn(
                  "group bg-accent shadow-card inline-flex cursor-pointer items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white",
                  "hover:bg-accent/90 transition-colors",
                )}
              >
                View Projects
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </motion.a>

              <ResumeButton href={SITE.resumePath} />
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <CodeCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-2 rounded-2xl opacity-40 blur-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(37,99,235,0.55), rgba(168,85,247,0.35))",
        }}
      />
      <div className="shadow-card relative overflow-hidden rounded-xl border border-white/10 bg-[var(--color-navy)]/90 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-3 rounded-full bg-red-500/80" />
            <span className="size-3 rounded-full bg-amber-400/80" />
            <span className="size-3 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-muted-foreground font-mono text-[11px]">
            {SITE.name.toLowerCase()}.profile.ts
          </span>
          <span className="size-3" />
        </div>

        <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed">
          <code>
            <span className="text-[#94a3b8]">{"// who I am"}</span>
            {"\n"}
            <span className="text-[#a855f7]">const</span>{" "}
            <span className="text-[#60a5fa]">{SITE.name.toLowerCase()}</span>{" "}
            <span className="text-[#94a3b8]">=</span> <span className="text-foreground">{"{"}</span>
            {"\n  "}
            <span className="text-[#10b981]">role</span>
            <span className="text-foreground">:</span>{" "}
            <span className="text-[#fbbf24]">&apos;{SITE.role}&apos;</span>
            <span className="text-foreground">,</span>
            {"\n  "}
            <span className="text-[#10b981]">stack</span>
            <span className="text-foreground">: [</span>
            <span className="text-[#fbbf24]">&apos;React&apos;</span>
            <span className="text-foreground">, </span>
            <span className="text-[#fbbf24]">&apos;Node&apos;</span>
            <span className="text-foreground">, </span>
            <span className="text-[#fbbf24]">&apos;Postgres&apos;</span>
            <span className="text-foreground">],</span>
            {"\n  "}
            <span className="text-[#10b981]">focus</span>
            <span className="text-foreground">:</span>{" "}
            <span className="text-[#fbbf24]">&apos;clean code, great UX&apos;</span>
            <span className="text-foreground">,</span>
            {"\n  "}
            <span className="text-[#10b981]">available</span>
            <span className="text-foreground">:</span>{" "}
            <span className="text-[#2563eb]">{String(SITE.openToWork)}</span>
            <span className="text-foreground">,</span>
            {"\n"}
            <span className="text-foreground">{"};"}</span>
          </code>
        </pre>

        <div className="text-muted-foreground flex items-center justify-between border-t border-white/10 bg-white/5 px-4 py-2 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-emerald-400"
              style={{ boxShadow: "0 0 8px rgba(52,211,153,0.7)" }}
            />
            Available for work
          </span>
          <span className="font-mono">TypeScript</span>
        </div>
      </div>
    </div>
  );
}

function HeroBackground() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="bg-grid-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] opacity-60" />

      <motion.div
        className="absolute -top-32 -left-32 size-[28rem] rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle at 30% 30%, rgba(37,99,235,0.55), transparent 60%)",
        }}
        animate={reduce ? undefined : { x: [0, 30, -10, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 -bottom-40 size-[34rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(37,99,235,0.5), transparent 60%)",
        }}
        animate={reduce ? undefined : { x: [0, -25, 15, 0], y: [0, 15, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 size-40 rounded-3xl border border-white/10 backdrop-blur-sm"
        animate={reduce ? undefined : { rotate: [0, 8, -6, 0], y: [0, -12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
