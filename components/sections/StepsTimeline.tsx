import type { Dictionary } from "@/app/[lang]/dictionaries";
import Icon from "@/components/Icon";
import { formatMessage } from "@/lib/i18n/format";

type Props = {
  steps: Dictionary["process"]["steps"];
  stepLabel: string;
  durationLabel: string;
};

/** Detailed vertical timeline for the How it works page. */
export default function StepsTimeline({ steps, stepLabel, durationLabel }: Props) {
  return (
    <ol className="relative">
      {steps.map((step, index) => (
        <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-12 last:pb-0 sm:grid-cols-[4rem_1fr] sm:gap-x-6">
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-14 bottom-2 left-6 w-0.5 bg-stone sm:top-18 sm:left-8" />
          )}
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-full bg-petrol font-display text-xl font-bold text-beacon sm:size-16 sm:text-2xl"
          >
            {index + 1}
          </span>
          <div className="pt-1 sm:pt-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-brick">
              {formatMessage(stepLabel, { n: index + 1 })}
            </p>
            <h2 className="mt-1 text-h2">{step.title}</h2>
            <p className="mt-3 max-w-[65ch] text-lg text-ink">{step.long}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-petrol ring-1 ring-stone">
              <Icon name="clock" className="size-4" />
              <span>
                {durationLabel}: {step.duration}
              </span>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
