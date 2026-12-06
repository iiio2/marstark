import "server-only";
import type { Locale } from "@/lib/i18n/config";

const loadNl = () => import("@/messages/nl.json").then((m) => m.default);

/** Shape of the copy. `nl.json` is the reference; `en.json` must match it (see messages.test.ts). */
export type Dictionary = Awaited<ReturnType<typeof loadNl>>;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  nl: loadNl,
  en: () => import("@/messages/en.json").then((m) => m.default),
};

export async function getDictionary(lang: Locale): Promise<Dictionary> {
  return dictionaries[lang]();
}
