import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import Container from "@/components/Container";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";

type Props = {
  copy: Dictionary["home"]["faq"];
  groups: Dictionary["faq"]["groups"];
  faqHref: string;
};

/** The first question of each FAQ group, linking to the full page. */
export default function FaqTeaser({ copy, groups, faqHref }: Props) {
  const items = groups.map((group) => group.items[0]).filter((item) => item !== undefined);

  return (
    <section aria-labelledby="faq-teaser-title" className="bg-white py-14 md:py-20">
      <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="faq-teaser-title" className="text-h2">
            {copy.title}
          </h2>
          <Link
            href={faqHref}
            className="mt-6 inline-flex items-center gap-2 rounded-sm font-semibold text-petrol underline decoration-brick decoration-2 underline-offset-4 hover:decoration-petrol"
          >
            {copy.link}
            <Icon name="arrowRight" className="size-5" />
          </Link>
        </div>
        <FaqList items={items} />
      </Container>
    </section>
  );
}
