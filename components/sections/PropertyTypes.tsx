import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import Icon, { type IconName } from "@/components/Icon";

type Props = {
  types: Dictionary["whatWeBuy"]["types"];
  /** Heading level of each card title: h3 under a section h2, h2 directly under the page h1. */
  headingLevel?: "h2" | "h3";
  /** Show the bullet points (full page) or only title + text (Home teaser). */
  detailed?: boolean;
  more?: { href: string; label: string };
};

const icons: readonly IconName[] = ["home", "layers", "building", "store"];

export default function PropertyTypes({ types, headingLevel = "h3", detailed = false, more }: Props) {
  const Heading = headingLevel;
  return (
    <div>
      <ul className={`grid gap-4 sm:grid-cols-2 ${detailed ? "lg:gap-6" : "lg:grid-cols-4"}`}>
        {types.map((type, index) => (
          <li key={type.title} className="flex flex-col rounded-lg border border-stone bg-white p-6">
            <span className="flex size-12 items-center justify-center rounded-md bg-petrol text-beacon">
              <Icon name={icons[index] ?? "home"} />
            </span>
            <Heading className="mt-5 text-h3">{type.title}</Heading>
            <p className="mt-2 text-ink">{type.text}</p>
            {detailed && (
              <ul className="mt-4 space-y-2 border-t border-stone pt-4">
                {type.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-ink">
                    <Icon name="check" className="mt-0.5 size-5 text-success" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      {more && (
        <Link
          href={more.href}
          className="mt-8 inline-flex items-center gap-2 rounded-sm font-semibold text-petrol underline decoration-brick decoration-2 underline-offset-4 hover:decoration-petrol"
        >
          {more.label}
          <Icon name="arrowRight" className="size-5" />
        </Link>
      )}
    </div>
  );
}
