import Icon from "./Icon";

type Props = {
  items: readonly { q: string; a: string }[];
};

/**
 * Accordion built on <details>/<summary>: keyboard and screen-reader support
 * come from the browser, and it works without JavaScript. The open/close
 * animation is CSS-only (`.accordion` in globals.css).
 */
export default function FaqList({ items }: Props) {
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item) => (
        <details key={item.q} className="accordion group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-left font-semibold text-petrol hover:underline underline-offset-4 [&::-webkit-details-marker]:hidden">
            <span className="text-lg">{item.q}</span>
            <Icon name="plus" className="size-5 text-brick transition-transform duration-300 ease-out group-open:rotate-45" />
          </summary>
          <p className="max-w-[65ch] pb-5 text-ink">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
