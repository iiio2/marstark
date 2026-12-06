"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n/config";
import { href, pageFromPathname } from "@/lib/i18n/routes";

type Props = {
  lang: Locale;
  label: string;
  languages: Record<Locale, { short: string; name: string }>;
};

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Links to the same page in each language. Plain <a> (full page load) so
 * <html lang> and all server-rendered copy switch together; clicking also
 * remembers the choice in the NEXT_LOCALE cookie that proxy.ts reads.
 */
export default function LangSwitch({ lang, label, languages }: Props) {
  // Unknown paths (404s) fall back to the other language's home page.
  const page = pageFromPathname(usePathname())?.page ?? "home";

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={href(page, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
              }}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2 font-semibold text-petrol underline-offset-4 hover:underline aria-[current=true]:bg-petrol aria-[current=true]:text-white"
            >
              {languages[l].short}
              <span className="sr-only"> {languages[l].name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
