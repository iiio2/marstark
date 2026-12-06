"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { href, pageFromPathname, type PageId } from "@/lib/i18n/routes";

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
      <div aria-hidden="true" className="h-20 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-sand p-3 md:hidden">
        <Link
          href={href("sell", lang)}
          className="block rounded bg-brick px-4 py-3 text-center font-semibold text-white hover:bg-brick-600"
        >
          {label}
        </Link>
      </div>
    </>
  );
}
