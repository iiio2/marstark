import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import AboutStory from "@/components/sections/AboutStory";
import Team from "@/components/sections/Team";
import Values from "@/components/sections/Values";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/over-ons">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { about } = await getDictionary(lang);
  return pageMetadata({ page: "about", lang, ...about.meta });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/over-ons">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { about } = dict;

  return (
    <>
      <PageIntro eyebrow={about.eyebrow} title={about.title} intro={about.intro} />
      <Container className="grid gap-16 py-12 md:py-16">
        <AboutStory story={about.story} name={about.name} />
        <Values values={about.values} />
        <Team team={about.team} />
      </Container>
      <CtaBand lang={lang} copy={dict.ctaBand} callUs={dict.common.callUs} />
    </>
  );
}
