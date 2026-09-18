import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Briefcase, Home, Mail, Newspaper, Sparkles, User } from "lucide-react";

import type { NavLink, SocialLink } from "@/types";

export const GITHUB_HANDLE = "jerry-builds";

export const SITE = {
  name: "Jerry",
  role: "Full-Stack Developer",
  tagline:
    "I design and ship fast, scalable web products — from pixel-perfect React frontends to the Node services behind them.",
  bio: "I'm a Full-Stack Developer who takes products from idea to production — React frontends, design systems, Node services, and the database schemas underneath. For the last few years I've been deep in AI-powered writing tools: browser extensions used inside Google Docs and Gmail, public APIs serving millions of requests, and dashboards that turn model output into something people actually trust. I care about how software feels: micro-interactions, accessibility, and code that's a pleasure to read.",
  email: "hello@jerry.dev",
  domain: "https://jerry.dev",
  resumePath: "/resume.pdf",
  openToWork: true,
  scrambleRoles: ["Full-Stack Developer", "React Engineer", "Product Builder"],
  location: "Remote · UTC+5",
  availabilityNote: "Available for new projects",
} as const;

export const NAV_LINKS: NavLink[] = [
  { id: "hero", label: "Home", href: "#hero", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "projects", label: "Projects", href: "#projects", icon: Sparkles },
  { id: "blog", label: "Blog", href: "#blog", icon: Newspaper },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: `https://github.com/${GITHUB_HANDLE}`, icon: FaGithub },
  { label: "LinkedIn", href: `https://linkedin.com/in/${GITHUB_HANDLE}`, icon: FaLinkedin },
  { label: "Twitter", href: `https://x.com/${GITHUB_HANDLE}`, icon: FaXTwitter },
];
