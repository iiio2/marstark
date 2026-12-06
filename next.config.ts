import type { NextConfig } from "next";
import { localizedRedirects, localizedRewrites } from "./lib/i18n/routes.ts";

// Canonical URLs, hreflang, the sitemap and robots.txt are built from this.
// Without it they point at http://localhost:3000, so say so loudly.
if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n⚠ NEXT_PUBLIC_SITE_URL is not set: canonical URLs, hreflang, sitemap.xml and robots.txt will use http://localhost:3000.\n",
  );
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Localized slugs: /en/how-it-works is served by app/[lang]/hoe-het-werkt.
  async rewrites() {
    return { beforeFiles: localizedRewrites(), afterFiles: [], fallback: [] };
  },
  async redirects() {
    return localizedRedirects();
  },
};

export default nextConfig;
