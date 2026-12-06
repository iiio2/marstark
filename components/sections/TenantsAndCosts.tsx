import type { Dictionary } from "@/app/[lang]/dictionaries";
import Icon from "@/components/Icon";

type Props = {
  tenants: Dictionary["howItWorks"]["tenants"];
  costs: Dictionary["howItWorks"]["costs"];
};

export default function TenantsAndCosts({ tenants, costs }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <section aria-labelledby="tenants-title" className="rounded-lg bg-petrol p-6 text-white sm:p-8">
        <h2 id="tenants-title" className="text-h2 text-white">
          {tenants.title}
        </h2>
        <p className="mt-3 text-lg text-white/85">{tenants.text}</p>
        <ul className="mt-6 space-y-3">
          {tenants.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Icon name="check" className="mt-0.5 size-5 text-beacon" />
              {point}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="costs-title" className="rounded-lg border border-stone bg-white p-6 sm:p-8">
        <span className="flex size-12 items-center justify-center rounded-md bg-sand text-brick">
          <Icon name="coins" />
        </span>
        <h2 id="costs-title" className="mt-5 text-h2">
          {costs.title}
        </h2>
        <p className="mt-3 text-lg text-ink">{costs.text}</p>
      </section>
    </div>
  );
}
