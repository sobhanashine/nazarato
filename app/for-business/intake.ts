import { CAFE_SUBJECT, validEmail, type ContactInput } from "@/app/contact/validation";

export type CafeField = "branch" | "address" | "role" | "email" | "source" | "consent" | "allowLink";
type Result = { ok: true; value: ContactInput } | { ok: false; field: CafeField; error: string };
const fail = (field: CafeField, error: string): Result => ({ ok: false, field, error });
const text = (value: unknown) => typeof value === "string" ? value.trim() : "";
const singleLine = (s: string) => !/[\p{Cc}\u202A-\u202E\u2066-\u2069<>]/u.test(s);

export const consentText = "برای معرفی این شعبه اختیار دارم و اجازه می‌دهم نظراتو پس از بررسی، نام و نشانی عمومی شعبه را نمایش دهد.";
export const linkText = "اجازه می‌دهم لینک رسمی کافه یا منو هم بعد از بررسی نمایش داده شود.";

// This is an unverified claim. Never resolve a submitted URL or turn this inbox record into a public source.
function officialLink(input: string): string | null {
  if (!/^https:\/\//i.test(input) || input.length > 420 || !singleLine(input) ||
      /[\s\\?#]/.test(input) || /%(?:00|0a|0d)/i.test(input)) return null;
  try {
    const url = new URL(input);
    if (url.username || url.password || url.port || url.href.length > 500) return null;
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/i.test(url.hostname)) return null;
    if (/\.(?:local|localhost|internal|onion|invalid)$/i.test(url.hostname)) return null;
    return url.href;
  } catch { return null; }
}

export function parseCafeRequest(input: unknown): Result {
  const values = input && typeof input === "object" && !Array.isArray(input) ? input as Record<string, unknown> : {};
  const branch = text(values.branch), address = text(values.address), email = text(values.email);
  if (!singleLine(branch) || branch.length < 2 || branch.length > 80 || !/\p{L}/u.test(branch))
    return fail("branch", "نام کافه و شعبه را در ۲ تا ۸۰ حرف بنویس.");
  if (!singleLine(address) || address.length < 8 || address.length > 240 || !/\p{L}/u.test(address))
    return fail("address", "محله، خیابان و نزدیک‌ترین تقاطع را در ۸ تا ۲۴۰ حرف بنویس.");
  const source = officialLink(text(values.source));
  if (!source) return fail("source", "لینک عمومی را با https:// و بدون کد پیگیری، علامت سؤال یا # وارد کن.");
  const role = values.role;
  if (role !== "owner" && role !== "representative") return fail("role", "سمتت را در کافه مشخص کن.");
  if (!singleLine(email) || !validEmail(email)) return fail("email", "یک ایمیل معتبر برای پیگیری بنویس.");
  if (values.consent !== true) return fail("consent", "اختیار معرفی و اجازهٔ نمایش نام و نشانی را تأیید کن.");
  if (typeof values.allowLink !== "boolean") return fail("allowLink", "وضعیت اجازهٔ نمایش لینک مشخص نیست.");
  const message = JSON.stringify({
    version: 1, city: "رشت", branch, address, source, role,
    consent: consentText, linkConsent: values.allowLink ? linkText : null,
    requestedFields: values.allowLink ? ["branch", "address", "source"] : ["branch", "address"],
    verification: "pending",
  });
  return { ok: true, value: { name: branch, email, subject: CAFE_SUBJECT, message } };
}
