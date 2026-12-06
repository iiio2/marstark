import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CtaBand from "@/components/CtaBand";
import PageIntro from "@/components/PageIntro";
import StepsTimeline from "@/components/sections/StepsTimeline";
import TenantsAndCosts from "@/components/sections/TenantsAndCosts";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/hoe-het-werkt">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { howItWorks } = await getDictionary(lang);
  return pageMetadata({ page: "howItWorks", lang, ...howItWorks.meta });
}

export default async function HowItWorksPage({ params }: PageProps<"/[lang]/hoe-het-werkt">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { howItWorks } = dict;

  return (
    <>
      <PageIntro eyebrow={howItWorks.eyebrow} title={howItWorks.title} intro={howItWorks.intro} />
      <Container className="py-12 md:py-16">
        <StepsTimeline steps={dict.process.steps} stepLabel={dict.common.stepLabel} durationLabel={howItWorks.durationLabel} />
        <div className="mt-16">
          <TenantsAndCosts tenants={howItWorks.tenants} costs={howItWorks.costs} />
        </div>
      </Container>
      <CtaBand lang={lang} copy={dict.ctaBand} callUs={dict.common.callUs} />
    </>
  );
}
