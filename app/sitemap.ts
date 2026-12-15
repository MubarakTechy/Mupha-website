import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data/site";
import { SERVICES } from "@/lib/data/services";
import { PROJECTS } from "@/lib/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/about", 0.7),
    page("/services", 0.9),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.8)),
    page("/projects", 0.9, "weekly"),
    ...PROJECTS.filter((p) => p.status !== "concept").map((p) => page(`/projects/${p.slug}`, 0.6)),
    page("/contact", 0.8),
    page("/get-a-quote", 0.9),
  ];
}
