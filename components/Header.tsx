import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import LangSwitch from "./LangSwitch";

type Props = {
  lang: Locale;
  siteName: string;
  nav: Dictionary["nav"];
};

/** Site header: home link, offer CTA (tablet and up; phones get StickyCta) and language switch. */
export default function Header({ lang, siteName, nav }: Props) {
  return (
    <header className="border-b border-stone bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
        <Link href={href("home", lang)} aria-label={nav.homeLabel} className="text-xl font-semibold text-petrol">
          {siteName}
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href={href("sell", lang)}
            className="hidden rounded bg-brick px-4 py-2 font-semibold text-white hover:bg-brick-600 md:inline-block"
          >
            {nav.cta}
          </Link>
          <LangSwitch lang={lang} label={nav.languageLabel} languages={nav.languages} />
        </div>
      </div>
    </header>
  );
}
