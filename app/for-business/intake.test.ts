import { describe, expect, it, vi } from "vitest";
import { parseCafeRequest } from "./intake";
import { submitCafeRequest } from "./actions";
import { CAFE_SUBJECT, validateContactInput } from "@/app/contact/validation";
import { insertContactSubmission } from "@/lib/data/contact";

vi.mock("@/lib/data/contact", () => ({ insertContactSubmission: vi.fn() }));

const base = {
  branch: " نام شعبه ", address: "رشت، گلسار، تقاطع نمونه", source: "https://example.org/menu",
  role: "owner", email: "hello@example.org", consent: true, allowLink: false,
};
describe("owner and representative requests", () => {
  it("keeps the contact address separate and never inherits an approval or public link", () => {
    const parsed = parseCafeRequest({ ...base, verified: true, customerList: ["test"], status: "approved" });
    if (!parsed.ok) throw Error(parsed.error);
    expect(parsed.value.name).toBe("نام شعبه");
    expect(parsed.value.message).not.toContain(base.email);
    expect(parsed.value.message).not.toContain("customerList");
    expect(JSON.parse(parsed.value.message)).toMatchObject({
      requestedFields: ["branch", "address"], linkConsent: null, verification: "pending",
    });
  });
  it("stores separate link permission only with an explicit opt-in", () => {
    const parsed = parseCafeRequest({ ...base, role: "representative", allowLink: true });
    expect(parsed.ok && JSON.parse(parsed.value.message).requestedFields).toContain("source");
    expect(validateContactInput({ name: "test", email: base.email, subject: CAFE_SUBJECT, message: "Plain text message" }).ok).toBe(false);
  });
  it("rejects malformed or ambiguous claims on the server", async () => {
    for (const bad of [null, [], { role: "visitor" }, { consent: "true" }, { consent: false },
      { allowLink: "on" }, { branch: "123" }, { address: "کم" }, { email: "bad" }, { source: "javascript:alert(1)" },
      { source: "https://a:b@example.org/" }, { source: "https://127.0.0.1/" }, { source: "https://[::1]" },
      { source: "https://site.ir/?token=private" }, { source: "https://test.local" }]) {
      const result = await submitCafeRequest(!bad || Array.isArray(bad) ? bad : { ...base, ...bad });
      expect(result.ok).toBe(false);
    }
    expect(insertContactSubmission).not.toHaveBeenCalled();
  });
  it("reports success only after durable intake and exposes no backend details on failure", async () => {
    vi.mocked(insertContactSubmission).mockResolvedValueOnce().mockRejectedValueOnce(new Error("storage detail"));
    expect(await submitCafeRequest(base)).toEqual({ ok: true });
    expect(insertContactSubmission).toHaveBeenCalledWith(expect.objectContaining({ email: base.email, subject: CAFE_SUBJECT }));
    const failed = await submitCafeRequest(base);
    expect(failed.ok).toBe(false);
    expect(JSON.stringify(failed)).not.toContain("storage detail");
  });
});
