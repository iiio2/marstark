import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import Container from "./Container";
import Icon from "./Icon";

type Props = {
  lang: Locale;
  dict: Pick<Dictionary, "footer" | "nav" | "common">;
};

const linkClass = "rounded-sm text-white/85 underline-offset-4 hover:text-white hover:underline";

export default function Footer({ lang, dict }: Props) {
  const { footer, nav, common } = dict;

  return (
    <footer className="surface-dark bg-petrol text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:py-16">
        <div className="max-w-sm">
          <Image src="/brand/huurbaken-logo-inverse.svg" alt={site.name} width={216} height={40} className="h-9 w-auto" />
          <p className="mt-4 text-white/85">{footer.tagline}</p>
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="font-sans text-sm font-semibold uppercase tracking-wider text-beacon">
            {footer.navTitle}
          </h2>
          <ul className="mt-4 space-y-2">
            <li><Link href={href("howItWorks", lang)} className={linkClass}>{nav.links.howItWorks}</Link></li>
            <li><Link href={href("whatWeBuy", lang)} className={linkClass}>{nav.links.whatWeBuy}</Link></li>
            <li><Link href={href("about", lang)} className={linkClass}>{nav.links.about}</Link></li>
            <li><Link href={href("faq", lang)} className={linkClass}>{nav.links.faq}</Link></li>
            <li><Link href={href("sell", lang)} className={linkClass}>{footer.sell}</Link></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="font-sans text-sm font-semibold uppercase tracking-wider text-beacon">
            {footer.legalTitle}
          </h2>
          <ul className="mt-4 space-y-2">
            <li><Link href={href("privacy", lang)} className={linkClass}>{footer.privacy}</Link></li>
            <li><Link href={href("imprint", lang)} className={linkClass}>{footer.imprint}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-beacon">{footer.contactTitle}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={site.phoneHref} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Icon name="phone" className="size-5" />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`inline-flex items-center gap-2 break-all ${linkClass}`}>
                <Icon name="mail" className="size-5" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/85">
              <Icon name="clock" className="mt-0.5 size-5" />
              {footer.hours}
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/75 sm:flex-row sm:justify-between">
          <p>{footer.copyright}</p>
          <p>{common.fictionalNote}</p>
        </Container>
      </div>
    </footer>
  );
}
