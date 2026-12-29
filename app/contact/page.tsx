import Link from "next/link";
import { InfoPage } from "@/components/layout/InfoPage";
import { ContactForm } from "@/components/contact/ContactForm";
import { publicMetadata } from "@/lib/site";

export const metadata = publicMetadata("/contact", "تماس با نظراتو | معرفی کافه و اصلاح اطلاعات",
  "برای معرفی کافه در رشت، پیشنهاد اصلاح یک راهنما، درخواست حذف اطلاعات یا گزارش مشکل از فرم تماس نظراتو استفاده کن.");

export default function ContactPage() {
  return (
    <InfoPage label="تماس با ما" title="تماس با نظراتو"
      intro="از این فرم برای پیشنهاد، معرفی کافه یا درخواست اصلاح و حذف اطلاعات استفاده کن. پیام برای بررسی ثبت می‌شود و به‌عنوان نظر عمومی نمایش داده نمی‌شود.">
      <div className="grid items-start gap-7 lg:grid-cols-[1.4fr_1fr]">
        <section id="cafe" className="scroll-mt-24 rounded-[1.75rem] border border-glass-border bg-glass p-6 sm:p-9">
          <h2 className="mb-2 text-xl font-black">فرم تماس</h2>
          <p className="mb-6 text-sm leading-7 text-muted">نام، ایمیل و پیام لازم‌اند. برای معرفی شعبه و تعیین اجازهٔ نمایش از <Link href="/for-business#cafe" className="inline-flex min-h-11 items-center text-mint underline underline-offset-4">فرم معرفی کافه</Link> استفاده کن.</p>
          <ContactForm />
        </section>
        <aside className="space-y-3 rounded-3xl border border-mint/20 bg-mint/5 p-6 text-base leading-8 text-[#bdc8d6]">
          <h2 className="text-lg font-black text-mint">اصلاح یا حذف اطلاعات</h2>
          <p>نشانی صفحه و بخش مورد نظر را بنویس. اگر اطلاعات تغییر کرده، تاریخ تغییر و منبع عمومی تازه را هم بفرست.</p>
          <h2 className="pt-4 text-lg font-black text-mint">حفظ حریم خصوصی</h2>
          <p>اطلاعات تماس را فقط برای پیگیری پیام وارد کن. از ارسال مدرک هویتی، اطلاعات بانکی یا شمارهٔ تماس دیگران خودداری کن.</p>
        </aside>
      </div>
    </InfoPage>
  );
}
