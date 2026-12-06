import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

// Placeholder GDPR/AVG policy; layout and styling follow in the frontend phase.
export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { privacy } = await getDictionary(lang);
  const contact = { email: site.email, phone: site.phone };

  return (
    <article>
      <h1>{privacy.title}</h1>
      <p>{formatMessage(privacy.updated, { date: formatDate(LAST_UPDATED, lang) })}</p>
      <p>{privacy.placeholderNote}</p>
      {privacy.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{formatMessage(paragraph, contact)}</p>
          ))}
        </section>
      ))}
      <p>
        {privacy.cta.text} <Link href={href("sell", lang)}>{privacy.cta.link}</Link>
      </p>
    </article>
  );
}
