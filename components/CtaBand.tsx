import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Icon from "./Icon";
import Skyline from "./Skyline";

type Props = {
  lang: Locale;
  copy: Dictionary["ctaBand"];
  callUs: string;
};

/** Closing call to action that sends visitors to the lead form. */
export default function CtaBand({ lang, copy, callUs }: Props) {
  return (
    <section aria-labelledby="cta-band-title" className="bg-sand pt-12 md:pt-16">
      <Container>
        <div className="flex flex-col gap-6 rounded-lg border border-stone bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-2xl">
            <h2 id="cta-band-title" className="text-h2">
              {copy.title}
            </h2>
            <p className="mt-3 text-lead text-slate">{copy.text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:items-start lg:items-end">
            <ButtonLink href={href("sell", lang)} className="w-full sm:w-auto">
              {copy.button}
              <Icon name="arrowRight" className="size-5" />
            </ButtonLink>
            <p className="text-slate">
              {callUs}{" "}
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-petrol underline underline-offset-4 hover:no-underline">
                {site.phone}
              </a>
            </p>
          </div>
        </div>
      </Container>
      <Skyline className="mt-10 h-20 sm:h-28 lg:h-32" />
    </section>
  );
}
