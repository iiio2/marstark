import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, hasLocale } from "@/lib/i18n/config";
import { negotiateLocale } from "@/lib/i18n/negotiate";
import { href, pageIdFromSlug } from "@/lib/i18n/routes";

/**
 * Redirects locale-less URLs to a localized one: NEXT_LOCALE cookie, then
 * Accept-Language, then `nl`. `/how-it-works` → `/nl/hoe-het-werkt` etc.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const [first = "", ...rest] = pathname.split("/").filter(Boolean);
  if (hasLocale(first)) return NextResponse.next();

  const lang = negotiateLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const page = rest.length === 0 ? (first === "" ? "home" : pageIdFromSlug(first)) : undefined;
  const target = page ? href(page, lang) : `/${lang}${pathname}`;

  const response = NextResponse.redirect(new URL(target + search, request.url), 307);
  response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  // Everything except Next internals, API routes, files with an extension
  // and paths that already start with a locale.
  matcher: ["/", "/((?!_next|api|nl(?:/|$)|en(?:/|$)|.*\\..*).*)"],
};
