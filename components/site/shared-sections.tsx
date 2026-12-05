import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import {
  Float,
  HoverLift,
  MotionGraphic,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion/motion-system";
import { WordReveal } from "@/components/motion/word-reveal";
import { ProjectCard } from "@/components/site/project-card";
import { TestimonialsCarousel } from "@/components/site/testimonials-carousel";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import {
  selectProjects,
  teamMembers,
  leadership,
  type ProjectId,
} from "@/lib/site-data";
import { companyStats } from "@/lib/site-data";
import { ICONS, ILLUSTRATIONS } from "@/lib/constants";

type SectionTitleProps = {
  children: ReactNode;
  className?: string;
};

export function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return (
    <Reveal direction="up" distance={20}>
      <h2
        className={`flex items-end gap-2 font-display text-h3 text-foreground sm:text-h2 ${className}`}
      >
        <span>{children}</span>
        <Image
          src={ICONS.dotGrid}
          alt=""
          width={28}
          height={23}
          className="motion-dots mb-1 h-auto w-6"
        />
      </h2>
    </Reveal>
  );
}

type InteriorHeroProps = {
  ghost: string;
  before: string;
  accent: string;
  after?: string;
};

export function InteriorHero({
  ghost,
  before,
  accent,
  after = "",
}: InteriorHeroProps) {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32 lg:py-40">
      <Container className="relative flex min-h-56 items-center justify-center">
        <MotionGraphic className="-right-40 top-1/2 -translate-y-1/2 opacity-70" />
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 whitespace-nowrap text-center font-display text-[clamp(5rem,15vw,13rem)] leading-none text-transparent [-webkit-text-stroke:1px_#1c4a42]"
        >
          {ghost}
        </p>
        <Image
          src={ICONS.dotGrid}
          alt=""
          width={40}
          height={32}
          className="motion-dots absolute left-[8%] top-3 rotate-[-18deg]"
        />
        <Image
          src={ICONS.dotGrid}
          alt=""
          width={40}
          height={32}
          className="motion-dots absolute bottom-0 right-[10%] rotate-12 [animation-delay:-1.5s]"
        />
        <h1 className="max-w-4xl text-center font-display text-h1 leading-tight text-foreground sm:text-display">
          <WordReveal
            delay={80}
            segments={[
              { text: before },
              { text: accent, className: "text-accent" },
              { text: after },
            ]}
          />
        </h1>
      </Container>
    </section>
  );
}

