import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { publicMetadata, indexablePaths, BUDGET_PATH } from "./site";

describe("publication boundaries", () => {
  it("uses the reviewed canonical for the article and social previews", () => {
    const url = "https://nazarato.ir/blog/rasht-cafe-budget";
    expect(publicMetadata(BUDGET_PATH, "هزینه", "راهنما", true)).toMatchObject({
      alternates: { canonical: url }, robots: { index: true }, openGraph: { type: "article", url },
    });
  });
  it("pairs each reviewed page with its own local large card and accessible title", () => {
    const seen = new Set<string>();
    for (const path of indexablePaths) {
      const title = "راهنمای انتخاب";
      const metadata = publicMetadata(path, title, "متن");
      const image = "/share/" + (path.slice(1).replaceAll("/", "-") || "home") + ".jpg";
      const images = [{ url: "https://nazarato.ir" + image, width: 1200, height: 630, alt: title }];
      expect(metadata.openGraph).toMatchObject({ images });
      expect(metadata.twitter).toMatchObject({ card: "summary_large_image", images });
      const bytes = readFileSync("public" + image);
      expect([...bytes.subarray(0, 3)]).toEqual([255, 216, 255]);
      expect(bytes.length).toBeLessThan(450_000);
      seen.add(image);
    }
    expect(seen.size).toBe(indexablePaths.length);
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
