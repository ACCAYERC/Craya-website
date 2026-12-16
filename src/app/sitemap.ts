import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://craya-website.vercel.app/",
      lastModified: new Date("2026-12-16"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
