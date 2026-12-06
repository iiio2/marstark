import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import Container from "@/components/Container";
import Icon from "@/components/Icon";
import LeadForm from "@/components/LeadForm";
import Skyline from "@/components/Skyline";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";

type Props = {
  lang: Locale;
  dict: Pick<Dictionary, "home" | "leadForm" | "common">;
};

/** Home hero: promise + short lead form side by side on desktop, stacked on phones. */
export default function HomeHero({ lang, dict }: Props) {
  const { hero } = dict.home;

  return (
    <section aria-labelledby="hero-title" className="bg-sand">
      <Container className="grid gap-10 pt-10 pb-4 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start lg:gap-16 lg:pt-20">
        <div className="lg:pt-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brick">{hero.eyebrow}</p>
          <h1 id="hero-title" className="text-display">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[55ch] text-lead text-slate">{hero.intro}</p>
          <ul className="mt-8 space-y-3">
            {hero.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-lg">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-petrol text-beacon">
                  <Icon name="check" className="size-4" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-slate">
            {dict.common.callUs}{" "}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-petrol underline underline-offset-4 hover:no-underline">
              {site.phone}
            </a>
          </p>
        </div>

        <div className="rounded-lg border border-stone bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-h3">{hero.formTitle}</h2>
          <p className="mt-1 mb-5 text-slate">{hero.formIntro}</p>
          <LeadForm lang={lang} source="hero" dict={dict.leadForm} privacyHref={href("privacy", lang)} phone={site.phone} />
          <p className="mt-6 border-t border-stone pt-4 text-sm text-slate">
            {hero.fullForm.text}{" "}
            <Link href={href("sell", lang)} className="font-semibold text-petrol underline underline-offset-2 hover:no-underline">
              {hero.fullForm.link}
            </Link>
          </p>
        </div>
      </Container>
      <Skyline className="mt-8 h-24 sm:h-32 lg:mt-12 lg:h-36" />
    </section>
  );
}
