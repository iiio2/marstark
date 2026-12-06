import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import LeadForm from "@/components/LeadForm";
import PageIntro from "@/components/PageIntro";
import SellAside from "@/components/sections/SellAside";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/verkopen">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { sell } = await getDictionary(lang);
  return pageMetadata({ page: "sell", lang, ...sell.meta });
}

export default async function SellPage({ params }: PageProps<"/[lang]/verkopen">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <PageIntro eyebrow={dict.sell.eyebrow} title={dict.sell.title} intro={dict.sell.intro} />
      <Container className="grid gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
        <div className="rounded-lg border border-stone bg-white p-5 sm:p-8">
          <LeadForm lang={lang} source="sell" dict={dict.leadForm} privacyHref={href("privacy", lang)} phone={site.phone} />
        </div>
        <SellAside aside={dict.sell.aside} common={dict.common} hours={dict.footer.hours} />
      </Container>
    </>
  );
}
