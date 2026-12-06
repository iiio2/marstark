import type { Dictionary } from "@/app/[lang]/dictionaries";
import Container from "@/components/Container";
import Icon, { type IconName } from "@/components/Icon";

type Props = {
  copy: Dictionary["home"]["benefits"];
};

const icons: readonly IconName[] = ["key", "user", "shield", "coins"];

export default function Benefits({ copy }: Props) {
  return (
    <section aria-labelledby="benefits-title" className="bg-white py-14 md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id="benefits-title" className="text-h2 max-w-md">
          {copy.title}
        </h2>
        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-x-10">
          {copy.items.map((item, index) => (
            <li key={item.title} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-sand text-brick">
                <Icon name={icons[index] ?? "key"} />
              </span>
              <div>
                <h3 className="text-h3">{item.title}</h3>
                <p className="mt-2 text-ink">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
