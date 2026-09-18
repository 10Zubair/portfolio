import type { ExperienceEntry } from "@/types";

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Smodin",
    role: "Senior Full-Stack Engineer",
    start: "2024",
    end: "Present",
    location: "Remote",
    achievements: [
      "Own the Chrome extension that brings AI detection and humanization into Google Docs, Notion, and Gmail — shipped Manifest V3 rewrite with zero downtime for existing users.",
      "Led the migration of the marketing site to Next.js with full i18n routing, lifting Core Web Vitals to green across all locales.",
      "Designed the public REST API surface (NestJS + Swagger) consumed by RapidAPI customers, with per-endpoint cost metering and rate limiting.",
    ],
  },
  {
    company: "Smodin",
    role: "Full-Stack Engineer",
    start: "2022",
    end: "2024",
    location: "Remote",
    achievements: [
      "Built the authenticated writer and AI-detection web app in React with TanStack Query, serving tens of thousands of daily sessions.",
      "Reduced p95 latency on the text-processing gateway from 800ms to 120ms with Redis caching and request coalescing.",
      "Introduced TypeScript strict mode and Zod boundary validation across three services, cutting production type errors to near zero.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    start: "2019",
    end: "2022",
    location: "Remote",
    achievements: [
      "Delivered 20+ client projects end-to-end — marketing sites, dashboards, and e-commerce builds — on React and Node.",
      "Ran the full lifecycle solo: scoping, design handoff, implementation, deployment, and post-launch support.",
      "Standardized a starter stack (Next.js, Postgres, CI on every push) that cut project setup from days to hours.",
    ],
  },
];
