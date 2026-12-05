import type { Project } from "@/lib/types";
import { projects } from "./projects";

const homeFeaturedOrder = [
  "nova-architecture",
  "flowly-workspace",
  "social-loop",
  "streamline-live",
];

export const featuredProjects: readonly Project[] = homeFeaturedOrder
  .map((id) => projects.find((p) => p.id === id))
  .filter((project): project is Project => project !== undefined);
