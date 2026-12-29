import { describe, expect, it } from "vitest";
import { compareQuotes, emptyCafe, quoteCafe } from "./cafe-comparison";

const option = { ...emptyCafe(), each: "١۵۰٬۰۰۰", shared: "۱۰۰۰۰۰", current: true };
describe("café menu comparison", () => {
  it("uses the table minimum once, then adds non-creditable charges", () => {
    expect(quoteCafe({ ...option, minimum: "500000", extra: "50000" }, 2, "540000"))
      .toMatchObject({ total: 550000, topUp: 100000, share: 275000, remaining: -10000 });
    expect(quoteCafe({ ...option, minimum: "200000" }, 2, "400000"))
      .toMatchObject({ total: 400000, topUp: 0, remaining: 0 });
  });
  it("uses the whole common price once, with a rounded-up equal contribution", () => {
    expect(quoteCafe(option, 3, "")).toMatchObject({ share: 183334, total: 550000, remaining: null });
    expect(quoteCafe({ ...option, shared: "۰", extra: "0" }, 1, "150000")?.total).toBe(150000);
  });
  it("rejects incomplete or invalid offers without marking them free", () => {
    for (const change of [{ each: "" }, { each: "0" }, { extra: "-1" }, { shared: "1.5" }, { minimum: "3e3" }]) {
      expect(quoteCafe({ ...option, ...change }, 2, "")).toBeNull();
    }
    for (const n of [0, 1.5, 11]) expect(quoteCafe(option, n, "")).toBeNull();
    expect(quoteCafe(option, 2, "۰")).toBeNull();
    expect(compareQuotes([null, quoteCafe(option, 2, "")])).toBeNull();
  });
  it("reports all ties and marks the comparison provisional if a price is unconfirmed", () => {
    const a = quoteCafe(option, 2, "");
    const b = quoteCafe({ ...option, each: "200000", current: false }, 2, "");
    expect(compareQuotes([a, b, a])).toEqual({ lowest: [0, 2], difference: 100000, confirmed: false });
    expect(compareQuotes([a, a])).toEqual({ lowest: [0, 1], difference: 0, confirmed: true });
    expect(compareQuotes([a])).toBeNull();
  });
});
