import { parseToman, validAmount } from "./cafe-budget";

export type CafeOption = {
  name: string;
  each: string;
  shared: string;
  minimum: string;
  extra: string;
  current: boolean;
};

export const emptyCafe = (): CafeOption => ({
  name: "", each: "", shared: "", minimum: "", extra: "", current: false,
});

export const toman = (n: number) => Math.abs(n).toLocaleString("fa-IR") + " تومان";
export const cafeLabel = (index: number) => ["کافهٔ اول", "کافهٔ دوم", "کافهٔ سوم"][index];

export function quoteCafe(option: CafeOption, people: number, budget: string) {
  const { each, shared, minimum, extra } = option;
  const price = parseToman(each);
  if (!Number.isInteger(people) || people < 1 || people > 10 || price === null ||
      !validAmount("total", budget) ||
      [shared, minimum, extra].some(value => !validAmount("shared", value))) return null;

  const order = people * price + (parseToman(shared) ?? 0);
  const topUp = Math.max(0, (parseToman(minimum) ?? 0) - order);
  const total = order + topUp + (parseToman(extra) ?? 0);
  const available = parseToman(budget);
  const remaining = available === null ? null : available - total;
  const note = remaining === null ? "بودجه وارد نشده" : remaining === 0 ? "برابر با بودجه" :
    toman(remaining) + (remaining > 0 ? " زیر بودجه" : " بالای بودجه");
  return { total, share: Math.ceil(total / people), topUp, remaining, note, current: option.current };
}

type Quote = ReturnType<typeof quoteCafe>;

export function compareQuotes(quotes: Quote[]) {
  if (quotes.length < 2 || quotes.length > 3 || quotes.some(q => q === null)) return null;
  const totals = quotes.flatMap(q => q ? [q.total] : []);
  const low = Math.min(...totals);
  const lowest = totals.flatMap((value, i) => value === low ? [i] : []);
  return {
    lowest, difference: Math.max(...totals) - low,
    confirmed: quotes.every(q => q?.current),
  };
}
