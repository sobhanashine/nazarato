"use client";

import { useId, useState } from "react";
import { calculateBudget, validAmount, type BudgetInput } from "@/lib/cafe-budget";

const initial: BudgetInput = { people: 2, total: "", shared: "", each: "" };
const fields = [
  ["total", "بودجهٔ کل", "سقف هزینهٔ همه"],
  ["each", "سفارش هر نفر", "میانگین قیمت از منو"],
  ["shared", "هزینهٔ مشترک", "مثلاً یک کیک برای همه"],
] as const;
const amount = (n: number) => Math.abs(n).toLocaleString("fa-IR") + " تومان";

export function CafeBudget() {
  const [values, setValues] = useState(initial);
  const result = calculateBudget(values);
  const id = useId();
  return (
    <section aria-label="محاسبه هزینه کافه" className="relative w-full rounded-[26px] border border-mint/25 bg-[#0b191d] text-start shadow-[0_24px_70px_-35px_#092b27]">
      <div className="flex items-center justify-between gap-2 px-5 pt-4 sm:px-7">
        <h2 className="font-black text-lg text-mint">حساب میز</h2>
        <button type="button" onClick={() => setValues(initial)}
          className="min-h-11 cursor-pointer px-1 text-[13px] text-muted underline underline-offset-4 hover:text-white">
          پاک کردن
        </button>
      </div>
      <div className="grid gap-3 p-5 pt-3 min-[380px]:grid-cols-2 sm:px-7">
        <label className="grid gap-1.5 text-sm font-medium">
          تعداد نفرات
          <select value={values.people}
            onChange={event => setValues({ ...values, people: Number(event.target.value) })}
            className="min-h-12 w-full rounded-xl border border-glass-border-hi bg-[#13252a] px-3 text-base outline-mint">
            {Array.from({ length: 10 }, (_, i) =>
              <option key={i} value={i + 1}>{(i + 1).toLocaleString("fa-IR")} نفر</option>)}
          </select>
        </label>
        {fields.map(([key, title, placeholder]) => {
          const invalid = !validAmount(key, values[key]);
          return (
            <div key={key} className="min-w-0">
              <label className="grid gap-1.5 text-sm font-medium" htmlFor={id + key}>
                {title} (تومان)
                <input id={id + key} value={values[key]} inputMode="numeric" autoComplete="off"
                  placeholder={placeholder} maxLength={20} aria-invalid={invalid}
                  aria-describedby={invalid ? id + key + "-error" : undefined}
                  onChange={event => setValues({ ...values, [key]: event.target.value })}
                  className="min-h-12 w-full min-w-0 rounded-xl border border-glass-border-hi bg-[#13252a] px-3 text-base tabular-nums outline-mint placeholder:text-sm placeholder:text-[#a4b4bf] aria-invalid:border-pomegr" />
              </label>
              {invalid && <p id={id + key + "-error"} role="alert" className="mt-1 text-xs leading-6 text-pomegr">
                مبلغ را به تومان، با عدد صحیح {key === "shared" ? "از صفر" : "از یک"} تا ۹۹۹٬۹۹۹٬۹۹۹ بنویس.
              </p>}
            </div>
          );
        })}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mx-5 border-t border-dashed border-mint/35 py-4 text-sm leading-7 sm:mx-7">
        {!result ? <p>مبلغ مشخص‌شده را اصلاح کن.</p> :
          result.allowance === null && result.cost === null ? <p>بودجه یا قیمت سفارش هر نفر را وارد کن تا حساب میز را ببینی.</p> :
            <>
              {result.allowance !== null && <p className="flex flex-wrap justify-between gap-x-2">
                {result.allowance < 0 ? "هزینهٔ مشترک از بودجه بیشتر است" : "سقف سفارش هر نفر"}
                {result.allowance >= 0 && <strong>{amount(result.allowance)}</strong>}
              </p>}
              {result.cost !== null && <p className="flex flex-wrap justify-between gap-x-2">
                جمع میز <strong className="text-mint">{amount(result.cost)}</strong>
              </p>}
              {result.remaining !== null && <p className={result.remaining < 0 ? "text-pomegr" : "text-mint"}>
                {result.remaining === 0 ? "دقیقاً برابر با بودجه" : amount(result.remaining) + (result.remaining > 0 ? " باقی می‌ماند" : " بیشتر از بودجه")}
              </p>}
            </>}
        <p className="mt-1 text-xs leading-6 text-[#a3b3bd]">هزینهٔ مشترک فقط یک بار حساب می‌شود. مبلغ‌ها روی همین صفحه می‌مانند.</p>
      </div>
    </section>
  );
}
