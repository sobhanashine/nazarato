"use server";

import { insertContactSubmission } from "@/lib/data/contact";
import { parseCafeRequest, type CafeField } from "./intake";

type CafeResult = { ok: true } | { ok: false; field?: CafeField; error: string };

export async function submitCafeRequest(input: unknown): Promise<CafeResult> {
  const request = parseCafeRequest(input);
  if (!request.ok) return request;
  try {
    await insertContactSubmission(request.value);
    return { ok: true };
  } catch {
    console.error("[cafe-intake] private inbox write failed", { route: "/for-business", version: 1 });
    return { ok: false, error: "ثبت درخواست تأیید نشد. اطلاعاتت روی همین صفحه مانده. کمی بعد دوباره امتحان کن." };
  }
}
