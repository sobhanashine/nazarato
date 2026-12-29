import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

describe("canonical domain redirects on Workers", () => {
  for (const host of ["www.nazarato.ir", "nazarato.sobhan-ashineh1.workers.dev"]) {
    it(`does not rely on an empty wildcard for ${host}/`, async () => {
      const redirects = (await nextConfig.redirects?.())?.filter(rule =>
        rule.has?.some(item => item.type === "host" && item.value === host.replaceAll(".", "\\."))
      );
      expect(redirects).toEqual([
        expect.objectContaining({ source: "/", destination: "https://nazarato.ir/", permanent: true }),
        expect.objectContaining({ source: "/:path+", destination: "https://nazarato.ir/:path+", permanent: true }),
      ]);
    });
  }
});
