import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { BTN_PRIMARY } from "@/components/ui/styles";
import { publicMetadata } from "@/lib/site";

export const metadata = publicMetadata("/about", "درباره نظراتو | روش بررسی اطلاعات کافه‌های رشت",
  "نظراتو کارش را از رشت شروع کرده. ببین حساب میز چگونه کار می‌کند، اطلاعات کافه‌ها چطور بررسی می‌شود و کجا می‌توانی درخواست اصلاح بدهی.");

export default function AboutPage() {
  return (
    <InfoPage label="درباره ما" title="نظراتو از یک قرار در رشت شروع می‌شود"
      intro="برای انتخاب کافه، سؤال هر جمع فرق می‌کند. یکی می‌خواهد با بودجه‌ای مشخص دو نفر را مهمان کند و دیگری دنبال میزی است که بشود پشتش راحت حرف زد. نظراتو کمک می‌کند این سؤال‌ها را پیش از حرکت جواب بدهی.">
      <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section id="verification" className="scroll-mt-24 space-y-4 text-base leading-9 text-[#bdc8d6]">
          <h2 className="text-2xl font-black text-strong">اطلاعات از کجا می‌آید؟</h2>
          <p>در حساب میز، خودت مبلغ‌ها را از منو وارد می‌کنی. محاسبه داخل مرورگرت انجام می‌شود. در راهنماها مثال‌های آموزشی را مشخص می‌کنیم تا با قیمت روز یا نظر مشتری اشتباه نشوند.</p>
          <p>برای فهرست محلی، بررسی را از گلسار رشت شروع کرده‌ایم. پیش از نمایش مشخصات یک کافه باید منبع اطلاعات و اجازهٔ استفاده از آن روشن باشد. معرفی یک کافه برای بررسی به‌تنهایی مالکیت آن را ثابت نمی‌کند.</p>
          <h2 className="pt-4 text-xl font-black text-strong">وضعیت تجربه‌های مشتریان</h2>
          <p>ثبت عمومی تجربه و تأیید مالکیت هنوز فعال نیست. راهنماهای فعلی نوشتهٔ نظراتو هستند. در آن‌ها برای کافه‌ای نظر یا رتبهٔ مشتریان درج نکرده‌ایم.</p>
          <Link href="/blog" className="inline-flex min-h-11 items-center font-bold text-mint underline underline-offset-8">دیدن راهنماهای نظراتو</Link>
        </section>
        <aside className="rounded-3xl border border-mint/20 bg-mint/5 p-7">
          <h2 className="text-xl font-black">اطلاعاتی نیاز به اصلاح دارد؟</h2>
          <p className="my-4 text-base leading-8 text-[#bdc8d6]">نشانی صفحه، بخشی که نیاز به بازبینی دارد و اگر می‌دانی منبع تازه‌تر را برایمان بفرست. می‌توانی درخواست حذف اطلاعاتت را هم از همین مسیر پیگیری کنی.</p>
          <Link className={BTN_PRIMARY + " min-h-12 px-6 text-sm"} href="/contact">درخواست بازبینی</Link>
        </aside>
      </div>
    </InfoPage>
  );
}
