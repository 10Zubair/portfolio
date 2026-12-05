import type { NavLink, SocialLink, Stat } from "@/types";

export const GITHUB_HANDLE = "10Zubair";

/**
 * Every claim here comes from the resume. Do not add metrics or technologies
 * that are not on it.
 *
 * TODO: `domain` is where this will actually be hosted.
 */
export const SITE = {
  name: "Muhammad Zubair Akhtar",
  shortName: "Zubair",
  initials: "MZA",
  role: "Senior Full Stack Engineer",
  location: "Gujranwala, Pakistan",
  email: "m.zubair4325@gmail.com",
  phone: "+92 315 4325105",
  domain: "https://muhammadzubair.dev", // TODO: real domain
  /** The CV every download button serves (public/Muhammad_Zubair_Akhtar_Resume.pdf). */
  resumePath: "/Muhammad_Zubair_Akhtar_Resume.pdf",
  /** File name the browser saves it under. */
  resumeFileName: "Muhammad_Zubair_Akhtar_Resume.pdf",

  availability: "Available for remote work",
  timezone: "UTC+5, overlaps EU business hours and US East Coast mornings",

  headline: "I build SaaS platforms, payment systems and AI pipelines that run in production.",

  intro:
    "Senior Full Stack Engineer with 5 years in TypeScript, React, Next.js, Node.js and NestJS. I built a website localization platform from scratch as its sole developer and rolled it out to 6 production products, and owned subscription billing and payments on Smodin.io, an AI writing platform with 1M+ users.",

  about:
    "Senior Full Stack Engineer with 5 years of experience across React, Next.js, Node.js, NestJS and TypeScript on PostgreSQL and MongoDB, with deep hands-on experience in subscription billing and payments. Deploys and operates production systems on Google Cloud Platform, AWS, Cloudflare Workers and Docker, integrates AI services such as the Claude API, and reviews code for other engineers.",

  tagline:
    "Senior Full Stack Engineer: TypeScript, React and Node.js across SaaS, payments and AI integrations. 5 years shipping production systems.",

  education: {
    degree: "BS in Computer Science",
    school: "GIFT University, Gujranwala",
    year: "2022",
  },

  languages: "English (professional), Urdu (native)",
} as const;

/** The proof strip under the hero. Every figure is on the resume. */
export const STATS: Stat[] = [
  { value: "5 yrs", label: "Full stack engineering", detail: "TypeScript, React, Node.js" },
  { value: "6", label: "Products localized", detail: "go-locale rollout in ~5 weeks" },
  { value: "1M+", label: "Users on Smodin.io", detail: "Billing, payments and security" },
  { value: "97%", label: "Strings refined for $2.19", detail: "Claude API post-editing run" },
];

export const NAV_LINKS: NavLink[] = [
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "capabilities", label: "Capabilities", href: "#capabilities" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: "mail",
    display: SITE.email,
  },
  {
    label: "Phone",
    href: `tel:${SITE.phone.replace(/\s+/g, "")}`,
    icon: "phone",
    display: SITE.phone,
  },
  {
    label: "GitHub",
    href: `https://github.com/${GITHUB_HANDLE}`,
    icon: "github",
    display: `github.com/${GITHUB_HANDLE}`,
  },
];

/** External links open in a new tab; mail and phone links do not. */
export const isExternal = (href: string) => href.startsWith("http");
