export type IconName = "code" | "users" | "cap" | "pin" | "github" | "mail" | "phone";

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
  /** Human-readable form shown next to the icon, e.g. the address itself. */
  display?: string;
}

export interface Stat {
  value: string;
  label: string;
  detail: string;
}

/** A small side project, shown in the "Other work" grid. */
export interface Project {
  slug: string;
  title: string;
  /** The pill on the card art, e.g. "Full Stack". */
  tag: string;
  description: string;
  /** Screenshot under `public/`. Falls back to generated art when missing. */
  image?: string;
  /** Production URL. Omitted entirely rather than rendered as a dead button. */
  href?: string;
}

export interface Outcome {
  /** A headline figure, when the resume gives one. */
  value?: string;
  label: string;
}

/** Which schematic `CaseVisual` draws for a case study. */
export type CaseVisualKind = "proxy" | "billing" | "conversion" | "extension";

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  role: string;
  period: string;
  /** One line for cards and metadata. */
  summary: string;
  /** The situation that made the work necessary. */
  problem: string;
  /** The hardest part of the work, when there is one worth calling out. */
  challenge?: string;
  built: string[];
  outcomes: Outcome[];
  stack: string[];
  visual: CaseVisualKind;
  /** Up to 3 screenshots under `public/`, shown near the top of the case study. */
  screenshots?: { src: string; alt: string }[];
  /** External link (store page, live site), shown as a button in the case-study header. */
  link?: { label: string; href: string };
}

export interface Engagement {
  name: string;
  period: string;
  points: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  engagements: Engagement[];
}

export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Payments & Billing"
  | "Cloud & DevOps"
  | "AI & Integrations"
  | "Testing & Monitoring"
  | "Security"
  | "Practices";

export interface SkillGroup {
  category: SkillCategory;
  items: string[];
  /** Areas the portfolio leads with get the accent treatment. */
  highlight?: boolean;
}
