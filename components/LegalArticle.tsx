import type { ReactNode } from "react";
import Container from "./Container";

type Props = {
  title: string;
  meta?: string;
  note: string;
  sections: readonly { title: string; body: readonly string[] }[];
  format?: (text: string) => string;
  children?: ReactNode;
};

/** Long-form legal page (privacy, imprint): readable line length, clear section headings. */
export default function LegalArticle({ title, meta, note, sections, format = (t) => t, children }: Props) {
  return (
    <Container className="py-12 md:py-16">
      <article className="max-w-[68ch]">
        <h1 className="text-display">{title}</h1>
        {meta && <p className="mt-4 text-slate">{meta}</p>}
        <p className="mt-6 rounded-md border-l-4 border-beacon bg-white p-4 text-ink">{note}</p>
        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-h3">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3">
                {format(paragraph)}
              </p>
            ))}
          </section>
        ))}
        {children}
      </article>
    </Container>
  );
}
