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
  // Only exact reviewed routes reach this point. Never pass calculator or form state.
  const slug = path.slice(1).replaceAll("/", "-") || "home";
  const images = [{ url: SITE_URL + "/share/" + slug + ".jpg", width: 1200, height: 630, alt: title }];
  return {
    title, description, alternates: { canonical: url }, robots: { index: true, follow: true },
    openGraph: {
      type: article ? "article" : "website", locale: "fa_IR", siteName: "نظراتو",
      title, description, url, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
