import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: locales.map((lang) => href("thankYou", lang)) },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
