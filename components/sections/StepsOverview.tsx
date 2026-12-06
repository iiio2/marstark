import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import Container from "@/components/Container";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import { formatMessage } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

type Props = {
  lang: Locale;
  copy: Dictionary["home"]["steps"];
  steps: Dictionary["process"]["steps"];
  stepLabel: string;
};

/** Four-step summary on a petrol band, continuing the hero's skyline. */
export default function StepsOverview({ lang, copy, steps, stepLabel }: Props) {
  return (
    <section aria-labelledby="steps-title" className="surface-dark bg-petrol py-14 text-white md:py-20">
      <Container>
        <SectionHeading id="steps-title" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} inverse />
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-white/20 pt-5">
              <p className="flex items-center gap-3">
                <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-beacon font-display text-lg font-bold text-petrol">
                  {index + 1}
                </span>
                <span className="sr-only">{formatMessage(stepLabel, { n: index + 1 })}</span>
              </p>
              <h3 className="mt-4 text-h3 text-white">{step.title}</h3>
              <p className="mt-2 text-white/85">{step.short}</p>
            </li>
          ))}
        </ol>
        <Link
          href={href("howItWorks", lang)}
          className="mt-10 inline-flex items-center gap-2 rounded-sm font-semibold text-white underline decoration-beacon decoration-2 underline-offset-4 hover:decoration-white"
        >
          {copy.link}
          <Icon name="arrowRight" className="size-5" />
        </Link>
      </Container>
    </section>
  );
}
