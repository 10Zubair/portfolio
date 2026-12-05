import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    slug: "cover-letter-humanizer",
    title: "Cover Letter Humanizer",
    tag: "Full Stack",
    description:
      "Admin analytics dashboard for Cover Letter Humanizer with KPI cards, a conversion funnel and usage insights.",
    image: "/projects/cover-letter-humanizer.png",
    href: "https://smodin.dev/cover-letter-humanizer",
  },
  {
    slug: "ai-mock-interview",
    title: "AI Mock Interview",
    tag: "Frontend",
    description:
      "Interactive mock interview platform with real-time feedback and performance analytics.",
    image: "/projects/ai-mock-interview.png",
    // TODO: add the live URL — the card omits the link until then
  },
  {
    slug: "punctuality-points",
    title: "Punctuality Points Backend",
    tag: "Full Stack",
    description:
      "NestJS backend with PostgreSQL, custom decorators, JWT auth and a clean API architecture.",
    image: "/projects/punctuality-points.png",
    // TODO: add the live URL — the card omits the link until then
  },
];
