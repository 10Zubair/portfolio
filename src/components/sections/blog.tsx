"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { POSTS } from "@/lib/data/posts";

export function Blog() {
  const reduce = useReducedMotion();

  return (
    <SectionWrapper id="blog" eyebrow="Blog" title="Writing & notes.">
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {POSTS.map((post, i) => {
          const Icon = post.icon;
          return (
            <motion.li
              key={post.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              whileHover={reduce ? undefined : { y: -6 }}
            >
              <a
                href={`#${post.slug}`}
                className="group shadow-card hover:border-accent/40 flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-colors"
              >
                <div
                  className="relative flex h-32 items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${post.accent.from} 0%, ${post.accent.via} 55%, ${post.accent.to} 120%)`,
                  }}
                >
                  <div className="bg-grid-dots absolute inset-0 opacity-20" />
                  <Icon
                    aria-hidden
                    className="size-10 text-white/90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-medium tracking-[0.18em] text-white/90 uppercase backdrop-blur">
                    {post.tags[0]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="text-muted-foreground flex items-center justify-between text-xs">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                    <span>{post.readingTime} read</span>
                  </div>
                  <h3 className="font-heading text-foreground text-lg font-bold tracking-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {post.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-accent-alt text-xs font-medium">Read post</span>
                    <ArrowUpRight className="text-muted-foreground group-hover:text-accent-alt size-4 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </SectionWrapper>
  );
}
