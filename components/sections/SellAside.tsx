import type { Dictionary } from "@/app/[lang]/dictionaries";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

type Props = {
  aside: Dictionary["sell"]["aside"];
  common: Dictionary["common"];
  hours: string;
};

/** Reassurance next to the main form: what happens next, and how to call instead. */
export default function SellAside({ aside, common, hours }: Props) {
  return (
    <aside aria-labelledby="sell-aside-title" className="grid gap-6 self-start">
      <div className="rounded-lg bg-petrol p-6 text-white sm:p-8">
        <h2 id="sell-aside-title" className="text-h3 text-white">
          {aside.title}
        </h2>
        <ol className="mt-5 space-y-4">
          {aside.points.map((point, index) => (
            <li key={point} className="flex items-start gap-3">
              <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-beacon text-sm font-bold text-petrol">
                {index + 1}
              </span>
              {point}
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-lg border border-stone bg-white p-6">
        <p className="font-semibold text-petrol">{common.callUs}</p>
        <a href={site.phoneHref} className="mt-2 inline-flex items-center gap-2 text-xl font-semibold text-petrol underline underline-offset-4 hover:no-underline">
          <Icon name="phone" className="size-5" />
          {site.phone}
        </a>
        <p className="mt-1 text-sm text-slate">{hours}</p>
        <p className="mt-4 text-slate">
          {common.orEmail}{" "}
          <a href={`mailto:${site.email}`} className="break-all font-medium text-petrol underline underline-offset-2 hover:no-underline">
            {site.email}
          </a>
        </p>
      </div>
      <p className="flex items-start gap-2 text-sm text-slate">
        <Icon name="shield" className="size-5 text-petrol" />
        {aside.privacy}
      </p>
    </aside>
  );
}
