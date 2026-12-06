export type IconName =
  | "arrowRight"
  | "check"
  | "x"
  | "phone"
  | "mail"
  | "clock"
  | "key"
  | "user"
  | "shield"
  | "coins"
  | "home"
  | "layers"
  | "building"
  | "store"
  | "menu"
  | "plus"
  | "alert";

/** 24×24 outline paths, drawn for this site. */
const paths: Record<IconName, string> = {
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  phone:
    "M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3.5 6h17v12h-17zM4 7l8 6 8-6",
  clock: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2",
  key: "M7.5 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM11 12h10M18 12v3.5M15 12v2.5",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0",
  shield: "M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-4.5",
  coins: "M9 9.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM11 4.3A5.5 5.5 0 0 1 19.7 13M9 13v4M7.5 14.5h3",
  home: "M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5",
  layers: "M3 9.5L12 5l9 4.5-9 4.5zM3 14.5l9 4.5 9-4.5",
  building: "M5 20.5V4h10v16.5M15 9h4v11.5M3 20.5h18M8.5 7.5h3M8.5 11h3M8.5 14.5h3M10 20.5v-2.5",
  store: "M4 9.5V20h16V9.5M3 9.5L5 4h14l2 5.5zM9.5 20v-5h5v5M3 9.5h18",
  menu: "M4 7h16M4 12h16M4 17h16",
  plus: "M12 5v14M5 12h14",
  alert: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5v5.5M12 16.5h.01",
};

type Props = {
  name: IconName;
  className?: string;
};

/** Decorative outline icon. Hidden from assistive tech: always pair it with text. */
export default function Icon({ name, className = "size-6" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
