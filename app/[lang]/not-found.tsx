import { locales } from "@/lib/i18n/config";
import NotFoundContent from "@/components/NotFoundContent";
import { getDictionary } from "./dictionaries";

/**
 * not-found.tsx receives no params, so the client child picks the language
 * from the URL. Only the small `notFound` slice of each dictionary is sent.
 */
export default async function NotFound() {
  const entries = await Promise.all(
    locales.map(async (lang) => [lang, (await getDictionary(lang)).notFound] as const),
  );
  return <NotFoundContent copy={Object.fromEntries(entries) as Parameters<typeof NotFoundContent>[0]["copy"]} />;
}
