import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { publicMetadata } from "@/lib/site";
import { CafeIntake } from "./CafeIntake";

export const metadata = publicMetadata("/for-business", "معرفی کافه در رشت برای بررسی | نظراتو",
  "صاحب یا نمایندهٔ کافه‌ای در رشت هستی؟ نام شعبه، نشانی عمومی و لینک رسمی آن را بفرست و مشخص کن کدام اطلاعات می‌توانند بعد از بررسی منتشر شوند.");

export default function BusinessPage() {
  return (
    <InfoPage label="برای کسب‌وکارها" title="کافه‌ات را در رشت معرفی کن"
      intro="فهرست محلی نظراتو را از گلسار شروع کرده‌ایم. اگر صاحب کافه یا نمایندهٔ آن هستی، اطلاعات شعبه‌ات را برای بررسی بفرست.">
      <div id="cafe" className="grid scroll-mt-24 items-start gap-8 pb-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <CafeIntake />
        <aside className="space-y-6 leading-8 text-[#c5cfdd]">
          <section>
            <h2 className="mb-2 text-xl font-black text-strong">بعد از ارسال چه می‌شود؟</h2>
            <p>درخواست در صندوق خصوصی نظراتو ثبت می‌شود. برای انتشار، هویت شعبه، اختیار معرفی و درستی اطلاعات باید بررسی شوند. ارسال این فرم نشان تأیید مالکیت ایجاد نمی‌کند.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-black text-strong">کدام اطلاعات دیده می‌شوند؟</h2>
            <p>بعد از بررسی، فقط نام و نشانی عمومی می‌توانند در فهرست بیایند. لینک منو یا صفحهٔ رسمی را برای بررسی می‌گیریم و فقط با اجازهٔ جداگانه نمایش می‌دهیم. ایمیل تو خصوصی می‌ماند.</p>
            <p className="mt-2">تصویر مدرک، شمارهٔ شخصی، لینک ورود و اطلاعات مشتریان را نفرست.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-black text-strong">اصلاح یا پس گرفتن اجازه</h2>
            <p>نام شعبه و موردی را که می‌خواهی اصلاح یا حذف شود، با همان ایمیل در فرم تماس بنویس.</p>
            <Link href="/contact#cafe" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-mint underline underline-offset-8">درخواست اصلاح یا حذف اطلاعات</Link>
          </section>
        </aside>
      </div>
    </InfoPage>
  );
}
