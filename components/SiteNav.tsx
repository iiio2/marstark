"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Icon from "./Icon";
import { pageFromPathname, type PageId } from "@/lib/i18n/routes";
import { navDirection } from "@/lib/page-transitions";

export type NavItem = { page: PageId; href: string; label: string };

type Props = {
  items: NavItem[];
  cta: { href: string; label: string };
  labels: { main: string; open: string; close: string };
};

const MENU_ID = "mobile-menu";
/** Skip-link target in app/[lang]/layout.tsx (has tabIndex={-1}). */
const MAIN_ID = "main";

/**
 * Main navigation. Inline links from 1024px; below that a disclosure menu
 * (real <button> with aria-expanded). Opening moves focus to the first link,
 * Esc or a click outside closes it and returns focus to the button.
 * Choosing a link hides the panel, so focus moves on with it: back to the
 * button when the link is the current page, to <main> once a new page renders.
 */
export default function SiteNav({ items, cta, labels }: Props) {
  const pathname = usePathname();
  const current = pageFromPathname(pathname)?.page;
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusMainOnNavigate = useRef(false);

  // Runs once the new page has rendered (pathname changes in the same commit).
  // preventScroll leaves scroll position to the router.
  useEffect(() => {
    if (!focusMainOnNavigate.current) return;
    focusMainOnNavigate.current = false;
    document.getElementById(MAIN_ID)?.focus({ preventScroll: true });
  }, [pathname]);

  const onMenuLinkClick = (event: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    // Modified clicks open a new tab or window: this page and its menu stay as they are.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (page === current) buttonRef.current?.focus();
    else focusMainOnNavigate.current = true;
  };

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("a")?.focus();

    const close = (returnFocus: boolean) => {
      setOpen(false);
      if (returnFocus) buttonRef.current?.focus();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const linkClass =
    "whitespace-nowrap rounded-md font-medium text-ink hover:text-petrol hover:underline underline-offset-4 aria-[current=page]:text-petrol aria-[current=page]:underline aria-[current=page]:decoration-beacon aria-[current=page]:decoration-2";

  return (
    <>
      <nav aria-label={labels.main} className="hidden lg:block">
        <ul className="flex items-center gap-5 xl:gap-7">
          {items.map((item) => (
            <li key={item.page}>
              <Link
                href={item.href}
                transitionTypes={navDirection(current, item.page)}
                aria-current={item.page === current ? "page" : undefined}
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md font-semibold text-petrol hover:bg-sand sm:px-3 lg:hidden"
      >
        <Icon name={open ? "x" : "menu"} className="size-6 sm:size-5" />
        {/* Icon-only on narrow phones so the header fits at 360px; the label stays for screen readers. */}
        <span className="sr-only sm:not-sr-only">{open ? labels.close : labels.open}</span>
      </button>

      <div
        ref={panelRef}
        id={MENU_ID}
        hidden={!open}
        className="absolute inset-x-0 top-full z-50 border-b border-stone bg-white shadow-md lg:hidden"
      >
        <nav aria-label={labels.main} className="mx-auto max-w-content px-4 py-4 sm:px-6">
          <ul className="divide-y divide-stone">
            {items.map((item) => (
              <li key={item.page}>
                <Link
                  href={item.href}
                  transitionTypes={navDirection(current, item.page)}
                  onClick={(event) => onMenuLinkClick(event, item.page)}
                  aria-current={item.page === current ? "page" : undefined}
                  className="flex min-h-12 items-center justify-between py-3 text-lg font-medium text-ink hover:text-petrol aria-[current=page]:text-petrol"
                >
                  {item.label}
                  <Icon name="arrowRight" className="size-5 text-slate" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            transitionTypes={navDirection(current, "sell")}
            onClick={(event) => onMenuLinkClick(event, "sell")}
            className="mt-4 flex min-h-12 items-center justify-center rounded-md bg-brick px-5 font-semibold text-white hover:bg-brick-600"
          >
            {cta.label}
          </Link>
        </nav>
      </div>
    </>
  );
}
