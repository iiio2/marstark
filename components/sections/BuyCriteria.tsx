import type { Dictionary } from "@/app/[lang]/dictionaries";
import Icon from "@/components/Icon";
import type { Locale } from "@/lib/i18n/config";
import { formatCurrency, formatMessage, formatNumber } from "@/lib/i18n/format";

type Props = {
  lang: Locale;
  copy: Pick<Dictionary["whatWeBuy"], "range" | "criteria" | "notBuy">;
};

/** Indicative bounds (fictional). Formatted per locale: € 150.000 vs €150,000. */
const MIN_OFFER = 150_000;
const MAX_OFFER = 25_000_000;
const MAX_UNITS = 250;

export default function BuyCriteria({ lang, copy }: Props) {
  const range = formatMessage(copy.range.text, {
    min: formatCurrency(MIN_OFFER, lang),
    max: formatCurrency(MAX_OFFER, lang),
    units: formatNumber(MAX_UNITS, lang),
  });

  return (
    <div className="grid gap-6">
      <section aria-labelledby="range-title" className="rounded-lg border-l-4 border-beacon bg-white p-6 sm:p-8">
        <h2 id="range-title" className="text-h3">
          {copy.range.title}
        </h2>
        <p className="mt-2 max-w-[70ch] text-lg text-ink">{range}</p>
      </section>
      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="criteria-title" className="rounded-lg border border-stone bg-white p-6 sm:p-8">
          <h2 id="criteria-title" className="text-h3">
            {copy.criteria.title}
          </h2>
          <ul className="mt-4 space-y-3">
            {copy.criteria.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Icon name="check" className="mt-0.5 size-5 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="not-buy-title" className="rounded-lg border border-stone bg-white p-6 sm:p-8">
          <h2 id="not-buy-title" className="text-h3">
            {copy.notBuy.title}
          </h2>
          <ul className="mt-4 space-y-3">
            {copy.notBuy.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Icon name="x" className="mt-0.5 size-5 text-slate" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
