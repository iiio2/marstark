import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { negotiateLocale, parseAcceptLanguage } from "./negotiate.ts";
import { existsSync } from "node:fs";
import { builtPages, href, localizedRedirects, localeSwitchHref, localizedRewrites, pageFromPathname, pageIdFromSlug, pageIds, routes } from "./routes.ts";
import { formatCurrency, formatMessage } from "./format.ts";

describe("negotiateLocale", () => {
  it("prefers a valid cookie", () => {
    assert.equal(negotiateLocale({ cookie: "en", acceptLanguage: "nl" }), "en");
  });
  it("ignores an invalid cookie and uses Accept-Language", () => {
    assert.equal(negotiateLocale({ cookie: "fr", acceptLanguage: "en-GB,en;q=0.9" }), "en");
  });
  it("honours q-values and falls through unsupported languages", () => {
    assert.equal(negotiateLocale({ acceptLanguage: "de-DE, en;q=0.5, nl;q=0.8" }), "nl");
    assert.equal(negotiateLocale({ acceptLanguage: "fr, en-US;q=0.3" }), "en");
  });
  it("defaults to nl", () => {
    assert.equal(negotiateLocale({}), "nl");
    assert.equal(negotiateLocale({ acceptLanguage: "fr, de" }), "nl");
    assert.equal(negotiateLocale({ acceptLanguage: "*" }), "nl");
  });
  it("parses headers robustly", () => {
    assert.deepEqual(parseAcceptLanguage("en;q=0, nl;q=abc, de"), ["de"]);
    assert.deepEqual(parseAcceptLanguage(""), []);
  });
});

describe("routes", () => {
  it("builds localized paths", () => {
    assert.equal(href("home", "nl"), "/nl");
    assert.equal(href("howItWorks", "nl"), "/nl/hoe-het-werkt");
    assert.equal(href("howItWorks", "en"), "/en/how-it-works");
    assert.equal(href("thankYou", "en"), "/en/thank-you");
  });
  it("has unique slugs per locale", () => {
    for (const lang of ["nl", "en"] as const) {
      const slugs = pageIds.map((p) => routes[p][lang]);
      assert.equal(new Set(slugs).size, slugs.length, `duplicate ${lang} slug`);
    }
  });
  it("finds pages by slug in either language", () => {
    assert.equal(pageIdFromSlug("how-it-works"), "howItWorks");
    assert.equal(pageIdFromSlug("hoe-het-werkt"), "howItWorks");
    assert.equal(pageIdFromSlug("nope"), undefined);
  });
  it("reads locale and page from a path in either language", () => {
    assert.deepEqual(pageFromPathname("/en/how-it-works"), { lang: "en", page: "howItWorks" });
    assert.deepEqual(pageFromPathname("/en/hoe-het-werkt"), { lang: "en", page: "howItWorks" });
    assert.deepEqual(pageFromPathname("/nl"), { lang: "nl", page: "home" });
    assert.deepEqual(pageFromPathname("/nl/bestaat-niet"), { lang: "nl", page: undefined });
    assert.deepEqual(pageFromPathname("/nl/verkopen/extra"), { lang: "nl", page: undefined });
    assert.equal(pageFromPathname("/"), null);
    assert.equal(pageFromPathname(null), null);
  });
  it("switches to the same page in another locale", () => {
    assert.equal(localeSwitchHref("/en/how-it-works", "nl"), "/nl/hoe-het-werkt");
    assert.equal(localeSwitchHref("/nl/hoe-het-werkt", "en"), "/en/how-it-works");
    assert.equal(localeSwitchHref("/en", "nl"), "/nl");
    assert.equal(localeSwitchHref("/nl/verkopen", "nl"), "/nl/verkopen");
  });
  it("keeps an unknown path when switching locale, so a 404 stays a 404", () => {
    assert.equal(localeSwitchHref("/en/does-not-exist", "nl"), "/nl/does-not-exist");
    assert.equal(localeSwitchHref("/nl/verkopen/extra", "en"), "/en/verkopen/extra");
    assert.equal(localeSwitchHref("/en/does-not-exist", "en"), "/en/does-not-exist");
  });
  it("falls back to the home page for paths without a locale", () => {
    assert.equal(localeSwitchHref("/", "en"), "/en");
    assert.equal(localeSwitchHref(null, "nl"), "/nl");
  });
  it("lists exactly the pages that have a route folder", () => {
    const appDir = new URL("../../app/[lang]/", import.meta.url);
    for (const page of pageIds) {
      const file = new URL(routes[page].nl ? `${routes[page].nl}/page.tsx` : "page.tsx", appDir);
      assert.equal(existsSync(file), builtPages.includes(page), `${page}: builtPages and app/[lang]/ disagree`);
    }
  });
  it("rewrites English slugs to the Dutch folders", () => {
    const rewrites = localizedRewrites();
    assert.ok(rewrites.some((r) => r.source === "/en/how-it-works" && r.destination === "/en/hoe-het-werkt"));
    assert.ok(!rewrites.some((r) => r.source.startsWith("/nl/")));
    assert.ok(!rewrites.some((r) => r.source === "/en/privacy"));
  });
  it("redirects wrong-locale slugs to the right one", () => {
    const redirects = localizedRedirects();
    assert.ok(redirects.some((r) => r.source === "/en/hoe-het-werkt" && r.destination === "/en/how-it-works"));
    assert.ok(redirects.some((r) => r.source === "/nl/thank-you" && r.destination === "/nl/bedankt"));
    // A redirect must never target its own source or a rewrite source (no loops).
    const rewriteSources = new Set(localizedRewrites().map((r) => r.source));
    for (const r of redirects) {
      assert.notEqual(r.source, r.destination);
      assert.ok(!rewriteSources.has(r.source), `redirect shadows rewrite: ${r.source}`);
    }
  });
});

describe("format", () => {
  it("interpolates placeholders", () => {
    assert.equal(formatMessage("Bel {phone} of {x}", { phone: "020" }), "Bel 020 of {x}");
  });
  it("formats currency per locale", () => {
    assert.equal(formatCurrency(450000, "nl").replace(/\s/g, " "), "€ 450.000");
    assert.equal(formatCurrency(450000, "en"), "€450,000");
  });
});
