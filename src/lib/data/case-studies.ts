import type { CaseStudy } from "@/types";

/**
 * The resume is the only source for these. Reword for flow, but never add a
 * number, technology or result that is not on it.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "go-locale",
    title: "go-locale: website localization platform",
    client: "Devsloop Tech · 6 production products",
    role: "Sole developer",
    period: "2026",
    summary:
      "A localization platform built from scratch and rolled out to 6 production products in about five weeks.",
    problem:
      "Several production products needed to serve translated, SEO-ready pages per language, including signed-in, form-heavy sites, without each team rebuilding their app for internationalization.",
    built: [
      "A reverse proxy, translation memory, in-page language switcher and admin dashboard in TypeScript, Node.js, Hono, PostgreSQL (Supabase) and React.",
      "A rollout to FollowOtter, TweetEraser, FollowSpy, RapidTranslate, Beambox and Smodin, serving SEO-ready pages per language with hreflang, canonical URLs, Open Graph and translated JSON-LD.",
      "An AI refinement pipeline where the Claude API post-edits DeepL and Smodin MT output to match each brand voice, with a background worker that handles the busiest pages first within a daily budget.",
      "A proxy that is safe for signed-in sites: pages carrying CSRF tokens render per visitor and are never cached, the visitor's language survives sign-in, and form posts and OAuth callbacks are handled correctly.",
      "URL-based translation management with sitemap scanning, scheduled sync, per-language word counts, per-project glossaries, brand tone and cost tracking for every engine call.",
      "Production infrastructure on Cloudflare Workers, Google Cloud Run, Docker and GitHub Actions, with CI/CD and origin fallback routing.",
      "Monitoring: per-page edge traffic in Cloudflare Analytics Engine, daily rollups, proxy error and latency tracking, Slack alerts, Grafana log search, Google Search Console data, 16 UptimeRobot monitors and a Health view with incident tracking.",
    ],
    outcomes: [
      { value: "6", label: "production products running on the platform" },
      { value: "~5 wks", label: "to build and roll out: 140+ commits, 45+ pull requests" },
      {
        value: "97%",
        label: "of a site's Spanish strings refined by Claude in one run, for $2.19",
      },
      {
        label:
          "Resolved a multi-day production outage caused by Cloudflare challenging the proxy IP",
      },
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Hono",
      "PostgreSQL",
      "Supabase",
      "React",
      "Claude API",
      "DeepL",
      "Cloudflare Workers",
      "Cloud Run",
      "Docker",
      "GitHub Actions",
    ],
    visual: "proxy",
  },
  {
    slug: "smodin-billing",
    title: "Smodin.io: billing, payments and security",
    client: "Smodin.io · AI writing platform, 1M+ users",
    role: "Billing, payments and security",
    period: "Jul 2025 – Jun 2026",
    summary:
      "Subscription billing, multi-provider payments and admin security for an AI writing platform with 1M+ users.",
    problem:
      "Billing ran across Stripe, Chargebee, PaymentKit and PayPal at once, and defects in that path showed up directly as wrong charges, missing accounts and misreported revenue.",
    built: [
      "Fixed a billing defect that charged customers without creating their accounts, and repaired the affected accounts in Firestore and MongoDB from a 33-subscription action table.",
      "Implemented Stripe 3D Secure for Chargebee checkout and saved-card in-app charges (reactivation, seats, credits, API add-ons), and upgraded the Stripe API version behind Chargebee after verifying payments across Chargebee and PaymentKit.",
      "Built admin TOTP two-factor authentication across 3 services (NestJS, Express, Next.js) with encrypted secrets, one-time backup codes and a recovery script.",
      "Built a refund report across Stripe, Chargebee, PaymentKit and PayPal, and fixed a checkout identity mismatch between the signed-in session and the buyer's typed email, including across browser tabs.",
      "Fixed API word usage resetting outside real renewals, plus PaymentKit credit reversals, credit notes and currency handling.",
      "Tightened API security: removed an unauthenticated module, hid retired and internal endpoints from Swagger docs, blocked disposable email domains at checkout, and resolved IAM and CORS failures on production Cloud Functions.",
    ],
    outcomes: [
      {
        value: "33",
        label:
          "subscriptions in the action table used to repair accounts charged without being created",
      },
      { value: "100x", label: "revenue overstatement in HUF and IDR corrected and backfilled" },
      {
        value: "3",
        label: "services secured with admin TOTP two-factor authentication, released to production",
      },
      { value: "4", label: "payment providers covered by a single refund report" },
    ],
    stack: [
      "Stripe",
      "Chargebee",
      "PaymentKit",
      "PayPal",
      "NestJS",
      "Express",
      "Next.js",
      "MongoDB",
      "Firestore",
      "Cloud Functions",
    ],
    visual: "billing",
  },
  {
    slug: "social-analytics-saas",
    title: "Consumer social analytics SaaS",
    client: "FollowOtter · FollowSpy · Recent Follow",
    role: "Full stack engineer",
    period: "2026",
    summary:
      "Launched FollowOtter in about a week and rebuilt a shared Supabase backend that serves several consumer products.",
    problem:
      "Several closely related consumer products each needed checkout, conversions, email and admin tooling, and duplicating that per product would not scale.",
    built: [
      "Took FollowOtter from a fork of FollowSpy to a live production launch (rebrand, production Supabase setup, secrets, first deploy), then moved it onto the FollowSpy backend so both share one codebase.",
      "The payment and conversion path: PaymentKit checkout inside results pages, purchase webhook retries, ad landing pages, Google Ads conversion tracking and server-side Whop conversions.",
      "A reworked shared Supabase Edge Functions backend (Deno, TypeScript, PostgreSQL) with per-product purchase hooks, email, Customer.io, alerts and webhooks, one admin panel for every product, and access isolated between products.",
      "Sentry error tracking on Edge Functions, plus a GitHub Actions workflow that deploys any labelled pull request to staging and verifies the update.",
      "SEO static pre-rendering for Recent Follow with Puppeteer in Docker, deployed by GitHub Actions to staging and production.",
    ],
    outcomes: [
      { value: "~1 wk", label: "from fork to FollowOtter's live production launch" },
      {
        value: "20+",
        label:
          "QA bugs fixed to launch FollowOtter in Spanish, with purchase analytics by language",
      },
      { label: "Sentry uncovered a production configuration gap that had silenced error logs" },
      {
        label:
          "Resolved a production outage by redeploying an omitted backend function, returning requests from HTTP 400 to 200",
      },
    ],
    stack: [
      "Supabase Edge Functions",
      "Deno",
      "TypeScript",
      "PostgreSQL",
      "PaymentKit",
      "Whop",
      "Customer.io",
      "Sentry",
      "Puppeteer",
      "GitHub Actions",
    ],
    visual: "shared-backend",
  },
  {
    slug: "smodin-extension",
    title: "Smodin Chrome extension",
    client: "Smodin.io",
    role: "Co-built from scratch with the team",
    period: "Jul 2025 – Jun 2026",
    summary:
      "A Manifest V3 extension that brings Smodin's AI detection and rewriting into Google Docs, Notion, Gmail and Sheets.",
    problem:
      "Bring Smodin's AI detection and rewriting into the tools people already write in, rather than only the Smodin web app.",
    built: [
      "Co-built the extension from scratch with the team on Chrome Manifest V3.",
      "AI detection and rewriting inside Google Docs, Notion, Gmail and Sheets.",
      "A side panel and keyboard shortcuts so the tools work without leaving the page.",
    ],
    outcomes: [
      { value: "4", label: "writing surfaces supported: Google Docs, Notion, Gmail and Sheets" },
    ],
    stack: ["Chrome Extensions (Manifest V3)"],
    visual: "extension",
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
