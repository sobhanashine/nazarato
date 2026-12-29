import type { MetadataRoute } from "next";
import { indexablePaths, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map(path => ({ url: SITE_URL + path }));
}
