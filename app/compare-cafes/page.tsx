import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { BUDGET_PATH, COMPARE_PATH, GUIDE_PATH, publicMetadata } from "@/lib/site";
import { CafeComparison } from "./CafeComparison";

export const metadata = publicMetadata(COMPARE_PATH,
  "مقایسه هزینه کافه‌ها و سهم هر نفر به تومان | نظراتو",
  "دو یا سه کافه را با قیمت‌های منو، هزینهٔ مشترک، حداقل سفارش و ورودی مقایسه کن. جمع میز، اختلاف قیمت و سهم هر نفر را بدون ثبت‌نام ببین.");

export default function CompareCafesPage() {
  return (
    <InfoPage label="مقایسهٔ کافه‌ها" title="کدام کافه به بودجه‌ات می‌خورد؟"
      intro="برای دو یا سه کافه، قیمت یک سفارش مشابه را به تومان بنویس. نام و قیمت‌هایی که می‌نویسی فقط در همین صفحه می‌مانند و با بارگذاری دوباره پاک می‌شوند.">
      <CafeComparison />
      <section className="mt-12 max-w-3xl space-y-4 pb-8 leading-9 text-[#c5cfdd]">
        <h2 className="text-xl font-black text-strong">چه هزینه‌هایی را وارد کنم؟</h2>
        <p>اگر سفارش‌ها متفاوت‌اند، قیمت خوراکی‌های شخصی همه را جمع کن و بر تعداد نفرات تقسیم کن. هزینهٔ مشترک مثل یک دسر برای میز را فقط یک بار در ردیف جداگانه بنویس.</p>
        <p>اگر کافه حداقل سفارش را برای هر نفر گفته، اول آن را در تعداد نفرات ضرب کن. وقتی جمع سفارش‌ها کمتر از حداقل میز باشد، مبنای مقایسه همان حداقل است. ورودی و هزینه‌هایی که از سفارش کم نمی‌شوند به مبلغ میز اضافه می‌شوند.</p>
        <p>سهم برابر هر نفر تا یک تومان به بالا گرد می‌شود. برای تقسیم دقیق، جمع میز را ملاک بگیر. اگر هزینه‌ای هنوز معلوم نیست، قبل از رفتن از شعبه بپرس.</p>
        <div className="flex flex-wrap gap-x-6 text-sm font-bold text-mint underline underline-offset-8">
          <Link className="inline-flex min-h-11 items-center" href={BUDGET_PATH}>نمونهٔ حساب دونفره</Link>
          <Link className="inline-flex min-h-11 items-center" href={GUIDE_PATH}>انتخاب کافه در گلسار رشت</Link>
          <Link className="inline-flex min-h-11 items-center" href="/for-business">معرفی کافهٔ خودت</Link>
        </div>
      </section>
    </InfoPage>
  );
}
