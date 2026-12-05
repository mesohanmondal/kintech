import Image from "next/image";

import { Link } from "@/i18n/navigation";
import type { ProjectItem } from "@/lib/site-data";

type ProjectCardProps = {
  project: ProjectItem;
  title: string;
  category: string;
};

export function ProjectCard({ project, title, category }: ProjectCardProps) {
  return (
    <Link
      href={`/project/${project.id}`}
      aria-label={`${title}: ${category}`}
      className="interactive-shine group relative block min-h-64 overflow-hidden rounded-card border border-border/70 bg-surface shadow-[0_18px_55px_rgba(0,0,0,0.2)] transition-[border-color,box-shadow] duration-500 ease-out hover:border-accent/70 hover:shadow-[0_26px_80px_rgba(0,0,0,0.3)] focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:min-h-72"
    >
      <Image
        src={project.thumbnail}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.02]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-45" />
      <span className="absolute inset-x-3 bottom-3 flex min-h-16 items-center justify-between gap-4 rounded-[1.15rem] border border-border/70 bg-background/90 px-5 backdrop-blur-xl transition-[background-color,border-color,translate] duration-500 ease-out group-hover:-translate-y-1 group-hover:border-accent group-hover:bg-accent group-focus-visible:border-accent">
        <span>
          <span className="block font-display text-base text-foreground transition-colors duration-500 group-hover:text-background sm:text-lg">
            {title}
          </span>
          {project.client ? (
            <span className="block font-sans text-xs text-muted transition-colors duration-500 group-hover:text-background/75">
              {category} · {project.client} · {project.completedAt}
            </span>
          ) : (
            <span className="block font-sans text-xs text-muted transition-colors duration-500 group-hover:text-background/75">
              {category}
            </span>
          )}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0 text-accent transition-[color,translate] duration-500 ease-out group-hover:translate-x-1 group-hover:text-background"
          fill="none"
        >
          <path
            d="M5 12h14m-5-5 5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
