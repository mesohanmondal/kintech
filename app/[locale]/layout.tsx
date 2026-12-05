import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import {
  comfortaa,
  nunitoSans,
  plusJakartaSans,
  poppins,
} from "@/app/fonts";
import {
  MotionProvider,
  PageTransition,
} from "@/components/motion/motion-system";
import { LenisScroll } from "@/components/motion/lenis-scroll";
import { SiteHeader } from "@/components/site/site-header";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/metadata";

import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata.default",
  });

  return {
    metadataBase: new URL(siteUrl),
    applicationName: "KinTech",
    title: {
      default: t("title"),
      template: "%s | KinTech",
    },
    description: t("description"),
    category: "technology",
    keywords: t("keywords").split(","),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${comfortaa.variable} ${poppins.variable} ${plusJakartaSans.variable} ${nunitoSans.variable} antialiased`}
    >
      <body className="overflow-x-hidden px-6 sm:px-8 lg:px-12">
        <noscript>
          <style>{`[data-reveal],[data-stagger-item],[data-page-transition],[data-site-header]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <NextIntlClientProvider messages={messages}>
          <MotionProvider>
            <a
              href="#main-content"
              className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-pill bg-accent px-5 py-3 font-sans text-sm font-medium text-background transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <SiteHeader />
            <LenisScroll>
              <PageTransition>{children}</PageTransition>
            </LenisScroll>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
