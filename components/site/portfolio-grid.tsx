"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { startTransition, useDeferredValue, useState } from "react";

import { ProjectCard } from "@/components/site/project-card";
import {
  portfolioCategories,
  portfolioProjectIds,
  selectProjects,
  type PortfolioCategory,
} from "@/lib/site-data";

const projects = selectProjects(portfolioProjectIds);

export function PortfolioGrid() {
  const t = useTranslations("Portfolio");
  const projectsT = useTranslations("Projects");
  const [category, setCategory] = useState<PortfolioCategory>("all");
  const reduceMotion = useReducedMotion();
  const deferredCategory = useDeferredValue(category);
  const filteredProjects = projects.filter(
    (project) =>
      deferredCategory === "all" || project.category === deferredCategory,
  );

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="flex flex-wrap gap-3"
      >
        {portfolioCategories.map((item) => {
          const selected = category === item;

          return (
            <m.button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => startTransition(() => setCategory(item))}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className={`min-h-11 rounded-pill border px-6 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                selected
                  ? "border-accent bg-accent text-background"
                  : "border-border bg-background text-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {t(`categories.${item}`)}
            </m.button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project) => (
            <m.div
              layout
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProjectCard
                project={project}
                title={project.title}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                category={projectsT(`categories.${project.category}` as any)}
              />
            </m.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 ? (
        <p className="py-20 text-center font-sans text-body text-muted">
          {t("empty")}
        </p>
      ) : null}
    </div>
  );
}
