import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

const LAST_UPDATED = "2026-12-09";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/interiors", priority: 0.7 },
  { path: "/business-solutions", priority: 0.7 },
  { path: "/opportunities", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return routes.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority,
  }));
}
