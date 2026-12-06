import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { href, type PageId } from "@/lib/i18n/routes";
import { NAV_BACK, NAV_FORWARD } from "@/lib/page-transitions";
import Container from "./Container";
import LangSwitch from "./LangSwitch";
import SiteNav, { type NavItem } from "./SiteNav";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
};

const navPages = ["howItWorks", "whatWeBuy", "about", "faq"] as const satisfies readonly PageId[];

/** Site header: logo, main navigation, offer CTA (tablet and up; phones get StickyCta) and language switch. */
export default function Header({ lang, nav }: Props) {
  const items: NavItem[] = navPages.map((page) => ({ page, href: href(page, lang), label: nav.links[page] }));

  return (
    // Named so it stays put while page content transitions (see globals.css).
    <header className="relative border-b border-stone bg-white" style={{ viewTransitionName: "site-header" }}>
      <Container className="flex min-h-16 items-center justify-between gap-3 py-2 lg:min-h-20">
        <Link href={href("home", lang)} transitionTypes={[NAV_BACK]} aria-label={nav.homeLabel} className="shrink-0 rounded-md">
          <Image src="/brand/huurbaken-logo.svg" alt="" width={216} height={40} loading="eager" className="h-7 w-auto sm:h-9" />
        </Link>
        <div className="flex items-center gap-1 sm:gap-4 lg:gap-6 xl:gap-8">
          <SiteNav
            items={items}
            cta={{ href: href("sell", lang), label: nav.cta }}
            labels={{ main: nav.mainLabel, open: nav.menuOpen, close: nav.menuClose }}
          />
          <Link
            href={href("sell", lang)}
            transitionTypes={[NAV_FORWARD]}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-md bg-brick px-4 font-semibold text-white transition-colors hover:bg-brick-600 md:inline-flex"
          >
            {nav.cta}
          </Link>
          <LangSwitch lang={lang} label={nav.languageLabel} languages={nav.languages} />
        </div>
      </Container>
    </header>
  );
}
