import type { MetadataRoute } from "next";
import { notePath, notes, series } from "@/lib/notes";
import { siteConfig } from "@/lib/site";

// Add every new route here as it is created.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/projects/patient-placement`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/projects/transfer-assistant`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/visualizations`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}${series.path}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...notes.map((note) => ({
      url: `${siteConfig.url}${notePath(note)}`,
      lastModified: new Date(`${note.published}T12:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
