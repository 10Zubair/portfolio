import { cn } from "@/lib/utils";

interface OpenToWorkProps {
  className?: string;
  label?: string;
}

export function OpenToWork({ className, label = "Open to work" }: OpenToWorkProps) {
  return (
    <span
      className={cn(
        "border-border/80 bg-surface/70 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span
          className="bg-accent/70 absolute inset-0 rounded-full"
          style={{ animation: "pulse-dot 1.8s ease-in-out infinite" }}
        />
        <span className="bg-accent relative inline-flex size-2 rounded-full" />
      </span>
      <span className="text-foreground/90">{label}</span>
    </span>
  );
}
