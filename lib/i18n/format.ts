import { intlLocales, type Locale } from "./config.ts";

/** Replaces `{name}` placeholders in a dictionary string. */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function formatNumber(value: number, lang: Locale): string {
  return new Intl.NumberFormat(intlLocales[lang]).format(value);
}

/** Whole-euro amounts, e.g. `€ 450.000` (nl) or `€450,000` (en). */
export function formatCurrency(value: number, lang: Locale): string {
  return new Intl.NumberFormat(intlLocales[lang], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(intlLocales[lang], { dateStyle: "long" }).format(date);
}
