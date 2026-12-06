"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { href, pageFromPathname, type PageId } from "@/lib/i18n/routes";
import Icon from "./Icon";

type Props = {
  lang: Locale;
  label: string;
};

/** Pages where the bar would only point at the form you are already on (or just sent). */
const hiddenOn: readonly PageId[] = ["sell", "thankYou"];

/** Phone-only bar fixed to the bottom of the screen, linking to the full lead form. */
export default function StickyCta({ lang, label }: Props) {
  const page = pageFromPathname(usePathname())?.page;
  if (page && hiddenOn.includes(page)) return null;

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the page. */}
      <div aria-hidden="true" className="h-20 bg-petrol md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <Link
          href={href("sell", lang)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brick px-4 font-semibold text-white hover:bg-brick-600"
        >
          {label}
          <Icon name="arrowRight" className="size-5" />
        </Link>
      </div>
    </>
  );
}
