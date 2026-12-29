import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "ورود یا ثبت‌نام — نظراتو",
  description: process.env.NODE_ENV === "development" ? "با شماره موبایل وارد نظراتو شو." : "ورود پیامکی هنوز فعال نیست. راهنماهای نظراتو بدون حساب در دسترس‌اند.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const rawNext = typeof params.next === "string" ? params.next : "";

  // Already signed in → honour the ?next destination rather than always "/".
  if (await getSession()) {
    const dest =
      rawNext.startsWith("/") &&
      !rawNext.startsWith("//") &&
      !rawNext.startsWith("/\\")
        ? rawNext
        : "/";
    redirect(dest);
  }

  if (process.env.NODE_ENV !== "development") {
    return (
      <section className="rounded-3xl border border-glass-border bg-glass p-7 text-center">
        <h1 className="text-xl font-black">ورود پیامکی هنوز فعال نیست</h1>
        <p className="my-4 leading-8 text-muted">برای حساب میز و مطالعهٔ راهنماها به حساب کاربری نیاز نداری.</p>
        <Link href="/" className="inline-flex min-h-11 items-center text-mint">بازگشت به حساب میز</Link>
      </section>
    );
  }

  return <LoginForm next={rawNext} />;
}
