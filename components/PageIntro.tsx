import type { ReactNode } from "react";
import Container from "./Container";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
};

/** Top of an inner page: eyebrow, the page's single <h1> and an intro. */
export default function PageIntro({ eyebrow, title, intro, children }: Props) {
  return (
    <div className="border-b border-stone bg-sand">
      <Container className="py-12 md:py-16 lg:py-20">
        <div className="max-w-3xl">
          {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brick">{eyebrow}</p>}
          <h1 className="text-display">{title}</h1>
          {intro && <p className="mt-5 max-w-[60ch] text-lead text-slate">{intro}</p>}
          {children}
        </div>
      </Container>
    </div>
  );
}
