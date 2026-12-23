import type { ExperienceEntry } from "@/types";

/** Condensed from the resume's Professional Experience section. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Senior Software Engineer",
    company: "Devsloop Tech",
    location: "Lahore, Pakistan",
    start: "Jul 2025",
    end: "Present",
    summary:
      "Review code for and mentor 2–4 engineers while owning delivery end to end across 5 client products.",
    engagements: [
      {
        name: "go-locale: Website Localization Platform (sole developer)",
        period: "2026",
        points: [
          "Built the platform from scratch: reverse proxy, translation memory, in-page language switcher and admin dashboard. 140+ commits and 45+ pull requests in about five weeks.",
          "Rolled it out to 6 production products with SEO-ready pages per language: hreflang, canonical URLs, Open Graph and translated JSON-LD.",
          "Designed a Claude API pipeline that post-edits DeepL and Smodin MT output to each brand voice. One run refined 97% of a site's Spanish strings for $2.19.",
          "Deployed on Cloudflare Workers, Google Cloud Run, Docker and GitHub Actions, with monitoring, 16 uptime monitors and Slack alerts.",
        ],
      },
      {
        name: "Smodin.io: Billing, Payments and Security",
        period: "Jul 2025 – Jun 2026",
        points: [
          "Fixed a billing defect that charged customers without creating accounts, and repaired the affected accounts in Firestore and MongoDB.",
          "Implemented Stripe 3D Secure for Chargebee checkout and saved-card in-app charges, and upgraded the Stripe API version behind Chargebee.",
          "Built admin TOTP two-factor authentication across 3 services (NestJS, Express, Next.js), released to production.",
          "Corrected HUF and IDR revenue shown 100x too high, built a refund report across 4 payment providers, and tightened API security.",
        ],
      },
      {
        name: "Consumer Social Analytics Products: FollowOtter, FollowSpy, Recent Follow",
        period: "2026",
        points: [
          "Launched FollowOtter to production in about one week.",
          "Built the payment and conversion path: PaymentKit checkout, webhook retries, ad landing pages, Google Ads and Whop conversions.",
          "Extended the Supabase Edge Functions backend with per-product purchase hooks, Customer.io email, alerts and webhooks, and added Sentry error tracking.",
          "Launched the Spanish version of FollowOtter, fixing 20+ QA bugs, and added purchase analytics by language.",
        ],
      },
    ],
  },
  {
    role: "Software Engineer",
    company: "Devsloop Tech",
    location: "Lahore, Pakistan",
    start: "Nov 2021",
    end: "Jul 2025",
    engagements: [
      {
        name: "Smodin.io and Rewritely.io: AI writing platforms",
        period: "May 2023 – Jul 2025",
        points: [
          "Delivered user-facing features in Next.js and React, backed by NestJS and Express APIs on MongoDB and Firestore, with about 550 commits to the Smodin codebase.",
          "Built admin dashboard, reporting and analytics features used by internal operations and support teams.",
        ],
      },
      {
        name: "Zego: US property management platform",
        period: "Nov 2021 – Apr 2023",
        points: [
          "Built and maintained 2 MERN microservices, ContentTiles and Staff Resident: backend APIs, staff-facing screens and resident app integration.",
          "Developed Node.js and Express REST APIs with MongoDB data models, consumed by the Zego resident mobile app.",
          "Integrated AWS (S3, Lambda, RDS) and Redis into backend services.",
        ],
      },
    ],
  },
];
