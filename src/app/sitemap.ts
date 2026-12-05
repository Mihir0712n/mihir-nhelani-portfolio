import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioConfig.brand.siteUrl,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
