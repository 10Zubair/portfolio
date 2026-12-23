import type { SkillGroup } from "@/types";

/**
 * The full Technical Skills list from the resume, used on the /cv page.
 * The home page shows the shorter CAPABILITY_GROUPS below instead.
 */
export const CV_SKILL_GROUPS: SkillGroup[] = [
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

/** The trimmed list shown in the home page Capabilities section, in display order. */
export const CAPABILITY_GROUPS: SkillGroup[] = [
  {
    category: "Payments & Billing",
    highlight: true,
    items: ["Stripe", "Chargebee", "PayPal", "PaymentKit", "Subscription billing"],
  },
  { category: "AI & Integrations", highlight: true, items: ["Claude API", "DeepL"] },
  {
    category: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Chrome extensions (Plasmo)"],
  },
  { category: "Backend", items: ["Node.js", "NestJS", "Express", "REST APIs"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Supabase", "Redis"] },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "GCP", "Cloudflare Workers", "Docker", "GitHub Actions"],
  },
  { category: "Testing & Monitoring", items: ["Jest", "Playwright", "Sentry"] },
];
