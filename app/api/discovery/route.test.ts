import { expect, it, vi } from "vitest";
import { GET } from "./route";

const catalog = vi.hoisted(() => vi.fn());
vi.mock("@/lib/data/discovery", () => ({ getDiscoveryCatalog: catalog }));

it("delivers the public projection without sharing cache or shop data", async () => {
  catalog.mockResolvedValueOnce({ local:false, businesses:[{ slug:"approved" }], shops:[{ name:"other" }] });
  const result = await GET();
  expect(await result.json()).toEqual([{ slug:"approved" }]);
  expect(result.headers.get("cache-control")).toContain("no-store");
});
it("never exports the isolated local catalog", async () => {
  catalog.mockResolvedValueOnce({ local:true, businesses:[{ slug:"private" }] });
  expect(await (await GET()).json()).toEqual([]);
});
