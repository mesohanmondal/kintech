import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PortfolioGrid } from "@/components/site/portfolio-grid";
import {
  AchievementsSection,
  CtaSection,
  InteriorHero,
  JourneySection,
  SectionTitle,
  SiteFooter,
  StatsStrip,
  TestimonialsSection,
} from "@/components/site/shared-sections";
import { Container } from "@/components/ui/container";
import { OurTeamMembers } from "@/components/site/our-team-members";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";

type PortfolioPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.portfolio" });

  return localizedMetadata({
    path: "/portfolio",
    title: t("title"),
    description: t("description"),
  });
}

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Portfolio");

  return (
    <main id="main-content">
      <InteriorHero
        ghost={t("hero.ghost")}
        before={t("hero.before")}
        accent={t("hero.accent")}
        after={t("hero.after")}
      />

      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container>
          <SectionTitle className="text-ink">{t("showcase.title")}</SectionTitle>
          <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-ink/70">
            {t("showcase.description")}
          </p>
          <PortfolioGrid />
        </Container>
      </section>

      <StatsStrip />
      <JourneySection />
      <AchievementsSection />
      <OurTeamMembers />
      <TestimonialsSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
