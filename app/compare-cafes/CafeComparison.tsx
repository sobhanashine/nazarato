"use client";

import { useId, useState } from "react";
import { validAmount } from "@/lib/cafe-budget";
import { cafeLabel, compareQuotes, emptyCafe, quoteCafe, toman, type CafeOption } from "@/lib/cafe-comparison";
import { COMPARE_PATH, SITE_URL } from "@/lib/site";
import { BTN_PRIMARY } from "@/components/ui/styles";

const field = "mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-glass-border-hi bg-[#111e25] px-3 text-base text-strong outline-mint placeholder:text-[#94a8b7] aria-invalid:border-[#ff9d9d]";
const subtle = "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-mint/35 px-5 text-sm font-bold text-mint hover:bg-mint/10";
const fa = (n: number) => n.toLocaleString("fa-IR");

function Amount({ label, value, change, zero = false, hint }: {
  label: string; value: string; change: (amount: string) => void; zero?: boolean; hint: string;
}) {
  const id = useId();
  const invalid = !validAmount(zero ? "shared" : "each", value);
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="text-sm leading-6 text-[#d3dee9]">{label}</label>
      <input id={id} value={value} inputMode="numeric" placeholder={hint} maxLength={20} autoComplete="off"
        className={field} onChange={event => change(event.target.value)} aria-invalid={invalid}
        aria-describedby={invalid ? id + "-error" : undefined} />
      {invalid && <p id={id + "-error"} className="mt-1 text-xs leading-6 text-[#ffbebe]" role="alert">
        مبلغ صحیح از {zero ? "۰" : "۱"} تا ۹۹۹٬۹۹۹٬۹۹۹ تومان بنویس.
      </p>}
    </div>
  );
}

function CopySummary({ summary }: { summary: string }) {
  const [copy, setCopy] = useState<{ text: string; done: boolean } | null>(null);
  async function save() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopy({ text: summary, done: true });
    } catch { setCopy({ text: summary, done: false }); }
  }
  return <div className="mt-5">
    <button className={BTN_PRIMARY + " min-h-12 cursor-pointer px-6 text-sm"} onClick={save} type="button">کپی خلاصه برای دوستان</button>
    <p className="mt-2 text-sm leading-7 text-muted">خلاصه شامل نام گزینه‌ها و جمع هزینه‌هاست. بودجهٔ شخصی‌ات را در آن نمی‌گذاریم.</p>
    <div role="status" className="text-sm leading-7 text-mint">
      {copy?.text === summary && (copy.done ? "خلاصه کپی شد." : <>
        متن را انتخاب و کپی کن.
        <textarea readOnly value={summary} aria-label="خلاصهٔ قابل کپی" rows={6} className={field + " py-2"} onFocus={e => e.target.select()} />
      </>)}
    </div>
  </div>;
}

