import type { MetadataRoute } from "next";
import { SITE, articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: new Date("2026-12-09"), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/guides`, lastModified: new Date("2026-12-09"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/about`, lastModified: new Date("2026-12-09"), changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE.url}/disclosure`, lastModified: new Date("2026-12-09"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/privacy`, lastModified: new Date("2026-12-09"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE.url}/guides/${a.slug}`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...articlePages];
}
