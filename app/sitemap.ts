import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/projects";

const BASE = "https://saurabhbuilds.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/work-with-me`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/service-center-software`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/cafe-website`, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map((p) => ({
      url: `${BASE}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
