import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AssetImage } from "@/components/ui/asset-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GITHUB_HANDLE } from "@/lib/constants";
import { PROJECTS } from "@/lib/data/projects";
import type { Project } from "@/types";

export function OtherWork() {
  return (
    <section id="other-work" className="border-border scroll-mt-20 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <SectionHeading
          index="04"
          eyebrow="Other work"
          title="Smaller builds"
          action={
            <a
              href={`https://github.com/${GITHUB_HANDLE}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="group text-text-muted hover:text-text inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors"
            >
              All repositories on GitHub
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          }
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="li"
      delay={index * 40}
      className="group border-border bg-bg-elev hover:border-text-subtle/60 relative flex flex-col overflow-hidden rounded-2xl border transition-colors duration-200"
    >
      <div className="border-border relative border-b">
        <AssetImage
          src={project.image ?? ""}
          alt={`${project.title} screenshot`}
          label="Screenshot, 16:10, ~1200x750"
          className="aspect-16/10 w-full"
          imageClassName="transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(min-width: 1024px) 22rem, (min-width: 768px) 45vw, 100vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="label-mono text-text-subtle">{project.tag}</p>
        <h3 className="mt-2 font-semibold">{project.title}</h3>
        <p className="text-text-muted mt-2 flex-1 text-sm leading-relaxed">{project.description}</p>

        <div className="mt-5">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="text-text inline-flex min-h-11 items-center gap-1.5 text-sm font-medium after:absolute after:inset-0 after:content-[''] hover:underline"
            >
              Live site
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          ) : (
            <span className="text-text-subtle inline-flex min-h-11 items-center text-sm">
              Private project
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}
