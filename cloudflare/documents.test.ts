import { describe, expect, it } from "vitest";
import { publicDocument } from "./documents";

const pages = { "/": "home", "/for-business": "form", "/sitemap.xml": "feed", "/robots.txt": "rules", "/preview/golsar": "missing" };
const read = (path: string, init?: RequestInit) =>
  publicDocument(new Request("https://nazarato.ir" + path, init), pages);

describe("small Worker path for public documents", () => {
  it("can return anonymous HTML even when the Next runtime is unavailable", async () => {
    const response = read("/?utm_source=sample", { headers: { cookie: "nazarato-area-v1=tohid" } });
    expect(response?.headers.get("content-type")).toContain("text/html");
    expect(response?.headers.get("set-cookie")).toBeNull();
    expect(response?.headers.get("vary")).toContain("RSC");
    expect(await response?.text()).toBe("home");
    expect(read("/for-business", { method:"HEAD" })?.body).toBeNull();
  });
  it("serves sitemaps and crawler rules with correct types and preserves the preview 404", () => {
    expect(read("/sitemap.xml")?.headers.get("content-type")).toContain("application/xml");
    expect(read("/robots.txt")?.headers.get("content-type")).toContain("text/plain");
    expect(read("/preview/golsar")?.status).toBe(404);
    expect(read("/preview/golsar")?.headers.get("x-robots-tag")).toMatch(/noindex/);
  });
  it("leaves submissions, navigation requests and protected routes with Next", () => {
    for (const path of ["/admin","/profile","/search","/company/x","/api/auth/me","/blog/draft","/constructor"]) expect(read(path)).toBeNull();
    expect(read("/for-business", { method: "POST" })).toBeNull();
    for (const name of ["rsc","next-action","next-router-state-tree","next-router-segment-prefetch","next-router-prefetch","authorization"]) {
      expect(read("/",{ headers: { [name]:"1" } })).toBeNull();
    }
    expect(publicDocument(new Request("https://www.nazarato.ir/"), pages)).toBeNull();
  });
});
