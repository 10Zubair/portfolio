import { Reveal } from "@/components/ui/reveal";
import { STATS } from "@/lib/constants";

export function Stats() {
  return (
    <section aria-label="At a glance" className="border-border border-y">
      <ul className="divide-border mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4 lg:divide-x">
        {STATS.map((stat, i) => (
          <Reveal
            as="li"
            key={stat.label}
            delay={i * 40}
            className="border-border px-6 py-8 max-lg:odd:border-r max-lg:nth-[-n+2]:border-b sm:py-10"
          >
            <p className="text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-4xl">
              {stat.value}
            </p>
            <p className="text-text mt-2 text-sm font-medium">{stat.label}</p>
            <p className="text-text-subtle mt-1 font-mono text-xs">{stat.detail}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
