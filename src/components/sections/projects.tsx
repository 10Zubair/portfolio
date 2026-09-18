"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { PROJECTS } from "@/lib/data/projects";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Projects() {
  const reduce = useReducedMotion();

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Things I've shipped."
      description="A small selection of work — focused on impact, performance, and craft."
      className="bg-[var(--color-navy-alt)]/30"
    >
      <motion.ul
        variants={reduce ? undefined : container}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        {PROJECTS.map((p) => (
          <ProjectCard key={p.slug} project={p} variants={reduce ? undefined : card} />
        ))}
      </motion.ul>
    </SectionWrapper>
  );
}

interface ProjectCardProps {
  project: Project;
  variants?: typeof card;
}

function ProjectCard({ project, variants }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const Icon = project.icon;

  return (
    <motion.li
      variants={variants}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={cn(
        "group shadow-card flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md",
        "hover:border-accent/40 transition-colors",
      )}
    >
      <div
        className="relative h-44 w-full overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.accent.from} 0%, ${project.accent.via} 55%, ${project.accent.to} 120%)`,
        }}
      >
        <div className="bg-grid-dots absolute inset-0 opacity-20" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.18), transparent 55%)",
          }}
        />

        <Icon
          aria-hidden
          className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 text-white/90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.18em] text-white/90 uppercase backdrop-blur">
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-heading text-foreground text-xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border-accent/30 bg-accent/10 text-accent-alt rounded-full border px-2.5 py-1 text-xs font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 border-t border-white/5 pt-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title} — GitHub repository`}
              className="text-muted-foreground hover:border-accent/40 hover:text-accent-alt inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors"
            >
              <FaGithub className="size-4" aria-hidden />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title} — live site`}
              className="text-muted-foreground hover:border-accent/40 hover:text-accent-alt inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors"
            >
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </div>
    </motion.li>
  );
}
