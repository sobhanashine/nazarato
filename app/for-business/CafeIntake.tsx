"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { BTN_PRIMARY } from "@/components/ui/styles";
import { submitCafeRequest } from "./actions";
import { consentText, linkText, parseCafeRequest, type CafeField } from "./intake";

type Problem = { field?: CafeField; error: string };
const input = "mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-glass-border-hi bg-[#101923] px-3 text-base text-strong outline-mint placeholder:text-[#94a8b7] aria-invalid:border-[#ff9d9d]";
const checkbox = "flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-7 text-[#d3dee9]";

export function CafeIntake() {
  const id = useId();
  const lock = useRef(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [stage, setStage] = useState<"edit" | "saving" | "saved">("edit");
  const field = (name: CafeField) => ({
    name, id: id + name, "aria-invalid": problem?.field === name,
    "aria-describedby": problem?.field === name ? id + "error" : undefined,
  });
  const error = (name: CafeField) => problem?.field === name &&
    <span role="alert" id={id + "error"} className="mt-1 block text-sm leading-7 text-[#ffbebe]">{problem.error}</span>;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      branch: data.get("branch"), address: data.get("address"), source: data.get("source"),
      role: data.get("role"), email: data.get("email"), consent: data.has("consent"), allowLink: data.has("allowLink"),
    };
    function report(problem: Problem) {
      setProblem(problem);
      setStage("edit");
      if (problem.field) requestAnimationFrame(() => document.getElementById(id + problem.field)?.focus());
    }
    const parsed = parseCafeRequest(values);
    if (!parsed.ok) return report(parsed);
    lock.current = true;
    setStage("saving");
    setProblem(null);
    try {
      const result = await submitCafeRequest(values);
      if (result.ok) setStage("saved");
      else report(result);
    } catch {
      report({ error: "پاسخ ثبت درخواست نرسید. اطلاعات فرم را نگه داشتیم. اگر مطمئن نیستی، از راه تماس پیگیری کن." });
    } finally { lock.current = false; }
  }

  if (stage === "saved") return <div role="status" className="space-y-4 rounded-3xl border border-mint/30 bg-mint/5 p-7 leading-8">
    <h2 className="text-xl font-black text-mint">معرفی شعبه برای بررسی ثبت شد</h2>
    <p>هنوز اطلاعاتی منتشر نشده است. برای پیگیری، نام شعبه را با همان ایمیل در فرم تماس بنویس.</p>
    <button type="button" className="min-h-11 cursor-pointer text-sm font-bold text-mint" onClick={() => setStage("edit")}>معرفی شعبهٔ دیگر</button>
  </div>;

  return (
    <form method="post" noValidate onSubmit={submit} aria-labelledby={id + "heading"} aria-busy={stage === "saving"}
      onInput={() => setProblem(null)}
      className="min-w-0 rounded-[26px] border border-mint/25 bg-[#0b191d] p-5 sm:p-8">
      <h2 id={id + "heading"} className="text-xl font-black text-mint">اطلاعات یک شعبه در رشت</h2>
      <p className="mb-6 mt-2 text-sm leading-7 text-[#c5cfdd]">برای هر شعبه یک فرم بفرست. فقط اجازهٔ نمایش لینک اختیاری است.</p>
      <fieldset disabled={stage === "saving"} className="grid min-w-0 gap-5 text-sm text-[#d3dee9] disabled:opacity-70">
        <label>نام کافه و شعبه
          <input {...field("branch")} required maxLength={80} className={input} placeholder="نام روی تابلو و محله" />
          {error("branch")}
        </label>
        <label>نشانی عمومی شعبه
          <input {...field("address")} required maxLength={240} className={input} placeholder="محله، خیابان و نزدیک‌ترین تقاطع" />
          {error("address")}
        </label>
        <label>لینک رسمی کافه یا منو
          <input {...field("source")} required type="url" maxLength={420} dir="ltr" className={input} placeholder="https://" />
          {error("source")}
        </label>
        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
          <label>سمت تو در کافه
            <select {...field("role")} required defaultValue="" className={input}>
              <option value="">انتخاب کن</option>
              <option value="owner">صاحب کافه</option>
              <option value="representative">نمایندهٔ مجاز</option>
            </select>
            {error("role")}
          </label>
          <label>ایمیل خصوصی برای پیگیری
            <input {...field("email")} required type="email" autoComplete="email" maxLength={254} dir="ltr" className={input} />
            {error("email")}
          </label>
        </div>
        <div className="grid gap-3 border-t border-dashed border-mint/30 pt-5">
          <label className={checkbox}>
            <input {...field("consent")} required type="checkbox" className="mt-1 size-5 shrink-0 accent-mint" />
            <span>{consentText}{error("consent")}</span>
          </label>
          <label className={checkbox}>
            <input {...field("allowLink")} type="checkbox" className="mt-1 size-5 shrink-0 accent-mint" />
            <span>{linkText} (اختیاری){error("allowLink")}</span>
          </label>
        </div>
        {problem && !problem.field && <p role="alert" className="leading-7 text-[#ffbebe]">{problem.error}</p>}
        <button type="submit" className={BTN_PRIMARY + " min-h-12 cursor-pointer px-5 text-sm disabled:cursor-wait sm:justify-self-start"}>
          {stage === "saving" ? "در حال ثبت…" : "ثبت شعبه برای بررسی"}
        </button>
      </fieldset>
    </form>
  );
}
