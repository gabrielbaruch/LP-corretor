import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [{ url: siteConfig.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
