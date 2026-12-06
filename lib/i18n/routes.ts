import { hasLocale, locales, type Locale } from "./config.ts";

/**
 * Page id → localized slug. The Dutch slug is also the folder name under
 * `app/[lang]/`; English slugs are mapped onto those folders by the
 * rewrites in `next.config.ts` (see `localizedRewrites`).
 */
export const routes = {
  home: { nl: "", en: "" },
  howItWorks: { nl: "hoe-het-werkt", en: "how-it-works" },
  whatWeBuy: { nl: "wat-wij-kopen", en: "what-we-buy" },
  about: { nl: "over-ons", en: "about" },
  faq: { nl: "veelgestelde-vragen", en: "faq" },
  sell: { nl: "verkopen", en: "sell" },
  thankYou: { nl: "bedankt", en: "thank-you" },
  privacy: { nl: "privacy", en: "privacy" },
  imprint: { nl: "colofon", en: "imprint" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageId = keyof typeof routes;

export const pageIds = Object.keys(routes) as PageId[];

/**
 * Pages that have a route under `app/[lang]/` (all of them). Only these may be
 * linked from the sitemap; `i18n.test.ts` checks this list against the folders on disk.
 */
export const builtPages: readonly PageId[] = pageIds;

/** Localized path for a page, e.g. `href("howItWorks", "en")` → `/en/how-it-works`. */
export function href(page: PageId, lang: Locale): string {
  const slug = routes[page][lang];
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

/** Finds the page a slug belongs to, in any locale. */
export function pageIdFromSlug(slug: string): PageId | undefined {
  return pageIds.find((page) => locales.some((lang) => routes[page][lang] === slug));
}

/**
 * Locale and page for a URL path. Accepts either language's slug, so it gives
 * the same answer for `/en/how-it-works` and its prerendered folder path
 * `/en/hoe-het-werkt`. `page` is undefined for unknown paths (404s).
 */
export function pageFromPathname(
  pathname: string | null | undefined,
): { lang: Locale; page: PageId | undefined } | null {
  const [first, slug = "", ...rest] = (pathname ?? "").split("/").filter(Boolean);
  if (!hasLocale(first)) return null;
  if (rest.length > 0) return { lang: first, page: undefined };
  return { lang: first, page: slug === "" ? "home" : pageIdFromSlug(slug) };
}

/**
 * Target of the language switch: the same page in `lang`. An unknown path
 * under a locale (a 404) keeps its remainder, so `/en/does-not-exist` →
 * `/nl/does-not-exist` shows the same 404 in the other language. Paths
 * without a locale fall back to the home page.
 */
export function localeSwitchHref(pathname: string | null | undefined, lang: Locale): string {
  const match = pageFromPathname(pathname);
  if (!match) return href("home", lang);
  if (match.page) return href(match.page, lang);
  const rest = (pathname ?? "").split("/").filter(Boolean).slice(1);
  return `/${lang}/${rest.join("/")}`;
}

type Rewrite = { source: string; destination: string };
type Redirect = Rewrite & { permanent: boolean };

/** Serves each localized slug from its folder (the Dutch slug). */
export function localizedRewrites(): Rewrite[] {
  const rules: Rewrite[] = [];
  for (const page of pageIds) {
    const folder = routes[page].nl;
    for (const lang of locales) {
      const slug = routes[page][lang];
      if (slug !== folder) {
        rules.push({ source: `/${lang}/${slug}`, destination: `/${lang}/${folder}` });
      }
    }
  }
  return rules;
}

/**
 * Sends a slug used under the wrong locale (e.g. `/en/hoe-het-werkt` or
 * `/nl/how-it-works`) to the right one, so every page has one URL per locale.
 */
export function localizedRedirects(): Redirect[] {
  const rules: Redirect[] = [];
  for (const page of pageIds) {
    for (const lang of locales) {
      const correct = routes[page][lang];
      for (const other of locales) {
        const wrong = routes[page][other];
        if (other !== lang && wrong !== correct) {
          rules.push({ source: `/${lang}/${wrong}`, destination: href(page, lang), permanent: true });
        }
      }
    }
  }
  return rules;
}
