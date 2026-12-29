import type { Metadata } from "next";
import reviewed from "./indexable.json";

export const SITE_URL = "https://nazarato.ir";
export const BUDGET_PATH = "/blog/rasht-cafe-budget";
export const COMPARE_PATH = "/compare-cafes";
export const GUIDE_PATH = "/blog/golsar-cafe-guide";

// An optional external blog cannot inherit the repository's editorial approval.
export const indexablePaths = reviewed.filter(path => !process.env.WP_API_URL || !path.startsWith("/blog"));

export function publicMetadata(path: string, title: string, description: string, article = false): Metadata {
  if (!indexablePaths.includes(path)) return { title, description, robots: { index: false, follow: true } };
  const url = SITE_URL + path;
  const images = [{ url: SITE_URL + "/icon-512.png", width: 512, height: 512, alt: "نظراتو" }];
  return {
    title, description, alternates: { canonical: url }, robots: { index: true, follow: true },
    openGraph: {
      type: article ? "article" : "website", locale: "fa_IR", siteName: "نظراتو",
      title, description, url, images,
    },
    twitter: { card: "summary", title, description, images },
  };
}
