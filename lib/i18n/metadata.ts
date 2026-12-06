import type { Metadata } from "next";
import { defaultLocale, intlLocales, locales, type Locale } from "./config.ts";
import { href, type PageId } from "./routes.ts";
import { site } from "../site.ts";

/** Canonical URL + hreflang alternates (nl, en, x-default) for a page. */
export function pageAlternates(page: PageId, lang: Locale): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[intlLocales[l]] = `${site.url}${href(page, l)}`;
  languages["x-default"] = `${site.url}${href(page, defaultLocale)}`;
  return { canonical: `${site.url}${href(page, lang)}`, languages };
}

/** Standard page metadata: localized title/description, canonical, hreflang, Open Graph. */
export function pageMetadata(input: {
  page: PageId;
  lang: Locale;
  title: string;
  description: string;
  noIndex?: boolean;
}): Metadata {
  const { page, lang, title, description, noIndex } = input;
  return {
    title,
    description,
    alternates: pageAlternates(page, lang),
    openGraph: {
      title,
      description,
      url: `${site.url}${href(page, lang)}`,
      siteName: site.name,
      locale: intlLocales[lang].replace("-", "_"),
      type: "website",
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
