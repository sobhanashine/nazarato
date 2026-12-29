import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { BTN_PRIMARY } from "@/components/ui/styles";
import { publicMetadata } from "@/lib/site";

export const metadata = publicMetadata("/for-business", "معرفی کافه در رشت برای بررسی | نظراتو",
  "اگر صاحب یا نمایندهٔ کافه‌ای در رشت هستی، نام شعبه، نشانی عمومی و لینک منوی تاریخ‌دار را برای بررسی به نظراتو معرفی کن.");

const steps = [
  ["نام و نشانی شعبه", "نامی که روی تابلو نوشته شده، محله و نزدیک‌ترین تقاطع را بفرست. اگر چند شعبه داری، مشخص کن اطلاعات مربوط به کدام شعبه است."],
  ["منبع و تاریخ منو", "لینک منوی رسمی یا صفحهٔ عمومی کافه و تاریخ آخرین تغییر را بنویس. واحد قیمت، هزینه‌های جداگانه و شرایط رزرو را مشخص کن."],
  ["اجازهٔ استفاده", "سمت خودت را بنویس و مشخص کن کدام اطلاعات عمومی را می‌توانیم پس از بررسی نمایش بدهیم. فقط اطلاعاتی را بفرست که اختیار انتشارشان را داری."],
];

export default function BusinessPage() {
  return (
    <InfoPage label="برای کسب‌وکارها" title="کافه‌ات را در رشت معرفی کن"
      intro="فهرست محلی نظراتو را از گلسار شروع کرده‌ایم. اگر صاحب کافه یا نمایندهٔ آن هستی، می‌توانی اطلاعات عمومی شعبه‌ات را برای بررسی بفرستی.">
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map(([title, text], index) => (
          <li key={title} className="rounded-3xl border border-glass-border bg-glass p-6">
            <span className="text-sm font-extrabold text-mint">{(index + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}</span>
            <h2 className="mb-3 mt-4 text-xl font-black">{title}</h2>
            <p className="leading-8 text-[#bdc8d6]">{text}</p>
          </li>
        ))}
      </ol>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-black">بعد از ارسال چه می‌شود؟</h2>
        <p className="my-5 leading-9 text-[#bdc8d6]">
          پیام برای بررسی ثبت می‌شود. ارسال فرم به معنی انتشار یا تأیید مالکیت نیست و زمانی برای انتشار تعیین نشده. برای اصلاح یا حذف اطلاعات هم می‌توانی از همین فرم استفاده کنی. لطفاً تصویر مدرک هویتی، شمارهٔ شخصی یا اطلاعات مشتریان را نفرست.
        </p>
        <Link href="/contact#cafe" className={BTN_PRIMARY + " min-h-12 px-6 text-sm"}>فرم معرفی کافه</Link>
      </section>
    </InfoPage>
  );
}
