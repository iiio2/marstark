import type { Dictionary } from "@/app/[lang]/dictionaries";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import type { Locale } from "@/lib/i18n/config";
import { formatCurrency, formatNumber } from "@/lib/i18n/format";

type Props = {
  lang: Locale;
  copy: Dictionary["home"]["trust"];
};

/** Fixed promises (fictional company policy), not performance claims. */
const SELLER_COSTS = 0;
const PORTFOLIO_UNITS = 250;

export default function TrustFacts({ lang, copy }: Props) {
  const facts = [
    { value: copy.facts.response.value, label: copy.facts.response.label },
    { value: copy.facts.offer.value, label: copy.facts.offer.label },
    { value: formatCurrency(SELLER_COSTS, lang), label: copy.facts.costs.label },
    { value: formatNumber(PORTFOLIO_UNITS, lang), label: copy.facts.units.label },
  ];

  return (
    <section aria-labelledby="trust-title" className="bg-sand py-14 md:py-20">
      <Container>
        <SectionHeading id="trust-title" title={copy.title} intro={copy.intro} />
        <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-2 bg-white p-6">
              <dt className="text-slate">{fact.label}</dt>
              <dd className="font-display text-5xl font-semibold text-petrol">
                {fact.value}
                <span aria-hidden="true" className="mt-3 block h-1 w-10 rounded-full bg-beacon" />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
