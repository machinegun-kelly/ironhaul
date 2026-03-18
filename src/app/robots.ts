import type { MetadataRoute } from "next";

import { baseMetadata } from "@/lib/seo";

export const dynamic = "force-static";

const siteUrl = baseMetadata.metadataBase?.toString() ?? "https://www.ironhaul.example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

