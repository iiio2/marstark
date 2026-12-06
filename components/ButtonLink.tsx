import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverse";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-brick text-white hover:bg-brick-600 active:bg-brick-600",
  secondary: "border-2 border-petrol text-petrol hover:bg-petrol hover:text-white",
  inverse: "bg-white text-petrol hover:bg-sand",
};

/** A link styled as a button. Use for navigation; real actions use <button>. */
export default function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-center font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