export function CafeComparison() {
  const [people, setPeople] = useState(2);
  const [budget, setBudget] = useState("");
  const [options, setOptions] = useState<CafeOption[]>([emptyCafe(), emptyCafe()]);
  const names = options.map((o, i) => o.name.trim() || cafeLabel(i));
  const quotes = options.map(o => quoteCafe(o, people, budget));
  const comparison = compareQuotes(quotes);
  const summary = [
    "برآورد شخصی هزینهٔ کافه برای " + fa(people) + " نفر",
    ...quotes.map((q, i) => q && names[i] + " — " + toman(q.total) + (q.current ? "" : " (قیمت نیازمند بررسی)")),
    "قیمت و شرایط میز را پیش از رفتن از کافه بپرسیم.",
    SITE_URL + COMPARE_PATH,
  ].join("\n");

  return <section aria-label="مقایسهٔ منوها">
    <div className="mb-6 grid items-end gap-4 rounded-3xl border border-glass-border bg-glass p-5 sm:grid-cols-[1fr_2fr_auto] sm:p-6">
      <label className="text-sm text-[#d3dee9]">تعداد نفرات
        <select value={people} onChange={e => setPeople(Number(e.target.value))} className={field}>
          {Array.from({ length: 10 }, (_, i) => <option value={i + 1} key={i}>{fa(i + 1)} نفر</option>)}
        </select>
      </label>
      <Amount label="بودجهٔ کل میز (تومان)" value={budget} change={setBudget} hint="اختیاری" />
      <button type="button" className="min-h-12 cursor-pointer px-2 text-sm text-mint underline underline-offset-8"
        onClick={() => { setOptions([emptyCafe(), emptyCafe()]); setPeople(2); setBudget(""); }}>پاک کردن همه</button>
    </div>
    <div className={"grid items-stretch gap-5 " + (options.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
      {options.map((option, i) => {
        const change = (patch: Partial<CafeOption>) => setOptions(all => all.map((o, j) => i === j ? { ...o, ...patch } : o));
        const quote = quotes[i];
        return <fieldset key={i} className="relative min-w-0 rounded-[26px] border border-mint/25 bg-[#0b191d] px-5 pb-6 sm:px-7">
          <legend className="sr-only">{cafeLabel(i)}</legend>
          <div className="flex items-center justify-between border-b border-dashed border-mint/25 py-4">
            <h2 className="text-lg font-black text-mint">{cafeLabel(i)}</h2>
            <span className="font-bold tabular-nums text-[#b8c8d3]" aria-hidden>۰{fa(i + 1)}</span>
          </div>
          <div className="my-4 grid gap-4">
            <label className="text-sm text-[#d3dee9]">نام یا نشانهٔ شعبه
              <input autoComplete="off" className={field} maxLength={40} placeholder="اختیاری" value={option.name}
                onChange={e => change({ name: e.target.value })} />
            </label>
            <Amount label="سفارش هر نفر" hint="میانگین قیمت از منو" value={option.each} change={each => change({ each })} />
            <Amount label="سفارش مشترک میز" hint="مثلاً یک کیک برای همه" value={option.shared} zero change={shared => change({ shared })} />
            <details className="group">
              <summary className="cursor-pointer py-3 text-sm font-bold text-mint">حداقل سفارش و هزینهٔ جداگانه{(option.extra || option.minimum) && " • وارد شده"}</summary>
              <div className="grid gap-3 pb-2">
                <Amount label="حداقل سفارش کل میز" hint="فقط اگر شرط کافه است" value={option.minimum} zero change={minimum => change({ minimum })} />
                <Amount label="هزینهٔ جدا از سفارش" hint="مثلاً ورودی کل میز" value={option.extra} zero change={extra => change({ extra })} />
              </div>
            </details>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm leading-7 text-[#c5cfdd]">
              <input type="checkbox" checked={option.current} onChange={e => change({ current: e.target.checked })} className="size-5 shrink-0 accent-mint" />
              قیمت و شرایط میز را امروز بررسی کرده‌ام.
            </label>
          </div>
          <div aria-live="polite" className="border-t border-dashed border-mint/30 pt-4 text-sm leading-8 text-[#d3dee9]">
            {quote ? <>
              <div className="flex flex-wrap justify-between gap-x-3">جمع میز <strong className="text-lg text-mint">{toman(quote.total)}</strong></div>
              <p>سهم تقریبی هر نفر {toman(quote.share)}</p>
              {quote.topUp > 0 && <p>برای رسیدن به حداقل سفارش، {toman(quote.topUp)} در جمع لحاظ شد.</p>}
              {quote.remaining !== null && <p className={quote.remaining < 0 ? "text-[#ffbbad]" : "text-mint"}>{quote.note}</p>}
              {!quote.current && <p className="text-[#ffda98]">قیمت و شرایط نیازمند بررسی است.</p>}
            </> : !option.each.trim() ? "برای شروع، هزینهٔ سفارش هر نفر را بنویس." : "مبلغ‌های مشخص‌شده را اصلاح کن."}
          </div>
        </fieldset>;
      })}
    </div>
    <div className="mt-5">
      <button type="button" className={subtle}
        onClick={() => setOptions(options.length === 2 ? [...options, emptyCafe()] : options.slice(0, 2))}>
        {options.length === 2 ? "＋ افزودن کافهٔ سوم" : "حذف کافهٔ سوم"}
      </button>
    </div>
    <div className="mt-6 rounded-3xl border border-mint/25 bg-mint/5 p-6 sm:p-8">
      <div aria-live="polite" className="space-y-2 leading-8 text-[#d3dee9]">
        <h2 className="text-xl font-black text-strong">نتیجهٔ مقایسه</h2>
        {!comparison ? <p>هزینهٔ هر نفر را برای همهٔ گزینه‌ها وارد کن تا اختلاف قیمت را ببینی.</p> : <>
          <p className="break-words font-bold text-mint">{comparison.difference === 0 ? "جمع همهٔ میزها برابر است." :
            "اختلاف کمترین و بیشترین هزینه " + toman(comparison.difference) + " است."}</p>
          {comparison.difference > 0 && <p className="break-words">کمترین جمع با ارقام واردشده برای {comparison.lowest.map(i => cafeLabel(i) + (options[i].name.trim() ? " (" + names[i] + ")" : "")).join(" و ")} است.</p>}
          {!comparison.confirmed && <p className="text-[#ffda98]">این مقایسه موقت است. قیمت‌های بررسی‌نشده را قبل از انتخاب از کافه بپرس.</p>}
          <p>فقط مبلغ‌هایی که وارد کردی در محاسبه آمده‌اند. هزینهٔ رفت‌وآمد را جداگانه در نظر بگیر.</p>
        </>}
      </div>
      {comparison && <CopySummary summary={summary} />}
    </div>
  </section>;
}
