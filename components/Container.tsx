import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Centred content column: full width on phones, max 1280px on desktop. */
export default function Container({ children, className = "" }: Props) {
  return <div className={`mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}
