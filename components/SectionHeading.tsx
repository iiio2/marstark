type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  inverse?: boolean;
  className?: string;
};

/** Section title block: optional eyebrow, an <h2> and an optional intro line. */
export default function SectionHeading({ id, eyebrow, title, intro, inverse = false, className = "" }: Props) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`mb-2 text-sm font-semibold uppercase tracking-wider ${inverse ? "text-beacon" : "text-brick"}`}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-h2 ${inverse ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lead ${inverse ? "text-white/85" : "text-slate"}`}>{intro}</p>}
    </div>
  );
}
