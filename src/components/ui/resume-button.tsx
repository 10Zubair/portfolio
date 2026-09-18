import { Download } from "lucide-react";

import { cn } from "@/lib/utils";

interface ResumeButtonProps {
  href: string;
  className?: string;
  label?: string;
}

export function ResumeButton({ href, className, label = "Download CV" }: ResumeButtonProps) {
  return (
    <a
      href={href}
      download
      aria-label={label}
      className={cn(
        "group/cv border-accent/60 text-foreground inline-flex cursor-pointer items-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium",
        "hover:bg-accent/10 transition-colors",
        className,
      )}
    >
      <Download
        className="size-4 transition-transform group-hover/cv:translate-y-0.5"
        aria-hidden
      />
      {label}
    </a>
  );
}
