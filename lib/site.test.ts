import { describe, expect, it, vi } from "vitest";
import { publicMetadata, BUDGET_PATH } from "./site";

describe("publication boundaries", () => {
  it("uses the reviewed canonical for the article and social previews", () => {
    const url = "https://nazarato.ir/blog/rasht-cafe-budget";
    expect(publicMetadata(BUDGET_PATH, "هزینه", "راهنما", true)).toMatchObject({
      alternates: { canonical: url }, robots: { index: true }, openGraph: { type: "article", url },
    });
  });
  it("does not grant drafts or tracking variants their own canonical", () => {
    for (const path of ["/blog/draft", BUDGET_PATH + "?copy=1", "/search", "/company/demo"]) {
      expect(publicMetadata(path, "آزمایش", "متن")).toEqual({
        title: "آزمایش", description: "متن", robots: { index: false, follow: true },
      });
    }
  });
  it("does not carry editorial approval to an external content source", async () => {
    vi.stubEnv("WP_API_URL", "https://cms.example.invalid");
    try {
      vi.resetModules();
      const site = await import("./site");
      expect(site.indexablePaths).toEqual(["/", "/about", "/contact", "/for-business", "/compare-cafes"]);
      expect(site.publicMetadata(BUDGET_PATH, "آزمایش", "متن").robots).toMatchObject({ index: false });
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
