import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap =
    portfolioConfig.projectsSection.items.map((project) => ({
      url: `${portfolioConfig.brand.siteUrl}/projects/${project.id}`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [
    {
      url: portfolioConfig.brand.siteUrl,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries,
  ];
}
