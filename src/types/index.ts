import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavLink {
  id: string;
  label: string;
  href: string;
  icon: IconComponent;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProjectAccent {
  from: string;
  via: string;
  to: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  icon: IconComponent;
  accent: ProjectAccent;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  start: string;
  end: string | "Present";
  achievements: string[];
  location?: string;
}

export type SkillCategory = "Frontend" | "Backend" | "DevOps" | "Tools";

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: IconComponent;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  icon: IconComponent;
  accent: ProjectAccent;
}
