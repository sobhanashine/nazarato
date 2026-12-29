export type BudgetInput = { people: number; total: string; shared: string; each: string };

export function parseToman(raw: string): number | null {
  const digits = raw.trim()
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660));
  if (!/^(?:\d+|\d{1,3}(?:[٬, ]\d{3})+)$/.test(digits)) return null;
  const amount = Number(digits.replace(/[٬, ]/g, ""));
  return amount > 0 && amount <= 999_999_999 ? amount : null;
}

export function validAmount(key: Exclude<keyof BudgetInput, "people">, value: string) {
  return !value.trim() || (key === "shared" && /^[0۰٠]$/.test(value.trim())) || parseToman(value) !== null;
}

export function calculateBudget({ people, total, shared, each }: BudgetInput) {
  if (!Number.isInteger(people) || people < 1 || people > 10 ||
      !validAmount("total", total) || !validAmount("each", each) || !validAmount("shared", shared)) return null;
  const budget = parseToman(total);
  const common = parseToman(shared) ?? 0;
  const order = parseToman(each);
  const cost = order === null ? null : order * people + common;
  return {
    allowance: budget === null ? null : Math.floor((budget - common) / people),
    cost,
    remaining: budget === null || cost === null ? null : budget - cost,
  };
}
