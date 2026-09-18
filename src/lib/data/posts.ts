import { Braces, Palette, Zap } from "lucide-react";

import type { BlogPostMeta } from "@/types";

export const POSTS: BlogPostMeta[] = [
  {
    slug: "shipping-fast",
    title: "Shipping fast without breaking things",
    description:
      "A field-guide to feature flags, progressive rollouts, and the unglamorous habits that make speed sustainable across a real team.",
    date: "2026-03-12",
    tags: ["Engineering", "Process"],
    readingTime: "6 min",
    icon: Zap,
    accent: { from: "#2563eb", via: "#1e40af", to: "#0a1628" },
  },
  {
    slug: "design-systems",
    title: "Design systems that survive contact with reality",
    description:
      "Most design systems decay within a quarter. Here are the small ownership habits that keep them useful long after the launch hype fades.",
    date: "2026-02-04",
    tags: ["Design", "Frontend"],
    readingTime: "8 min",
    icon: Palette,
    accent: { from: "#a855f7", via: "#6d28d9", to: "#0a1628" },
  },
  {
    slug: "type-driven-ui",
    title: "Type-driven UI patterns I keep reaching for",
    description:
      "TypeScript techniques that make components safer, leaner, and easier to delete when you outgrow them — with real examples from production.",
    date: "2026-01-09",
    tags: ["TypeScript", "React"],
    readingTime: "5 min",
    icon: Braces,
    accent: { from: "#10b981", via: "#0d9488", to: "#0a1628" },
  },
];
