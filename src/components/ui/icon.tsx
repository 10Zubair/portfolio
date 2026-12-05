import { Code2, GraduationCap, Mail, MapPin, Phone, Users } from "lucide-react";

import { cn } from "@/lib/utils";
import type { IconName } from "@/types";

const LUCIDE = {
  code: Code2,
  users: Users,
  cap: GraduationCap,
  pin: MapPin,
  mail: Mail,
  phone: Phone,
} as const;

/** lucide v1 dropped its brand marks, so GitHub ships as a local path. */
const GITHUB_PATH =
  "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.8 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cn("size-4", className)}>
        <path d={GITHUB_PATH} />
      </svg>
    );
  }

  const Glyph = LUCIDE[name];
  return <Glyph aria-hidden className={cn("size-4", className)} />;
}
