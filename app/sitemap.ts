import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// The language links between these pages are in each page's metadata.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/ar` }];
}
