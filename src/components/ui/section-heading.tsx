import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Section number, e.g. "01". */
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional element rendered opposite the heading on wide screens. */
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-6", className)}>
      <div className="max-w-2xl">
        <p className="label-mono text-text-subtle">
          <span className="text-brand">{index}</span>
          <span aria-hidden className="mx-2">
            /
          </span>
          {eyebrow}
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="text-text-muted mt-4 max-w-[60ch] leading-relaxed text-pretty">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </Reveal>
  );
}
