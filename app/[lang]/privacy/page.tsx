import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import LegalArticle from "@/components/LegalArticle";
import { hasLocale } from "@/lib/i18n/config";
import { formatDate, formatMessage } from "@/lib/i18n/format";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { getDictionary } from "../dictionaries";

/** Update together with the policy text in messages/*.json. Noon UTC avoids an off-by-one date in any time zone. */
const LAST_UPDATED = new Date("2026-12-06T12:00:00Z");

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { privacy } = await getDictionary(lang);
  return pageMetadata({ page: "privacy", lang, ...privacy.meta });
}

/** Placeholder GDPR/AVG policy. */
export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { privacy } = await getDictionary(lang);
  const contact = { email: site.email, phone: site.phone };

  return (
    <LegalArticle
      title={privacy.title}
      meta={formatMessage(privacy.updated, { date: formatDate(LAST_UPDATED, lang) })}
      note={privacy.placeholderNote}
      sections={privacy.sections}
      format={(text) => formatMessage(text, contact)}
    >
      <div className="mt-12 flex flex-col gap-4 border-t border-stone pt-8 sm:flex-row sm:items-center">
        <p className="font-semibold text-petrol">{privacy.cta.text}</p>
        <ButtonLink href={href("sell", lang)}>{privacy.cta.link}</ButtonLink>
      </div>
    </LegalArticle>
  );
}
