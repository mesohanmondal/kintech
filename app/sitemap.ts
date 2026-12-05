import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/metadata";
import { projectItems } from "@/lib/site-data";

const paths = [
  "",
  "/services",
  "/portfolio",
  "/about",
  "/contact",
  "/privacy",
  ...projectItems.map((project) => `/project/${project.id}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path === "/contact" ? 0.9 : 0.8,
  }));
}
