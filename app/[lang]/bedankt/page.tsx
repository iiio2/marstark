import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ButtonLink";
import Container from "@/components/Container";
import Icon from "@/components/Icon";
import NextSteps from "@/components/sections/NextSteps";
import { hasLocale } from "@/lib/i18n/config";
import { formatMessage } from "@/lib/i18n/format";
import { pageMetadata } from "@/lib/i18n/metadata";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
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
    <Container className="py-12 md:py-20">
      <div className="max-w-3xl">
        <span className="flex size-14 items-center justify-center rounded-full bg-success text-white">
          <Icon name="check" className="size-8" />
        </span>
        <h1 className="mt-6 text-display">{thankYou.title}</h1>
        <p className="mt-5 text-lead text-slate">{thankYou.intro}</p>
      </div>
      <NextSteps next={thankYou.next} />
      <p className="mt-10 text-lg">
        {formatMessage(thankYou.contact, { phone: site.phone, email: site.email })}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={href("home", lang)} variant="secondary">
          {thankYou.backHome}
        </ButtonLink>
        <ButtonLink href={href("howItWorks", lang)} variant="secondary">
          {thankYou.learnMore}
        </ButtonLink>
      </div>
    </Container>
  );
}
