import type { Dictionary } from "@/app/[lang]/dictionaries";
import SectionHeading from "@/components/SectionHeading";

type Props = {
  values: Dictionary["about"]["values"];
};

export default function Values({ values }: Props) {
  return (
    <section aria-labelledby="values-title">
      <SectionHeading id="values-title" title={values.title} />
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {values.items.map((item) => (
          <li key={item.title} className="border-t-4 border-beacon bg-white p-6">
            <h3 className="text-h3">{item.title}</h3>
            <p className="mt-2 text-ink">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
