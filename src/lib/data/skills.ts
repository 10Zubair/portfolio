import {
  SiDocker,
  SiGit,
  SiGraphql,
  SiJest,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaAws, FaFigma } from "react-icons/fa6";

import type { Skill } from "@/types";

export const SKILLS: Skill[] = [
  // Frontend
  { name: "TypeScript", category: "Frontend", icon: SiTypescript },
  { name: "React", category: "Frontend", icon: SiReact },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs },
  { name: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss },
  { name: "MUI", category: "Frontend", icon: SiMui },

  // Backend
  { name: "Node.js", category: "Backend", icon: SiNodedotjs },
  { name: "PostgreSQL", category: "Backend", icon: SiPostgresql },
  { name: "Redis", category: "Backend", icon: SiRedis },
  { name: "GraphQL", category: "Backend", icon: SiGraphql },
  { name: "Prisma", category: "Backend", icon: SiPrisma },

  // DevOps
  { name: "Docker", category: "DevOps", icon: SiDocker },
  { name: "AWS", category: "DevOps", icon: FaAws },
  { name: "Vercel", category: "DevOps", icon: SiVercel },

  // Tools
  { name: "Git", category: "Tools", icon: SiGit },
  { name: "Figma", category: "Tools", icon: FaFigma },
  { name: "VS Code", category: "Tools", icon: VscVscode },
  { name: "Jest", category: "Tools", icon: SiJest },
];
