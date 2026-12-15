import type { MetadataRoute } from "next";
import { siteSettings, siteUrl } from "./data/profile";
import { projects } from "./data/projects";
import { funPages } from "./data/fun";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...(siteSettings.showProjects ? projects : []).map((project) => ({
      url: `${siteUrl}/projects/${project.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...(siteSettings.showFun ? funPages : []).map((page) => ({
      url: `${siteUrl}/fun/${page.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
