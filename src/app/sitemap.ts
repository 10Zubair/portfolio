import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants";
import { CASE_STUDIES } from "@/lib/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE.domain, lastModified, changeFrequency: "monthly", priority: 1 },
    ...CASE_STUDIES.map((study) => ({
      url: `${SITE.domain}/work/${study.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
