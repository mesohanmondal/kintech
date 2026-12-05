import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/motion-system";
import {
  AchievementsSection,
  CtaSection,
  InteriorHero,
  JourneySection,
  ProjectGrid,
  SectionTitle,
  SiteFooter,
  StatsStrip,
  TestimonialsSection,
} from "@/components/site/shared-sections";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { OurTeamMembers } from "@/components/site/our-team-members";
import type { AppLocale } from "@/i18n/routing";
import { ICONS } from "@/lib/constants";
import { localizedMetadata } from "@/lib/metadata";
import { serviceProjectIds } from "@/lib/site-data";

type ServicesPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.services" });

  return localizedMetadata({
    path: "/services",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Services");
  const serviceIds = ["development", "strategy", "growth"] as const;

  return (
    <main id="main-content">
      <InteriorHero
        ghost={t("hero.ghost")}
        before={t("hero.before")}
        accent={t("hero.accent")}
        after={t("hero.after")}
      />

      <section className="pb-section-sm sm:pb-section">
        <Container>
          <SectionTitle>{t("solutions.title")}</SectionTitle>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-muted">
              {t("solutions.description")}
            </p>
          </Reveal>

          <Stagger className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.12}>
            {serviceIds.map((service, index) => (
              <StaggerItem key={service} index={index}>
                <article
                  className={`interactive-shine group relative min-h-[25rem] overflow-hidden rounded-card border p-7 transition-[translate,border-color,box-shadow,background-color] duration-500 ease-out hover:-translate-y-1.5 ${
                    index === 1
                      ? "border-accent bg-surface shadow-[0_22px_70px_rgba(0,0,0,0.26)]"
                      : "border-border bg-surface/70 hover:border-accent hover:shadow-[0_22px_70px_rgba(0,0,0,0.24)]"
                  }`}
                >
                {index === 1 ? (
                  <Image
                    src={ICONS.serviceCardActiveBg}
                    alt=""
                    fill
                    className="-z-0 object-cover opacity-90"
                  />
                ) : null}
                <div className="relative z-10">
                  <span
                    className={`grid size-14 place-items-center rounded-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                      index === 1 ? "bg-accent" : "bg-background"
                    }`}
                  >
                    <Image
                      src={ICONS.serviceBrowser}
                      alt=""
                      width={28}
                      height={28}
                    />
                  </span>
                  <h2 className="mt-8 font-display text-2xl text-foreground">
                    {t(`solutions.items.${service}.title`)}
                  </h2>
                  <p className="mt-4 font-sans text-sm leading-6 text-muted">
                    {t(`solutions.items.${service}.description`)}
                  </p>
                  <ul className="mt-6 grid gap-3 font-sans text-sm text-foreground">
                    {([0, 1, 2, 3] as const).map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="size-1.5 rounded-full bg-accent" />
                        {t(`solutions.items.${service}.points.${item}`)}
                      </li>
                    ))}
                  </ul>
                </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionTitle className="text-ink">{t("projects.title")}</SectionTitle>
              <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-ink/70">
                {t("projects.description")}
              </p>
            </div>
            <Link
              href="/portfolio"
              className="pressable inline-flex min-h-11 items-center rounded-pill border border-ink/30 px-6 font-sans text-sm text-ink hover:border-ink hover:bg-ink hover:text-light"
            >
              {t("projects.showAll")}
            </Link>
          </div>
          <div className="mt-10">
            <ProjectGrid ids={serviceProjectIds} />
          </div>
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
