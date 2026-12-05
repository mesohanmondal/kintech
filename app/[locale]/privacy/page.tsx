import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/motion-system";
import {
  InteriorHero,
  SectionTitle,
  SiteFooter,
} from "@/components/site/shared-sections";
import { Container } from "@/components/ui/container";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";

type PrivacyPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.privacy" });

  return localizedMetadata({
    path: "/privacy",
    title: t("title"),
    description: t("description"),
  });
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Privacy");
  const sections = ["information", "use", "retention", "contact"] as const;

  return (
    <main id="main-content">
      <InteriorHero
        ghost="Privacy"
        before={t("heroBefore")}
        accent={t("heroAccent")}
      />
      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container className="max-w-5xl">
          <SectionTitle className="text-ink">Privacy Policy</SectionTitle>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-3xl font-sans text-body leading-8 text-ink/70">
              {t("intro")}
            </p>
            <p className="mt-3 font-sans text-sm text-ink/60">{t("updated")}</p>
          </Reveal>
          <Stagger className="mt-12 grid gap-6" stagger={0.08}>
            {sections.map((section, index) => (
              <StaggerItem key={section} index={index}>
                <article className="interactive-shine rounded-card border border-ink/10 bg-white p-7 shadow-[0_12px_35px_rgba(6,23,21,0.08)] sm:p-9">
                  <h2 className="font-display text-2xl text-ink">{t(`${section}Title`)}</h2>
                  <p className="mt-4 font-sans text-body leading-8 text-ink/70">
                    {t(`${section}Body`)}
                  </p>
                </article>
              </StaggerItem>
            ))}
            <StaggerItem index={sections.length} distance={0}>
              <article
                id="disclaimer"
                className="interactive-shine scroll-mt-28 rounded-card border border-ink/10 bg-background p-7 text-foreground sm:p-9"
              >
                <h2 className="font-display text-2xl">{t("disclaimerTitle")}</h2>
                <p className="mt-4 font-sans text-body leading-8 text-muted">
                  {t("disclaimerBody")}
                </p>
              </article>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>
      <SiteFooter />
    </main>
  );
}
