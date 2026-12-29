import { describe, expect, it } from "vitest";
import { calculateBudget, parseToman } from "./cafe-budget";

describe("private menu calculation", () => {
  it("supports Persian, Arabic and English amounts and grouped thousands", () => {
    expect(["۲۵۰٬۰۰۰", "٢٥٠٠٠٠", "250,000", "250 000"].map(parseToman)).toEqual(Array(4).fill(250000));
  });
  it("rejects ambiguous prices, negative or unsafe values", () => {
    for (const value of ["", "۰", "1.5", "-3", "12,34", "100 ت", "1e2", "9999999999999999999"]) {
      expect(parseToman(value)).toBeNull();
    }
  });
  it("counts a shared item once and rounds the per-person ceiling down", () => {
    expect(calculateBudget({ people: 3, total: "۱۰۰۰۰۰۰", shared: "۱۰۰٬۰۰۰", each: "۳۱۰۰۰۰" }))
      .toEqual({ allowance: 300000, cost: 1030000, remaining: -30000 });
    expect(calculateBudget({ people: 3, total: "۱۰۰", shared: "", each: "" }))
      .toEqual({ allowance: 33, cost: null, remaining: null });
  });
  it("shows a quote without a budget, never silently treats invalid or missing prices as zero", () => {
    expect(calculateBudget({ people: 2, total: "", shared: "۰", each: "۵۰" }))
      .toEqual({ allowance: null, cost: 100, remaining: null });
    expect(calculateBudget({ people: 2, total: "۵۰", shared: "۱۰۰", each: "" }))
      .toEqual({ allowance: -25, cost: null, remaining: null });
    for (const people of [0, -1, 2.5, 11]) {
      expect(calculateBudget({ people, total: "۱۰۰", shared: "", each: "" })).toBeNull();
    }
    expect(calculateBudget({ people: 2, total: "۵۰", shared: "-2", each: "" })).toBeNull();
  });
});
