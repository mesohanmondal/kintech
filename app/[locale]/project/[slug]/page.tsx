import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import {
  Float,
  MotionGraphic,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion/motion-system";
import {
  CtaSection,
  JourneySection,
  ProjectGrid,
  SectionTitle,
  SiteFooter,
  TestimonialsSection,
} from "@/components/site/shared-sections";
import { Container } from "@/components/ui/container";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";
import {
  ILLUSTRATIONS,
  TECH_IMAGES,
} from "@/lib/constants";
import {
  getProject,
  portfolioProjectIds,
  projectItems,
  type ProjectId,
} from "@/lib/site-data";

type ProjectPageProps = {
  params: Promise<{ locale: AppLocale; slug: string }>;
};

export function generateStaticParams() {
  return projectItems.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const metadata = await getTranslations({ locale, namespace: "Metadata.project" });
  const title = project.title;

  return localizedMetadata({
    path: `/project/${project.id}`,
    title: metadata("caseTitle", { project: title }),
    description: metadata("caseDescription", { project: title }),
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const t = await getTranslations("Project");
  const projects = await getTranslations("Projects");
  const title = project.title;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const category = projects(`categories.${project.category}` as any);
  const overviewStats = ["timeline", "services", "team", "rating"] as const;
  const relatedIds = projectItems
    .map((item) => item.id)
    .filter((id) => id !== project.id && portfolioProjectIds.includes(id as ProjectId))
    .slice(0, 2) as ProjectId[];

  return (
    <main id="main-content">
      <section className="relative isolate overflow-hidden py-16 sm:py-24 lg:py-28">
        <Container className="relative grid grid-cols-1 min-h-[30rem] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="relative z-10 min-w-0" direction="right">
            <p className="font-sans text-xs uppercase tracking-[0.28em] text-accent">
              {category}
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(1.85rem,9vw,3.5rem)] font-bold leading-tight tracking-[-0.04em] text-foreground sm:text-display">
              {title}
            </h1>
            <p className="mt-5 font-sans text-sm text-muted">
              {project.client ? `${t("hero.clientLabel")} · ${project.client}` : t("hero.clientLabel")}
              {project.completedAt ? ` · ${project.completedAt}` : ""}
            </p>
          </Reveal>
          <p
            aria-hidden="true"
            className="absolute right-0 top-1/2 -z-10 -translate-y-1/2 font-display text-[clamp(8rem,20vw,18rem)] text-transparent [-webkit-text-stroke:1px_#1c4a42]"
          >
            UI/UX
          </p>
          <Reveal className="relative min-h-[30rem]" direction="left" delay={0.08}>
            <MotionGraphic compact className="-right-10 -top-4 opacity-70" />
            <div className="interactive-shine group absolute inset-8 overflow-hidden rounded-card border border-border bg-surface shadow-card">
              <Image
                src={project.thumbnail}
                alt={`${title} project preview`}
                fill
                priority
                preload
                sizes="(max-width: 1024px) 82vw, 38vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
            <Float className="absolute -bottom-10 -right-4 w-40 drop-shadow-2xl sm:w-52" distance={8}>
              <Image
                src={ILLUSTRATIONS.project}
                alt=""
                width={230}
                height={345}
                className="h-auto w-full"
              />
            </Float>
          </Reveal>
        </Container>
      </section>

      <section className="py-section-sm sm:py-section">
        <Container>
          <SectionTitle>{t("overview.title")}</SectionTitle>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-3xl font-sans text-body leading-7 text-muted">
              {project.shortDescription ?? t("overview.dynamicDescription", { project: title })}
            </p>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
            {overviewStats.map((item, index) => (
              <StaggerItem key={item} index={index} className="border-l border-border pl-6">
                <strong className="font-display text-h2 text-foreground">
                  {t(`overview.stats.${item}.value`)}
                </strong>
                <p className="mt-2 font-sans text-sm text-muted">
                  {t(`overview.stats.${item}.label`)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <JourneySection
        title={t("process.title")}
        description={t("process.description")}
      />

      <section className="bg-light py-section-sm text-ink sm:py-section">
        <Container>
          <SectionTitle className="text-ink">{t("system.title")}</SectionTitle>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-ink/70">
              {t("system.description")}
            </p>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 lg:grid-cols-3" stagger={0.1}>
            <StaggerItem index={0} className="interactive-shine rounded-card bg-surface p-7 text-foreground">
              <p className="font-sans text-sm text-muted">{t("system.typography")}</p>
              <p className="mt-5 font-display text-4xl">{t("system.headingOne")}</p>
              <p className="mt-3 font-display text-2xl">{t("system.headingTwo")}</p>
              <p className="mt-3 font-sans text-body text-muted">{t("system.paragraph")}</p>
            </StaggerItem>
            <StaggerItem index={1} className="grid gap-6">
              <div className="rounded-card bg-surface p-7 text-foreground">
                <p className="font-sans text-sm text-muted">{t("system.primaryFont")}</p>
                <p className="mt-4 font-display text-3xl">Comfortaa</p>
              </div>
              <div className="rounded-card bg-surface p-7 text-foreground">
                <p className="font-sans text-sm text-muted">{t("system.secondaryFont")}</p>
                <p className="mt-4 font-sans text-3xl">Poppins</p>
              </div>
            </StaggerItem>
            <StaggerItem index={2} className="grid gap-6">
              <div className="rounded-card bg-surface p-7 text-foreground">
                <p className="font-sans text-sm text-muted">{t("system.color")}</p>
                <ul className="mt-5 grid gap-3 font-mono text-xs">
                  <li className="flex items-center gap-3">
                    <span className="size-10 rounded-full bg-background ring-1 ring-border" />
                    <span>Background · #0A1F1C</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="size-10 rounded-full bg-surface ring-1 ring-border" />
                    <span>Surface · #10302B</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="size-10 rounded-full bg-accent" />
                    <span>Accent · #C6FF3D</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-card bg-surface p-7">
                <p className="font-sans text-sm text-muted">{t("system.technology")}</p>
                <div className="mt-5 flex items-center gap-5">
                  {["html", "cpp", "javascript"].map((technology) => (
                    <Image
                      key={technology}
                      src={TECH_IMAGES[technology as keyof typeof TECH_IMAGES]}
                      alt={technology}
                      width={48}
                      height={48}
                      className="size-12 object-contain"
                    />
                  ))}
                </div>
              </div>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      <TestimonialsSection />

      <section className="py-section-sm sm:py-section">
        <Container>
          <SectionTitle>{t("related.title")}</SectionTitle>
          <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-muted">
            {t("related.description")}
          </p>
          <div className="mt-10">
            <ProjectGrid ids={relatedIds} />
          </div>
        </Container>
      </section>

      <CtaSection />
      <SiteFooter />
    </main>
  );
}
