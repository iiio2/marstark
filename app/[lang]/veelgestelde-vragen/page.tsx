import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
import PageIntro from "@/components/PageIntro";
import Skyline from "@/components/Skyline";
import { hasLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { getDictionary } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/veelgestelde-vragen">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { faq } = await getDictionary(lang);
  return pageMetadata({ page: "faq", lang, ...faq.meta });
}

export default async function FaqPage({ params }: PageProps<"/[lang]/veelgestelde-vragen">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const { faq } = dict;

  return (
    <>
      <PageIntro eyebrow={faq.eyebrow} title={faq.title} intro={faq.intro} />
      <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="grid gap-12">
          {faq.groups.map((group, index) => (
            <section key={group.title} aria-labelledby={`faq-group-${index}`}>
              <h2 id={`faq-group-${index}`} className="mb-4 text-h2">
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </section>
          ))}
        </div>
        <aside aria-labelledby="faq-more" className="self-start rounded-lg border border-stone bg-white p-6 sm:p-8 lg:sticky lg:top-6">
          <h2 id="faq-more" className="text-h3">
            {faq.more.title}
          </h2>
          <p className="mt-2 text-ink">{faq.more.text}</p>
          <a href={site.phoneHref} className="mt-5 inline-flex items-center gap-2 font-semibold text-petrol underline underline-offset-4 hover:no-underline">
            <Icon name="phone" className="size-5" />
            {site.phone}
          </a>
          <ButtonLink href={href("sell", lang)} className="mt-6 w-full">
            {dict.ctaBand.button}
          </ButtonLink>
        </aside>
      </Container>
      <Skyline className="h-20 sm:h-28 lg:h-32" />
    </>
  );
}
