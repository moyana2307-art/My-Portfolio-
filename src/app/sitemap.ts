import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { sections } from "@/data/navigation";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const sectionRoutes: MetadataRoute.Sitemap = sections.map((section) => ({
    url: `${profile.siteUrl}${section.href === "/" ? "" : section.href}`,
    changeFrequency: "monthly",
    priority: section.href === "/" ? 1 : 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${profile.siteUrl}/projects/${project.slug}`,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...sectionRoutes, ...projectRoutes];
}
