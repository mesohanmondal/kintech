export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  challenge: string | null;
  solution: string | null;
  results: string[];
  thumbnail: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  completedAt?: string;
  featured: boolean;
  displayOrder: number;
}

export type ProjectCategory = "all" | "web" | "mobile" | "website" | "seo";
