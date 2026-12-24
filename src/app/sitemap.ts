import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://craya-website.vercel.app/",
      lastModified: new Date("2026-12-16"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://craya-website.vercel.app/terms",
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://craya-website.vercel.app/privacy",
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
