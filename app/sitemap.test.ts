import { describe, expect, it } from "vitest";
import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import sitemap from "./sitemap";
import robots from "./robots";
import nextConfig from "../next.config";
import { blogPosts } from "@/lib/data/blog-posts";

describe("reviewed public pages", () => {
  const paths = ["/", "/about", "/contact", "/for-business", "/compare-cafes", "/blog",
    ...blogPosts.map(post => "/blog/" + post.slug)];
  it("only submits reviewed pages, with no synthetic freshness", () => {
    expect(sitemap()).toEqual(paths.map(path => ({ url: "https://nazarato.ir" + path })));
  });

  it("lets crawlers read noindex while advertising the canonical sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/", disallow: "/api/" },
      sitemap: "https://nazarato.ir/sitemap.xml",
    });
  });

  it("enforces exact paths, including child, archive and lookalike URLs", async () => {
    for (const path of paths.concat(["/profile", "/about-us", "/search?q=abc", "/contact/edit", "/categories/food",
      "/blog/tag/test", "/blog/unknown", "/blog/rasht-cafe-budget-copy", "/blog/rasht-cafe-budget/edit", "/company/demo"])) {
      const response = await unstable_getResponseFromNextConfig({ url: "https://nazarato.ir" + path, nextConfig });
      expect(response.headers.get("x-robots-tag"), path).toBe(paths.includes(path) ? null : "noindex, follow");
    }
  });
});
