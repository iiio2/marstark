/** Single source of truth for supported locales. */
export const locales = ["nl", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "nl";

/** Cookie that remembers the visitor's explicit language choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** BCP 47 tags used for `Intl` formatting and `<html lang>`/hreflang. */
export const intlLocales = {
  nl: "nl-NL",
  en: "en-GB",
} as const satisfies Record<Locale, string>;

export function hasLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
