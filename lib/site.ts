/** Fictional company data. Keep it obviously fake (see CLAUDE.md). */
export const site = {
  name: "Huurbaken",
  phone: "+31 (0)20 000 0000",
  phoneHref: "tel:+31200000000",
  email: "info@huurbaken.example",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;
