import { describe, expect, it } from "vitest";
import { blogPosts, getBlogPost } from "./blog-posts";

describe("public guides", () => {
  it("offers a local decision, a budget and context for reviews", () => {
    for (const slug of ["rasht-cafe-budget", "golsar-cafe-guide", "complete-guide-to-online-reviews"]) {
      expect(getBlogPost(slug)?.content.length).toBeGreaterThan(5);
    }
    expect(new Set(blogPosts.map(p => p.title)).size).toBe(blogPosts.length);
    expect(new Set(blogPosts.map(p => JSON.stringify(p.content))).size).toBe(blogPosts.length);
  });
  it("publishes no placeholder ratings, testimonials, embedded HTML or fictitious activity", () => {
    expect(JSON.stringify(blogPosts)).not.toMatch(/هزاران تجربه|حالا واقعا ما|۱۲ اردیبهشت ۱۴۰۳/);
    expect(blogPosts.some(p => p.content.some(b => b.type === "html" || b.type === "quote"))).toBe(false);
  });
});
