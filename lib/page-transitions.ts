import type { PageId } from "./i18n/routes.ts";

/** View transition types (see app/[lang]/template.tsx and the CSS in globals.css). */
export const NAV_FORWARD = "nav-forward";
export const NAV_BACK = "nav-back";

/**
 * Left-to-right order of the header: logo (home), menu links, offer CTA.
 * Moving right through it slides content left, and vice versa.
 */
const headerOrder: readonly PageId[] = ["home", "howItWorks", "whatWeBuy", "about", "faq", "sell"];

/**
 * Transition type for a header link: forward when the target sits to the
 * right of the current page in the header, back when it sits to the left.
 * Undefined (default fade) when either page is not in the header or they match.
 */
export function navDirection(from: PageId | undefined, to: PageId): string[] | undefined {
  const a = from === undefined ? -1 : headerOrder.indexOf(from);
  const b = headerOrder.indexOf(to);
  if (a === -1 || b === -1 || a === b) return undefined;
  return [b > a ? NAV_FORWARD : NAV_BACK];
}
