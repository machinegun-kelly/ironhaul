import type { MetadataRoute } from "next";

import { truckListings } from "@/lib/truck-data";
import { baseMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const siteUrl = baseMetadata.metadataBase?.toString() ?? "https://www.ironhaul.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const base: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    {
      url: `${siteUrl}/inventory`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${siteUrl}/financing`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.4 },
    {
      url: `${siteUrl}/sell-your-truck`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    { url: `${siteUrl}/search`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const trucks: MetadataRoute.Sitemap = truckListings.map((t) => ({
    url: `${siteUrl}/inventory/${t.id}`,
    changeFrequency: "weekly",
    priority: 0.85,
    lastModified: new Date().toISOString(),
  }));

  return [...base, ...trucks];
}

