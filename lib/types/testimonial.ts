export interface Testimonial {
  id: string;
  clientName: string;
  clientDesignation: string;
  company: string;
  clientAvatar: string;
  testimonialText: string;
  projectReference: string | null;
  rating: number | null;
  displayOrder: number;
  featured: boolean;
}