export async function StatsStrip({ className = "" }: { className?: string }) {
  const stats = companyStats;

  return (
      <section aria-label="KinTech at a glance" className={`relative px-6 sm:px-8 lg:px-20 py-14 sm:py-20 ${className}`}>
      <Image
        src={ICONS.dotGrid}
        alt=""
        width={28}
        height={23}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 lg:left-[4rem] lg:top-1/2 lg:-translate-y-1/2"
      />
      
      <Container>
        <Stagger
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
          stagger={0.1}
        >
          {[...stats].sort((a, b) => a.displayOrder - b.displayOrder).map((item, index) => (
            <StaggerItem key={item.id} index={index}>
              <div className="group flex items-center gap-6">
                <strong className="font-display text-h2 text-foreground transition-colors group-hover:text-accent">
                  {item.value}
                </strong>
                <span className="font-sans text-sm leading-5 text-muted">
                  {item.label.split("\n").map((part, i) => (
                    <span key={i} className="block">
                      {part}
                    </span>
                  ))}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
      <Image
        src={ICONS.dotGrid}
        alt=""
        width={28}
        height={23}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 lg:right-[4rem] lg:top-1/2 lg:-translate-y-1/2"
      />
    </section>
  );
}

export async function ProjectGrid({
  ids,
}: {
  ids: readonly ProjectId[];
}) {
  const t = await getTranslations("Projects");
  const projects = selectProjects(ids);

  return (
    <Stagger className="grid gap-6 md:grid-cols-2" stagger={0.1}>
      {projects.map((project, index) => (
        <StaggerItem key={project.id} index={index}>
          <HoverLift>
            <ProjectCard
              project={project}
              title={project.title}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              category={t(`categories.${project.category}` as any)}
            />
          </HoverLift>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export async function JourneySection({
  title,
  description,
}: {
  title?: string;
  description?: string;
} = {}) {
  const t = await getTranslations("Common.journey");
  const steps = ["discover", "define", "create", "deliver"] as const;

  return (
    <section className="relative overflow-hidden py-section-sm sm:py-section">
      <Container>
        <SectionTitle>{title ?? t("title")}</SectionTitle>
        <Reveal delay={0.08} distance={18}>
          <p className="mt-5 max-w-2xl font-sans text-body leading-7 text-muted">
            {description ?? t("description")}
          </p>
        </Reveal>

        <Stagger className="relative mt-16 lg:min-h-84" stagger={0.14}>
          <Image
            src={ICONS.journeyConnectors}
            alt=""
            width={829}
            height={334}
            className="absolute left-1/2 top-0 hidden h-auto w-[70%] -translate-x-1/2 opacity-60 lg:block"
          />
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {steps.map((step, index) => (
              <li
                key={step}
                className={`${
                  index % 2 === 1 ? "lg:mt-40" : ""
                }`}
              >
                <StaggerItem index={index} className="relative border-l border-accent pl-14">
                  <span className="absolute left-3 top-0 font-display text-2xl text-accent">
                    {index + 1}
                  </span>
                  <span className="absolute -left-1 top-0 size-2 rounded-full bg-accent shadow-[0_0_14px_rgba(198,255,61,0.6)]" />
                  <span className="absolute -left-1 bottom-0 size-2 rounded-full bg-accent" />
                  <h3 className="font-display text-xl text-foreground">
                    {t(`steps.${step}.title`)}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-6 text-muted">
                    {t(`steps.${step}.description`)}
                  </p>
                </StaggerItem>
              </li>
            ))}
          </ol>
        </Stagger>
      </Container>
    </section>
  );
}

export async function AchievementsSection() {
  const t = await getTranslations("Common.achievements");
  const items = ["agency", "innovation", "satisfaction", "growth"] as const;

  return (
    <section className="pb-section-sm sm:pb-section">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal direction="right">
            <SectionTitle>{t("title")}</SectionTitle>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 font-display text-[clamp(5rem,11vw,9rem)] leading-none text-accent">
              <span>20</span>
              <Image
                src={ICONS.dotGrid}
                alt=""
                width={56}
                height={45}
                className="motion-dots w-12"
              />
              <span className="ml-16 sm:ml-32">25</span>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.1}>
            <p className="max-w-xl font-sans text-body leading-7 text-muted">
              {t("description")}
            </p>
            <Stagger className="mt-10">
              <ol className="grid gap-5">
                {items.map((item, index) => (
                  <li key={item}>
                    <StaggerItem index={index} className="group flex items-center gap-5 rounded-card border border-transparent p-2 transition-colors hover:border-border hover:bg-surface/40">
                      <span className="grid size-10 shrink-0 place-items-center border border-accent font-display text-accent transition-colors group-hover:bg-accent group-hover:text-background">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg text-foreground">
                          {t(`items.${item}.title`)}
                        </h3>
                        {index === 0 ? (
                          <p className="mt-1 font-sans text-sm text-muted">
                            {t(`items.${item}.description`)}
                          </p>
                        ) : null}
                      </div>
                    </StaggerItem>
                  </li>
                ))}
              </ol>
            </Stagger>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export async function TeamSection() {
  const t = await getTranslations("Common.team");

  return (
    <section id="team" className="relative isolate scroll-mt-20 overflow-hidden bg-light py-section-sm text-ink sm:py-section">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 -z-10 font-display text-[clamp(7rem,20vw,18rem)] leading-none text-transparent opacity-30 [-webkit-text-stroke:1px_#9db5af]"
      >
        TEAM
      </p>
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-ink/55">
              {t("eyebrow")}
            </p>
            <SectionTitle className="mt-4 text-ink">{t("title")}</SectionTitle>
          </div>
          <Reveal direction="left" delay={0.08}>
            <p className="max-w-xl font-sans text-body leading-7 text-ink/65 lg:justify-self-end">
              {t("description")}
            </p>
          </Reveal>
        </div>
        <Stagger className="mt-16 grid gap-8 md:gap-10 lg:gap-12 lg:grid-cols-2" stagger={0.1}>
          {[...teamMembers]
            .sort((a, b) => a.displayOrder - b.displayOrder)
            .map((member, index) => {
              const isBig = index % 2 === 0;
              return (
                <StaggerItem key={member.id} index={index}>
                  <article
                    className={`group relative overflow-hidden rounded-[2.25rem] border border-ink/10 bg-background shadow-[0_24px_70px_rgba(6,23,21,0.14)] transition-[translate,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_32px_96px_rgba(6,23,21,0.24)] ${isBig ? "border-accent/50" : ""} min-h-[600px] sm:min-h-[680px] lg:min-h-[720px] flex flex-col`}
                  >
                    <div
                      className={`relative overflow-hidden ${isBig ? "lg:h-[420px] md:lg:h-[480px]" : "lg:h-[340px] md:lg:h-[400px]"}`}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={900}
                        height={900}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        priority={index === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div
                        className="absolute inset-0 bg-[linear-gradient(135deg,rgba(198,255,61,0.16),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <span className="absolute left-6 top-6 grid size-11 place-items-center rounded-full border border-accent/80 bg-background/75 font-display text-xs font-semibold text-accent shadow-sm backdrop-blur">
                        0{index + 1}
                      </span>
                      {isBig && (
                        <span className="absolute right-6 top-6 size-3 rounded-full bg-accent shadow-[0_0_24px_rgba(198,255,61,0.9)]" />
                      )}
                    </div>
                    <div className="mt-6 px-4 lg:px-6 flex-1 flex flex-col">
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                        {member.designation}
                      </p>
                      <h3 className={`mt-2 font-display text-foreground ${isBig ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>
                        {member.name}
                      </h3>
                      <div className="mt-4 flex h-1 items-center gap-2">
                        <div className={`h-px flex-1 ${isBig ? "bg-accent" : "bg-accent/40"}`} />
                        <span className={`size-1.5 rounded-full ${isBig ? "bg-accent" : "bg-accent/60"}`} />
                        <div className={`h-px flex-1 ${isBig ? "bg-accent" : "bg-accent/40"}`} />
                      </div>
                      <div className="mt-6 mt-auto flex flex-wrap gap-3 opacity-0 translate-y-2 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        {member.socialLinks.linkedin && (
                          <Link
                            href={member.socialLinks.linkedin}
                            className="size-10 rounded-full border border-ink/10 bg-background flex items-center justify-center text-ink hover:bg-accent hover:text-background transition-colors"
                            aria-label={`LinkedIn of ${member.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            in
                          </Link>
                        )}
                        {member.socialLinks.github && (
                          <Link
                            href={member.socialLinks.github}
                            className="size-10 rounded-full border border-ink/10 bg-background flex items-center justify-center text-ink hover:bg-accent hover:text-background transition-colors"
                            aria-label={`GitHub of ${member.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.42 4.99-0.48 3.392.98 3.176c.84-.497 1.23.16 1.23.16 1.195.339 1.92.664 2.273.868.65-.556 1.35-.944 2.106-.72.7-.125 1.485-.176 2.29-.176 1.275.018 2.43.885 2.43 1.995 0 1.214.682 2.266 1.78 2.842 2.19 1.544 5.825 1.46 5.825 1.46 1.066 1.323 1.842 1.48 2.16.772.12-.635.5-1.064.613-1.31-2.57-.32-5.28-1.29-5.28-1.29-.44-1.118-1.07-1.412-1.63-1.73-.12-.043-.26-.21-.44-.52.13-.255.2-.513.33-.77.02-.15.08-.318.12-.52-.18-.54-.43-.92-.73-1.13-2.73-.39-5.6-1.37-5.6-1.37-1.55-.31-2.16-1.47-2.16-1.47-1.42-.97-.44-2.44.1-2.58.48-.54 1.02-.81 1.66-.97 0 1.36-.56 2.12-1.28 2.72-1.24-.05-.56-.67-.98-1.22-.98-.42 0-.78.22-1.05.61-.12.16-.2.31-.27.47-.13.1-.26.16-.42.18-.5.15-.92.39-1.44.58-.12.04-.25.07-.38.11-.26-.02-.52-.14-.78-.29-.26-.02-.52-.14-.78-.29-.58-.11-.96-.27-1.28-.42-.12-.04-.25-.07-.38-.11-.31-.02-.63-.04-.94-.06-.31-.02-.63-.04-.94-.06-.46-.01-.92-.02-1.38-.04-.12-.01-.24-.02-.36-.03-.61-.03-1.22-.06-1.84-.06-.61 0-1.22.03-1.84.06-.12.01-.24.02-.36.03-.46.01-.92.02-1.38.04-.31.02-.63.04-.94.06-.31.02-.63.04-.94.06-.46.01-.92.02-1.38.04-.12.01-.24.02-.36.03-.61-.03-1.22-.06-1.84-.06-.61 0-1.22.03-1.84.06-.12.01-.24.02-.36.03-.46.01-.92.02-1.38.04-.31.02-.63.04-.94.06z" />
                            </svg>
                          </Link>
                        )}
                        {member.socialLinks.twitter && (
                          <Link
                            href={member.socialLinks.twitter}
                            className="size-10 rounded-full border border-ink/10 bg-background flex items-center justify-center text-ink hover:bg-accent hover:text-background transition-colors"
                            aria-label={`Twitter/X of ${member.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                          </Link>
                        )}
                        {member.socialLinks.website && (
                          <Link
                            href={member.socialLinks.website}
                            className="size-10 rounded-full border border-ink/10 bg-background flex items-center justify-center text-ink hover:bg-accent hover:text-background transition-colors"
                            aria-label={`Website of ${member.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a2.829 2.829 0 1 0-4-4l-7 7 2 2" />
                              <circle cx="12" cy="10" r="2" />
                            </svg>
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
        </Stagger>
      </Container>
    </section>
  );
}

export async function TestimonialsSection() {
  const t = await getTranslations("Common.testimonials");

  return (
    <section className="overflow-hidden py-section-sm sm:py-section">
      <Container>
        <SectionTitle>{t("title")}</SectionTitle>
        <TestimonialsCarousel />
      </Container>
    </section>
  );
}

export async function CtaSection() {
  const t = await getTranslations("Common.cta");

  return (
    <section className="relative overflow-hidden py-section-sm sm:py-section">
      <Container>
        <div className="relative min-h-128 overflow-hidden rounded-card border border-border bg-surface px-7 py-12 sm:px-12 lg:flex lg:items-center lg:px-20">
          <MotionGraphic className="-left-40 -top-40 opacity-40" />
          <Reveal className="relative z-10 max-w-xl" direction="right">
            <h2 className="font-display text-[clamp(2.75rem,8vw,4rem)] leading-tight text-foreground">
              {t("lineOne")}
              <br />
              {t("lineTwo")}
              <br />
              <span className="text-accent">{t("accent")}</span>
            </h2>
            <p className="mt-6 max-w-lg font-sans text-body leading-7 text-muted">
              {t("description")}
            </p>
            <Link
              href="/contact"
              className="pressable group mt-8 inline-flex min-h-14 items-center gap-4 rounded-pill bg-accent px-7 font-sans font-medium text-background hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t("submit")}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
          <Float
            className="absolute inset-y-0 right-0 flex items-center justify-center opacity-45 sm:opacity-100 lg:static lg:mt-0 lg:mb-0 lg:ml-8 lg:mr-0 lg:h-full"
            distance={0}
            duration={6.5}
          >
            <Image
              src={ILLUSTRATIONS.cta}
              alt=""
              width={420}
              height={630}
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="h-auto w-full max-h-[60vh] sm:w-72 sm:h-auto lg:w-[30rem] lg:h-auto"
            />
          </Float>
        </div>
      </Container>
    </section>
  );
}

export async function FounderSection() {
  const t = await getTranslations("Common.founder");
  const founder = leadership.find((person) => person.featured) ?? leadership[0];
  const principles = ["clarity", "craft", "momentum"] as const;

  return (
    <section id="founder" className="surface-grid relative isolate scroll-mt-20 overflow-hidden border-y border-border/70 py-section-sm sm:py-section">
      <MotionGraphic className="-left-44 top-1/2 -translate-y-1/2 opacity-45" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <Reveal direction="right" className="relative isolate mx-auto w-full max-w-md">
            <MotionGraphic compact className="-bottom-16 -right-16 opacity-60" />
            <div className="interactive-shine group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-accent/35 bg-surface shadow-[0_35px_100px_rgba(0,0,0,0.35)]">
              <Image
                src={founder?.image ?? ""}
                alt={t("imageAlt")}
                fill
                sizes="(max-width: 1024px) 90vw, 36vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-accent/10" />
              <span className="absolute left-6 top-6 rounded-pill border border-accent/50 bg-background/65 px-4 py-2 font-sans text-xs uppercase tracking-[0.22em] text-accent backdrop-blur-md">
                {t("label")}
              </span>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                  {founder ? (
                    <>
                      <p className="font-display text-3xl text-foreground">{founder.name}</p>
                      <p className="mt-2 font-sans text-sm text-accent">{founder.designation}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-display text-3xl text-foreground">{t("name")}</p>
                      <p className="mt-2 font-sans text-sm text-accent">{t("role")}</p>
                    </>
                  )}
                </div>
            </div>
          </Reveal>

          <div>
            <Reveal direction="left">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                {t("eyebrow")}
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-h3 leading-tight text-foreground sm:text-h2">
                {t("titleBefore")} <span className="text-accent">{t("titleAccent")}</span>
              </h2>
              <blockquote className="mt-7 border-l border-accent pl-6 font-sans text-body-lg leading-8 text-muted">
                “{t("quote")}”
              </blockquote>
            </Reveal>

            <Stagger className="mt-9 grid gap-4 sm:grid-cols-2" stagger={0.12}>
              <StaggerItem index={0}>
                <article className="interactive-shine h-full rounded-card border border-border bg-surface/75 p-6 backdrop-blur-sm">
                  <p className="font-sans text-xs uppercase tracking-[0.22em] text-accent">01 · {t("missionLabel")}</p>
                  <h3 className="mt-4 font-display text-xl text-foreground">{t("missionTitle")}</h3>
                  <p className="mt-3 font-sans text-sm leading-6 text-muted">{t("missionBody")}</p>
                </article>
              </StaggerItem>
              <StaggerItem index={1}>
                <article className="interactive-shine h-full rounded-card border border-border bg-surface/75 p-6 backdrop-blur-sm">
                  <p className="font-sans text-xs uppercase tracking-[0.22em] text-accent">02 · {t("visionLabel")}</p>
                  <h3 className="mt-4 font-display text-xl text-foreground">{t("visionTitle")}</h3>
                  <p className="mt-3 font-sans text-sm leading-6 text-muted">{t("visionBody")}</p>
                </article>
              </StaggerItem>
            </Stagger>

            <div className="mt-7 flex flex-wrap gap-3">
              {principles.map((principle) => (
                <span
                  key={principle}
                  className="rounded-pill border border-border bg-background/60 px-4 py-2 font-sans text-xs text-muted"
                >
                  {t(`principles.${principle}`)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function SiteFooter() {
  const t = await getTranslations("Common.footer");
  const services = ["development", "design", "marketing", "brand"] as const;
  const company = ["about", "privacy", "portfolio"] as const;

  return (
    <>
      <FounderSection />
      <footer className="border-t border-dashed border-border py-12 sm:py-16">
        <Container>
          <Stagger className="grid gap-12 lg:grid-cols-[1.7fr_0.7fr_0.7fr]" stagger={0.1}>
          <StaggerItem index={0}>
            <Link href="/" aria-label={t("homeLabel")} className="inline-block">
              <span className="flex items-center gap-3">
                <Image
                  src="/icon.png"
                  alt=""
                  width={48}
                  height={48}
                  className="size-12"
                />
                <span className="font-display text-3xl font-bold text-accent">
                  &quot;KinTech&quot;
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-2xl font-sans text-sm leading-6 text-muted">
                {t("description")}
            </p>
            <address className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-sans text-sm not-italic text-foreground">
                <a href="mailto:hello@kintech.agency" className="link-underline hover:text-accent">
                  hello@kintech.agency
                </a>
                <span>{t("location")}</span>
            </address>
          </StaggerItem>

          <StaggerItem index={1}>
            <h2 className="font-display text-xl text-foreground">{t("servicesTitle")}</h2>
            <ul className="mt-6 grid gap-4 font-sans text-sm text-muted">
              {services.map((service) => (
                <li key={service}>
                  <Link href="/services" className="link-underline hover:text-accent">
                    {t(`services.${service}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem index={2}>
            <h2 className="font-display text-xl text-foreground">{t("companyTitle")}</h2>
            <ul className="mt-6 grid gap-4 font-sans text-sm text-muted">
              {company.map((item) => (
                <li key={item}>
                  <Link
                    href={
                      item === "about"
                        ? "/about"
                        : item === "portfolio"
                          ? "/portfolio"
                          : "/privacy"
                    }
                    className="link-underline hover:text-accent"
                  >
                    {t(`company.${item}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>
          </Stagger>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-dashed border-border pt-6 font-sans text-xs text-muted">
          <span className="flex gap-4">
            <Link href="/privacy" className="link-underline hover:text-accent">
              {t("privacyLabel")}
            </Link>
            <Link href="/privacy#disclaimer" className="link-underline hover:text-accent">
              {t("disclaimerLabel")}
            </Link>
          </span>
          <span>{t("copyright")}</span>
        </div>
        </Container>
      </footer>
    </>
  );
}
