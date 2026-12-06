import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CtaBand from "@/components/CtaBand";
import SectionHeading from "@/components/SectionHeading";
import Benefits from "@/components/sections/Benefits";
import FaqTeaser from "@/components/sections/FaqTeaser";
import HomeHero from "@/components/sections/HomeHero";
import PropertyTypes from "@/components/sections/PropertyTypes";
import StepsOverview from "@/components/sections/StepsOverview";
import TrustFacts from "@/components/sections/TrustFacts";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { getDictionary } from "./dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { home } = await getDictionary(lang);
  return pageMetadata({ page: "home", lang, ...home.meta });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { home } = dict;

  return (
    <>
      <HomeHero lang={lang} dict={dict} />
      <StepsOverview lang={lang} copy={home.steps} steps={dict.process.steps} stepLabel={dict.common.stepLabel} />
      <Benefits copy={home.benefits} />
      <TrustFacts lang={lang} copy={home.trust} />
      <section aria-labelledby="types-title" className="bg-sand pb-14 md:pb-20">
        <Container>
          <SectionHeading id="types-title" title={home.types.title} intro={home.types.intro} className="mb-8" />
          <PropertyTypes
            types={dict.whatWeBuy.types}
            more={{ href: href("whatWeBuy", lang), label: home.types.link }}
          />
        </Container>
      </section>
      <FaqTeaser copy={home.faq} groups={dict.faq.groups} faqHref={href("faq", lang)} />
      <CtaBand lang={lang} copy={dict.ctaBand} callUs={dict.common.callUs} />
    </>
  );
}
