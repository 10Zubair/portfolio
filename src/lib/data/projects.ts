import { BarChart3, ScanSearch, ShoppingBag, Sparkles } from "lucide-react";

import { GITHUB_HANDLE } from "@/lib/constants";
import type { Project } from "@/types";

const repo = (name: string) => `https://github.com/${GITHUB_HANDLE}/${name}`;

export const PROJECTS: Project[] = [
  {
    slug: "sentinel-extension",
    title: "Sentinel — AI Detection in the Browser",
    description:
      "A Chrome extension that flags AI-generated text inline inside Google Docs, Notion, and Gmail, and rewrites it into natural prose with one click. Sentence-level highlighting runs on a streaming API without blocking the editor.",
    tags: ["Plasmo", "React", "Chrome MV3"],
    category: "Browser Extension",
    icon: ScanSearch,
    accent: { from: "#f59e0b", via: "#b45309", to: "#0a1628" },
    repoUrl: repo("sentinel"),
  },
  {
    slug: "atlas-analytics",
    title: "Atlas — Self-serve Analytics",
    description:
      "A dashboard that lets customers explore funnels and cohorts without filing support tickets. Query results stream into virtualized tables; cut support volume 60% in the first quarter after launch.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    category: "SaaS Dashboard",
    icon: BarChart3,
    accent: { from: "#2563eb", via: "#1e40af", to: "#0a1628" },
    repoUrl: repo("atlas"),
  },
  {
    slug: "loop-commerce",
    title: "Loop — Headless Commerce",
    description:
      "Real-time inventory, sub-second checkout, and a CMS the marketing team actually enjoys using. Redis-backed cart sessions and optimistic UI keep the storefront feeling instant under load.",
    tags: ["React", "Node.js", "Redis"],
    category: "E-commerce",
    icon: ShoppingBag,
    accent: { from: "#a855f7", via: "#6d28d9", to: "#0a1628" },
    repoUrl: repo("loop"),
  },
  {
    slug: "drift-copilot",
    title: "Drift — AI Writing Co-pilot",
    description:
      "Streaming completions, reusable prompt templates, and an editor that feels native rather than bolted-on. Built end-to-end — model gateway, token accounting, and UI — in a focused six-week sprint.",
    tags: ["Tailwind", "tRPC", "Prisma"],
    category: "AI Product",
    icon: Sparkles,
    accent: { from: "#10b981", via: "#0d9488", to: "#0a1628" },
    repoUrl: repo("drift"),
  },
];
