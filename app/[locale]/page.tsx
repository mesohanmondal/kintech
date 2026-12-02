import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  HoverLift,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion/motion-system";
import {
  AchievementsSection,
  CtaSection,
  JourneySection,
  ProjectGrid,
  SectionTitle,
  SiteFooter,
  StatsStrip,
  TestimonialsSection,
} from "@/components/site/shared-sections";
import { OurTeamMembers } from "@/components/site/our-team-members";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import {
  ICONS,
  ILLUSTRATIONS,
} from "@/lib/constants";
import { localizedMetadata } from "@/lib/metadata";
import { featuredItems, homeProjectIds } from "@/lib/site-data";

type HomePageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.home" });

  return localizedMetadata({
    path: "/",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <main id="main-content">
      <section className="relative isolate overflow-hidden pb-8 pt-12 sm:pb-12 sm:pt-20 lg:min-h-[43rem] lg:pt-24">
        <Image
          src={ICONS.heroDotPair}
          alt=""
          width={865}
          height={360}
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-80"
        />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 max-w-3xl">
            <Reveal direction="up" distance={20} delay={0}>
              <p className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.3em] text-accent">
                {t("hero.eyebrow")}
              </p>
            </Reveal>
            <Reveal direction="up" distance={30} delay={0.08}>
              <h1 className="font-display text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.98] tracking-[-0.04em] text-foreground">
                {t("hero.lineOne")} <span className="text-accent">{t("hero.accent")}</span>{" "}
                {t("hero.lineTwo")}
              </h1>
            </Reveal>
            <Reveal direction="up" distance={20} delay={0.16}>
              <p className="mt-7 max-w-2xl font-sans text-body leading-7 text-muted sm:text-body-lg">
                {t("hero.description")}
              </p>
            </Reveal>
            <Reveal direction="up" distance={20} delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center rounded-pill bg-accent px-8 font-sans font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {t("hero.primary")}
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-14 items-center gap-3 px-4 font-sans text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {t("hero.secondary")}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-112 lg:min-h-152 xl:min-h-160">
            <Reveal direction="up" distance={30} delay={0.12}>
              <p
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[clamp(8rem,21vw,18rem)] leading-none text-transparent [-webkit-text-stroke:1px_#1c4a42]"
              >
                KINTECH
              </p>
              <Image
                src={ILLUSTRATIONS.hero}
                alt={t("hero.imageAlt")}
                width={865}
                height={360}
                priority
                sizes="(max-width: 1024px) 88vw, 46vw"
                className="w-full h-auto object-contain object-center"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <StatsStrip className="border-t border-border/50" />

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
              className="inline-flex min-h-11 items-center rounded-pill border border-ink/30 px-6 font-sans text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-light"
            >
              {t("projects.showAll")}
            </Link>
          </div>
          <div className="mt-10">
            <ProjectGrid ids={homeProjectIds} />
          </div>
        </Container>
      </section>

      <section className="py-section-sm sm:py-section">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionTitle>{t("featured.title")}</SectionTitle>
              <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-muted">
                {t("featured.description")}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center rounded-pill border border-border px-6 font-sans text-sm text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {t("featured.showAll")}
            </Link>
          </div>

          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {featuredItems.map((item, index) => (
              <StaggerItem key={item.id}>
                <HoverLift>
                  <Link
                    href="/services"
                    aria-label={`${item.title}: ${t("featured.showAll")}`}
                    className="interactive-shine group block overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-accent focus-visible:border-accent"
                  >
                    <div className="relative aspect-[1.35] overflow-hidden">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="relative min-h-44 p-6">
                      <h3 className="font-display text-xl text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-xs font-sans text-sm leading-6 text-muted">
                        {t(`featured.items.${item.id}.description`)}
                      </p>
                      <span
                        className={`absolute bottom-5 right-5 grid size-10 place-items-center rounded-full border border-border transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background ${
                          index === 1 ? "bg-accent text-background" : "text-accent"
                        }`}
                      >
                        <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </Link>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <JourneySection />
      <AchievementsSection />
      <OurTeamMembers />
      <TestimonialsSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
