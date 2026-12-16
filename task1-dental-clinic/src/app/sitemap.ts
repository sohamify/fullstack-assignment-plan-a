import type { MetadataRoute } from "next";

import { siteUrl } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
