import { cn } from "@/lib/utils";

/** A row of mono technology tags. */
export function StackList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul aria-label="Technologies" className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="border-border text-text-muted rounded-md border px-2 py-1 font-mono text-[0.6875rem]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
