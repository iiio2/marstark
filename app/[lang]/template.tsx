import { ViewTransition, type ReactNode } from "react";
import { NAV_BACK, NAV_FORWARD } from "@/lib/page-transitions";

/** Transition type → CSS class (see "Page transitions" in globals.css). */
const animations = {
  [NAV_FORWARD]: NAV_FORWARD,
  [NAV_BACK]: NAV_BACK,
  default: "page-fade",
};

/**
 * Templates remount on every navigation, so the page content gets an enter and
 * exit view transition each time: a directional slide for header links (they
 * pass a transition type), a gentle fade-up for every other link.
 * `default="none"` keeps in-page updates (form errors, menus) from animating.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={animations} exit={animations} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
