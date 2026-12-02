export interface SocialLinks {
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  slug: string;
  designation: string;
  department: string;
  image: string;
  thumbnail?: string;
  shortBio: string;
  fullBio: string | null;
  expertise: string[];
  socialLinks: SocialLinks;
  featured: boolean;
  displayOrder: number;
  portfolioUrl?: string;
}

export type LeadershipMember = TeamMember;
