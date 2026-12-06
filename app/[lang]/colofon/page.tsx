import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalArticle from "@/components/LegalArticle";
import { hasLocale } from "@/lib/i18n/config";
import { formatMessage } from "@/lib/i18n/format";
import { pageMetadata } from "@/lib/i18n/metadata";
import { site } from "@/lib/site";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/colofon">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { imprint } = await getDictionary(lang);
  return pageMetadata({ page: "imprint", lang, ...imprint.meta });
}

/** Placeholder Impressum with obviously fictional company data. */
export default async function ImprintPage({ params }: PageProps<"/[lang]/colofon">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { imprint } = await getDictionary(lang);
  const contact = { email: site.email, phone: site.phone };

  return (
    <LegalArticle
      title={imprint.title}
      note={imprint.placeholderNote}
      sections={imprint.sections}
      format={(text) => formatMessage(text, contact)}
    />
  );
}
