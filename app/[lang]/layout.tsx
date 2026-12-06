import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import StickyCta from "@/components/StickyCta";
import { hasLocale, locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { getDictionary } from "./dictionaries";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    applicationName: meta.siteName,
    title: { default: meta.defaultTitle, template: meta.titleTemplate },
    description: meta.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only">
          {dict.common.skipToContent}
        </a>
        <Header lang={lang} siteName={dict.meta.siteName} nav={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <StickyCta lang={lang} label={dict.nav.cta} />
      </body>
    </html>
  );
}
