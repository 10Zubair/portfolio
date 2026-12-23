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
      "Fixed a billing defect that charged customers without creating their accounts, and repaired the affected accounts in Firestore and MongoDB.",
      "Implemented Stripe 3D Secure for Chargebee checkout and saved-card in-app charges (reactivation, seats, credits, API add-ons), and upgraded the Stripe API version behind Chargebee after verifying payments across Chargebee and PaymentKit.",
      "Built admin TOTP two-factor authentication across 3 services (NestJS, Express, Next.js) with encrypted secrets, one-time backup codes and a recovery script.",
      "Built a refund report across Stripe, Chargebee, PaymentKit and PayPal, and fixed a checkout identity mismatch between the signed-in session and the buyer's typed email, including across browser tabs.",
      "Fixed API word usage resetting outside real renewals, plus PaymentKit credit reversals, credit notes and currency handling.",
      "Tightened API security: removed an unauthenticated module, hid retired and internal endpoints from Swagger docs, blocked disposable email domains at checkout, and resolved IAM and CORS failures on production Cloud Functions.",
    ],
    outcomes: [
      { value: "100x", label: "revenue overstatement in HUF and IDR corrected and backfilled" },
      {
        value: "3",
        label: "services secured with admin TOTP two-factor authentication, released to production",
      },
      { value: "4", label: "payment providers covered by a single refund report" },
      { label: "Repaired accounts for customers who had been charged but never set up" },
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
    title: "Consumer social analytics products",
    client: "FollowOtter · FollowSpy · Recent Follow",
    role: "Full stack engineer",
    period: "2026",
    summary:
      "Launched FollowOtter in about a week, then built the payment, conversion and backend features behind FollowOtter, FollowSpy and Recent Follow.",
    problem:
      "Three consumer products needed fast launches, a dependable checkout and conversion path, lifecycle email and admin tooling, and a safe way to release backend changes to production.",
    built: [
      "Launched FollowOtter to live production in about a week: rebrand, production Supabase setup, secrets and first deploy.",
      "The payment and conversion path: PaymentKit checkout inside results pages, purchase webhook retries, ad landing pages, Google Ads conversion tracking and server-side Whop conversions.",
      "Extended the Supabase Edge Functions backend (Deno, TypeScript, PostgreSQL) behind these products with per-product purchase hooks, email, Customer.io, alerts and webhooks, admin panel tooling, and access isolated between products.",
      "Sentry error tracking on Edge Functions, plus a GitHub Actions workflow that deploys any labelled pull request to staging and verifies the update.",
      "SEO static pre-rendering for Recent Follow with Puppeteer in Docker, deployed by GitHub Actions to staging and production.",
    ],
    outcomes: [
      { value: "~1 wk", label: "to take FollowOtter live in production" },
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
    visual: "conversion",
  },
  {
    slug: "smodin-extension",
    title: "Smodin Chrome extension",
    client: "Smodin.io",
    role: "One of 2 developers: editor integrations, backend and login sync",
    period: "Jul 2025 – Jun 2026",
    summary:
      "A Chrome extension that brings Smodin's AI detection and humanizing into the editors people already write in. Live on the Chrome Web Store with 1K users and a 5.0 rating from 24 ratings.",
    problem:
      "People had to leave their document and open the Smodin web app to check or rewrite text. The extension needed to work inside each editor, but every editor is built differently: some use a simple text field, while others put the content inside iframes.",
    challenge:
      "Reading text from Notion and Microsoft Word Online and putting the new version back in. These needed their own handling because the editors are structured differently.",
    built: [
      "Editor integrations that read the user's selected text and insert the result, covering both simple text editors and iframe-based ones.",
      "The detect and humanize flow: select text, choose an action, and see either the AI percentage or the humanized version. Users can detect first and then humanize, or humanize first and then check the result.",
      "Login sync with the Smodin web app: signing in or out on the web does the same in the extension.",
      "The backend, API calls and plan handling behind the extension.",
      "Bug fixes across the extension.",
    ],
    outcomes: [
      { value: "1K", label: "users on the Chrome Web Store" },
      { value: "5.0", label: "rating from 24 ratings" },
    ],
    stack: ["React", "TypeScript", "Plasmo", "Chrome Extensions (Manifest V3)"],
    visual: "extension",
    screenshots: [
      {
        src: "/work/smodin-extension/screenshot-1.png",
        alt: "Smodin Chrome extension screenshot 1",
      },
      {
        src: "/work/smodin-extension/screenshot-2.png",
        alt: "Smodin Chrome extension screenshot 2",
      },
      {
        src: "/work/smodin-extension/screenshot-3.png",
        alt: "Smodin Chrome extension screenshot 3",
      },
    ],
    // TODO: add the Chrome Web Store URL. The button is hidden until this is set.
    // link: { label: "View on Chrome Web Store", href: "" },
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
