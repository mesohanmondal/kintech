import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal } from "@/components/motion/motion-system";
import { ContactForm } from "@/components/site/contact-form";
import {
  InteriorHero,
  SectionTitle,
  SiteFooter,
  StatsStrip,
} from "@/components/site/shared-sections";
import { Container } from "@/components/ui/container";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";

type ContactPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.contact" });

  return localizedMetadata({
    path: "/contact",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");

  return (
    <main id="main-content">
      <InteriorHero
        ghost={t("hero.ghost")}
        before={t("hero.before")}
        accent={t("hero.accent")}
      />

      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal direction="right">
              <SectionTitle className="text-ink">{t("intro.title")}</SectionTitle>
              <p className="mt-6 max-w-xl font-sans text-body leading-7 text-ink/70">
                {t("intro.description")}
              </p>
              <address className="mt-8 grid gap-5 font-sans text-body not-italic text-ink">
                <a href="mailto:hello@kintech.agency" className="link-underline hover:text-ink/60">
                  <span className="mr-3 text-accent">•</span>
                  hello@kintech.agency
                </a>
                <p>
                  <span className="mr-3 text-accent">•</span>
                  {t("intro.availability")}
                </p>
                <p>
                  <span className="mr-3 text-accent">•</span>
                  {t("intro.location")}
                </p>
              </address>
            </Reveal>
            <Reveal direction="left" delay={0.1}>
              <div className="rounded-[2rem] border border-ink/10 bg-white/55 p-5 shadow-[0_24px_70px_rgba(6,23,21,0.12)] backdrop-blur-sm sm:p-7">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <StatsStrip />
      <SiteFooter />
    </main>
  );
}
