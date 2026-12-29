import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import { CafeBudget } from "@/components/blog/CafeBudget";
import { GuideLinks } from "@/components/blog/GuideLinks";
import { Container } from "@/components/ui/Container";
import { blogPosts } from "@/lib/data/blog-posts";
import { GUIDE_PATH, COMPARE_PATH } from "@/lib/site";
import { BTN_PRIMARY } from "@/components/ui/styles";

export function CafeHome() {
  return (
    <Container>
      <section className="grid items-center gap-8 pb-12 pt-9 sm:py-16 lg:grid-cols-[1fr_0.93fr] lg:gap-14 lg:py-24">
        <div>
          <div className="mb-5 flex items-center gap-3 text-sm font-bold text-mint">
            <svg viewBox="0 0 42 36" className="h-9 w-11" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 13h25v4a12 12 0 0 1-12 12h-1A12 12 0 0 1 4 17zM29 14h4a5 5 0 0 1 0 10h-6M3 33h31M11 9c4-3-3-4 1-7m6 7c4-3-3-4 1-7m6 7c4-3-3-4 1-7" />
            </svg>
            نظراتو در رشت
          </div>
          <h1 className="text-[2.25rem] font-black leading-[1.4] tracking-tight text-strong sm:text-5xl lg:text-[3.55rem]">
            برای کافه‌رفتن در رشت <span className="block text-mint">چقدر کنار بگذاریم؟</span>
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-8 text-[#bbc7d5] sm:text-lg sm:leading-9">
            قیمت‌ها را از منوی کافه بردار. حساب میز به تو می‌گوید با بودجه‌ای که داری، هر نفر چقدر می‌تواند سفارش بدهد.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={COMPARE_PATH} className={BTN_PRIMARY + " min-h-12 px-5 text-sm"}>
              مقایسهٔ هزینهٔ کافه‌ها <ArrowLeftIcon className="size-4" aria-hidden />
            </Link>
            <Link href={GUIDE_PATH} className="inline-flex min-h-11 items-center text-sm font-bold underline decoration-mint/60 underline-offset-8 hover:text-mint">
              انتخاب کافه در گلسار
            </Link>
          </div>
        </div>
        <CafeBudget />
      </section>
      <section aria-label="راهنماهای نظراتو" className="pb-12">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-black sm:text-2xl">پیش از انتخاب کافه</h2>
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm text-mint">
            همهٔ راهنماها <ArrowLeftIcon className="size-4" aria-hidden />
          </Link>
        </div>
        <GuideLinks posts={blogPosts.slice(0, 3)} />
      </section>
      <section className="flex flex-col justify-between gap-6 rounded-[24px] border border-glass-border bg-glass p-6 sm:p-9 lg:flex-row lg:items-center">
        <div className="max-w-[65ch]">
          <h2 className="text-xl font-black">کافه‌ای در رشت داری؟</h2>
          <p className="mt-3 text-base leading-8 text-muted">
            فهرست محلی از گلسار شروع می‌شود. هنوز ثبت عمومی نظر و تأیید مالکیت فعال نیست. برای معرفی کافه‌ات می‌توانی نشانی و لینک منوی به‌روز را برای بررسی بفرستی.
          </p>
        </div>
        <Link href="/for-business" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-mint/40 px-6 text-sm font-bold text-mint hover:bg-mint/10">
          فرم معرفی کافه <ArrowLeftIcon className="size-4" aria-hidden />
        </Link>
      </section>
    </Container>
  );
}
