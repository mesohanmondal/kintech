import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/motion-system";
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
import { OurTeamMembers } from "@/components/site/our-team-members";
import { Container } from "@/components/ui/container";
import type { AppLocale } from "@/i18n/routing";
import { ICONS } from "@/lib/constants";
import { localizedMetadata } from "@/lib/metadata";

type AboutPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.about" });

  return localizedMetadata({
    path: "/about",
    title: t("title"),
    description: t("description"),
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const values = [
    "vision",
    "craft",
    "partnership",
    "clarity",
    "impact",
    "evolution",
  ] as const;

  return (
    <main id="main-content">
      <InteriorHero
        ghost={t("hero.ghost")}
        before={t("hero.before")}
        accent={t("hero.accent")}
      />

      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <SectionTitle className="text-ink">{t("values.title")}</SectionTitle>
            <Reveal direction="left" delay={0.08}>
              <p className="max-w-xl font-sans text-body leading-7 text-ink/70 lg:justify-self-end">
                {t("values.description")}
              </p>
            </Reveal>
          </div>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {values.map((value, index) => (
              <StaggerItem key={value} index={index}>
                <article className="interactive-shine group min-h-80 rounded-card border border-ink/10 bg-background p-7 text-foreground shadow-[0_16px_45px_rgba(6,23,21,0.1)] transition-[translate,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_24px_60px_rgba(6,23,21,0.2)]">
                  <span className="grid size-14 place-items-center rounded-full bg-surface transition-transform duration-500 ease-out group-hover:scale-105">
                    <Image
                      src={ICONS.serviceBrowser}
                      alt=""
                      width={28}
                      height={28}
                    />
                  </span>
                  <h2 className="mt-7 font-display text-2xl">
                    {t(`values.items.${value}.title`)}
                  </h2>
                  <p className="mt-4 font-sans text-sm leading-6 text-muted">
                    {t(`values.items.${value}.description`)}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <JourneySection />
      <StatsStrip className="border-y border-border/40" />
      <AchievementsSection />
      <TestimonialsSection />
      <OurTeamMembers />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
