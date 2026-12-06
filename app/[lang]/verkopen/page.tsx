import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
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
    <section>
      <h1>{dict.sell.title}</h1>
      <p>{dict.sell.intro}</p>
      <LeadForm
        lang={lang}
        source="sell"
        dict={dict.leadForm}
        privacyHref={href("privacy", lang)}
        phone={site.phone}
      />
    </section>
  );
}
