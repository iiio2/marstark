import type { Dictionary } from "@/app/[lang]/dictionaries";

type Props = {
  next: Dictionary["thankYou"]["next"];
};

export default function NextSteps({ next }: Props) {
  return (
    <section aria-labelledby="next-title" className="mt-12">
      <h2 id="next-title" className="text-h2">
        {next.title}
      </h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {next.items.map((item, index) => (
          <li key={item.title} className="rounded-lg border border-stone bg-white p-6">
            <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-petrol font-display font-bold text-beacon">
              {index + 1}
            </span>
            <h3 className="mt-4 text-h3">{item.title}</h3>
            <p className="mt-2 text-ink">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
