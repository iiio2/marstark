import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { getDictionary } from "./dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { home } = await getDictionary(lang);
  return pageMetadata({ page: "home", lang, ...home.meta });
}

// Placeholder: the full Home page (sections, styling) comes in the frontend phase.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <section>
      <h1>{dict.home.hero.title}</h1>
      <p>{dict.home.hero.intro}</p>
      <LeadForm
        lang={lang}
        source="hero"
        dict={dict.leadForm}
        privacyHref={href("privacy", lang)}
        phone={site.phone}
      />
      <p>
        {dict.home.hero.fullForm.text} <Link href={href("sell", lang)}>{dict.home.hero.fullForm.link}</Link>
      </p>
    </section>
  );
}
