import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import BuyCriteria from "@/components/sections/BuyCriteria";
import PropertyTypes from "@/components/sections/PropertyTypes";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/wat-wij-kopen">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { whatWeBuy } = await getDictionary(lang);
  return pageMetadata({ page: "whatWeBuy", lang, ...whatWeBuy.meta });
}

export default async function WhatWeBuyPage({ params }: PageProps<"/[lang]/wat-wij-kopen">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { whatWeBuy } = dict;

  return (
    <>
      <PageIntro eyebrow={whatWeBuy.eyebrow} title={whatWeBuy.title} intro={whatWeBuy.intro} />
      <Container className="grid gap-12 py-12 md:py-16">
        <PropertyTypes types={whatWeBuy.types} headingLevel="h2" detailed />
        <BuyCriteria lang={lang} copy={whatWeBuy} />
      </Container>
      <CtaBand lang={lang} copy={dict.ctaBand} callUs={dict.common.callUs} />
    </>
  );
}
