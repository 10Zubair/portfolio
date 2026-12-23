import type { SkillGroup } from "@/types";

/** Mirrors the resume's Technical Skills section exactly. */
export const SKILL_GROUPS: SkillGroup[] = [
  { category: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL"] },
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Chrome Extensions (Manifest V3)",
      "Plasmo",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Hono",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "Supabase Edge Functions (Deno)",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase", "Firestore", "Redis"],
  },
  {
    category: "Payments & Billing",
    highlight: true,
    items: [
      "Stripe (3D Secure)",
      "Chargebee",
      "PaymentKit",
      "PayPal",
      "Whop",
      "Subscription lifecycle",
      "Webhooks",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "GCP (Cloud Run, Cloud Functions, Cloud Build)",
      "AWS (S3, Lambda, RDS)",
      "Cloudflare Workers",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    category: "AI & Integrations",
    highlight: true,
    items: [
      "Claude API",
      "DeepL",
      "AI translation post-editing",
      "Customer.io",
      "Google Ads conversion tracking",
    ],
  },
  {
    category: "Testing & Monitoring",
    items: [
      "Jest",
      "Vitest",
      "Playwright",
      "Cypress",
      "Sentry",
      "Grafana",
      "UptimeRobot",
      "Cloudflare Analytics Engine",
    ],
  },
  {
    category: "Security",
    items: ["TOTP two-factor authentication", "OAuth", "CSRF protection", "API security"],
  },
  {
    category: "Practices",
    items: ["Git", "GitHub", "Bitbucket", "Agile and Scrum", "Code review", "Mentoring"],
  },
];
