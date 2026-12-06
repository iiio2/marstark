import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/bedankt">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { thankYou } = await getDictionary(lang);
  return pageMetadata({ page: "thankYou", lang, ...thankYou.meta, noIndex: true });
}

export default async function ThankYouPage({ params }: PageProps<"/[lang]/bedankt">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { thankYou } = await getDictionary(lang);

  return (
    <section>
      <h1>{thankYou.title}</h1>
      <p>{thankYou.intro}</p>
      <Link href={href("home", lang)}>{thankYou.backHome}</Link>
    </section>
  );
}
