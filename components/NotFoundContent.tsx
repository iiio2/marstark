"use client";

import { usePathname } from "next/navigation";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { href, pageFromPathname } from "@/lib/i18n/routes";
import ButtonLink from "./ButtonLink";
import Container from "./Container";

type Props = {
  copy: Record<Locale, Dictionary["notFound"]>;
};

export default function NotFoundContent({ copy }: Props) {
  const lang = pageFromPathname(usePathname())?.lang ?? defaultLocale;
  const text = copy[lang];

  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="font-display text-6xl font-bold text-brick" aria-hidden="true">
          404
        </p>
        <h1 className="mt-4 text-display">{text.title}</h1>
        <p className="mt-5 text-lead text-slate">{text.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={href("home", lang)} variant="secondary">
            {text.home}
          </ButtonLink>
          <ButtonLink href={href("sell", lang)}>{text.sell}</ButtonLink>
        </div>
      </div>
    </Container>
  );
}
