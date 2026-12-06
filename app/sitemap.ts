import type { MetadataRoute } from "next";
import { intlLocales, locales } from "@/lib/i18n/config";
import { builtPages, href, type PageId } from "@/lib/i18n/routes";
import { site } from "@/lib/site";

/** Built pages that are noindex (see their metadata). */
const excluded: readonly PageId[] = ["thankYou"];

export default function sitemap(): MetadataRoute.Sitemap {
  return builtPages
    .filter((page) => !excluded.includes(page))
    .flatMap((page) =>
      locales.map((lang) => ({
        url: `${site.url}${href(page, lang)}`,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [intlLocales[l], `${site.url}${href(page, l)}`]),
          ),
        },
      })),
    );
}
