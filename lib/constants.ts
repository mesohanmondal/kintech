export const PROJECT_IMAGES = {
  "nova-architecture": "/assets/projects/project-thumb-01.webp",
  "flowly-workspace": "/assets/projects/project-thumb-02.webp",
  "social-loop": "/assets/projects/project-thumb-03.webp",
  "streamline-live": "/assets/projects/project-thumb-04.webp",
  "courtside-collect": "/assets/projects/project-thumb-05.webp",
  "orbit-commerce": "/assets/projects/project-thumb-06.webp",
  "canvas-studio": "/assets/projects/project-thumb-07.webp",
  "aurum-market": "/assets/projects/project-thumb-08.webp",
  "vision-xr": "/assets/projects/project-thumb-09.webp",
  "pulse-mobile": "/assets/projects/project-thumb-10.webp",
  "securely": "/assets/projects/project-thumb-11.webp",
} as const;

export const PROJECT_DATA = [
  {
    id: "nova-architecture",
    image: PROJECT_IMAGES["nova-architecture"],
    category: "web",
    client: "Nova Tech",
    year: "2025",
    description: "Scalable frontend foundation and design system for a growing product suite.",
  },
  {
    id: "flowly-workspace",
    image: PROJECT_IMAGES["flowly-workspace"],
    category: "web",
    client: "Flowly",
    year: "2025",
    description: "Collaborative team workspace with real-time task and file management.",
  },
  {
    id: "social-loop",
    image: PROJECT_IMAGES["social-loop"],
    category: "mobile",
    client: "Loop",
    year: "2025",
    description: "Mobile-first social product built around real customer behavior.",
  },
  {
    id: "streamline-live",
    image: PROJECT_IMAGES["streamline-live"],
    category: "mobile",
    client: "Streamline",
    year: "2024",
    description: "Live streaming app with fast, accessible video playback and chat.",
  },
  {
    id: "courtside-collect",
    image: PROJECT_IMAGES["courtside-collect"],
    category: "web",
    client: "Courtside",
    year: "2024",
    description: "E-commerce platform for collectibles with optimized checkout flow.",
  },
  {
    id: "orbit-commerce",
    image: PROJECT_IMAGES["orbit-commerce"],
    category: "web",
    client: "Orbit",
    year: "2025",
    description: "Headless commerce storefront with performance-first architecture.",
  },
  {
    id: "canvas-studio",
    image: PROJECT_IMAGES["canvas-studio"],
    category: "website",
    client: "Canvas",
    year: "2024",
    description: "Brand website and content system for a creative studio.",
  },
  {
    id: "aurum-market",
    image: PROJECT_IMAGES["aurum-market"],
    category: "web",
    client: "Aurum",
    year: "2025",
    description: "Conversion-focused marketplace with clear mobile experience.",
  },
  {
    id: "vision-xr",
    image: PROJECT_IMAGES["vision-xr"],
    category: "website",
    client: "Vision XR",
    year: "2024",
    description: "Immersive XR product showcase website.",
  },
  {
    id: "pulse-mobile",
    image: PROJECT_IMAGES["pulse-mobile"],
    category: "mobile",
    client: "Pulse",
    year: "2025",
    description: "Health tracking mobile app with calm, approachable interface.",
  },
  {
    id: "securely",
    image: PROJECT_IMAGES["securely"],
    category: "seo",
    client: "Securely",
    year: "2024",
    description: "Security-focused growth site with SEO foundations and analytics.",
  },
] as const;

export type ProjectData = (typeof PROJECT_DATA)[number];
export type ProjectId = ProjectData["id"];

export const TEAM_MEMBERS = [
  {
    id: "Khadija",
    name: "Sarah Kim",
    role: "UI/UX Designer",
    image: "/assets/people/khadiza.png",
  },
  {
    id: "david",
    name: "Sohan",
    role: "Full Stack Developer",
    image: "/assets/people/sohan_mondal.png",
  },
  {
    id: "tanjir-hassan",
    name: "Tanjir Hassan",
    role: "SEO Marketing",
    image: "/assets/people/Tanjir_Hassan.jpeg",
  },
  {
    id: "alex",
    name: "Alex Rivera",
    role: "Brand Strategy",
    image: "/assets/people/team-alex-rivera.webp",
  },
] as const;

export type TeamMember = (typeof TEAM_MEMBERS)[number];

export const TESTIMONIAL_AVATARS: { id: string; image: string }[] = Array.from(
  { length: 9 },
  (_, index) => ({
    id: `testimonial-${index + 1}`,
    image: `/assets/people/testimonial-avatar-${String(index + 1).padStart(2, "0")}.webp`,
  }),
);

export type TestimonialAvatar = (typeof TESTIMONIAL_AVATARS)[number];

export const HOME_FEATURED_IMAGES = {
  "product-design": "/assets/projects/home-featured-01.webp",
  "brand-experience": "/assets/projects/home-featured-02.webp",
  "mobile-products": "/assets/projects/home-featured-03.webp",
  "conversion-platforms": "/assets/projects/home-featured-04.webp",
  "digital-systems": "/assets/projects/home-featured-05.webp",
  "growth-websites": "/assets/projects/home-featured-06.webp",
} as const;

export const ICONS = {
  ratingStar: "/assets/icons/icon-rating-star.svg",
  google: "/assets/icons/icon-google.png",
  dotGrid: "/assets/icons/decor-dot-grid-3x3.svg",
  heroDotPair: "/assets/icons/decor-hero-dot-pair.svg",
  journeyConnectors: "/assets/icons/decor-journey-connectors.svg",
  serviceBrowser: "/assets/icons/icon-service-browser.svg",
  serviceCardActiveBg: "/assets/icons/decor-service-card-active-bg.svg",
  confettiLeft: "/assets/icons/404-confetti-left.svg",
  confettiRight: "/assets/icons/404-confetti-right.svg",
  numerals: "/assets/icons/404-numerals.svg",
  groundShadow: "/assets/icons/404-ground-shadow.svg",
  titleBracket: "/assets/icons/decor-title-bracket.svg",
  contactCross: "/assets/icons/decor-contact-cross.svg",
} as const;

export const ILLUSTRATIONS = {
  hero: "/assets/illustrations/mascot-pose-hero-ca798159.webp",
  cta: "/assets/illustrations/mascot-pose-cta-d3ef0b71.webp",
  project: "/assets/illustrations/mascot-pose-project-a7b7bca3.webp",
  "404": "/assets/illustrations/mascot-pose-404-224c93ed.webp",
} as const;

export const TECH_IMAGES = {
  html: "/assets/tech/html.png",
  cpp: "/assets/tech/cpp.png",
  javascript: "/assets/tech/javascript.png",
} as const;

export const PORTFOLIO_CATEGORIES = [
  "all",
  "web",
  "mobile",
  "website",
  "seo",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];
