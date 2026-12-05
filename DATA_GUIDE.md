# Data Replacement Guide — Kintech Agency Portfolio

This document explains how to replace placeholder content throughout the Kintech website by editing centralized data files inside `lib/data/`. You should not need to modify React components to change company information.

## Import Architecture

All data is re-exported through `lib/site-data.ts`:

```ts
import {
  companyInfo,
  companyStats,
  companyValues,
  leadership,
  teamMembers,
  featuredProjects,
  projects,
  projectCategories,
  testimonials,
  services,
  mainNavigation,
  footerNavigation,
} from "@/lib/site-data";
```

Individual modules can also be imported directly:

```ts
import { companyInfo } from "@/lib/data/company";
import { leadership, teamMembers } from "@/lib/data/team";
import { services } from "@/lib/data/services";
import { projects, featuredProjects, projectCategories } from "@/lib/data/projects";
import { testimonials } from "@/lib/data/testimonials";
import { mainNavigation, footerNavigation } from "@/lib/data/navigation";
```

---

## A. Where to change company information

**File:** `lib/data/company/company-info.ts`

Edit the `companyInfo` object:

```ts
export const companyInfo = {
  name: "REPLACE_WITH_COMPANY_NAME",              // e.g. "Kintech Agency"
  legalName: null,                                 // e.g. "Kintech Agency LLC"
  tagline: "REPLACE_WITH_TAGLINE",                 // Short marketing tagline
  description: "REPLACE_WITH_DESCRIPTION",         // One-line description
  fullDescription: null,                           // Longer about-us text
  foundedYear: null,                               // e.g. 2020
  email: "REPLACE_WITH_OFFICIAL_EMAIL",            // e.g. "hello@kintech.agency"
  phone: null,                                     // e.g. "+1 (555) 000-0000"
  website: null,                                   // e.g. "https://kintech.agency"
  location: null,                                  // e.g. "Remote-first studio"
  logo: "/assets/icons/kintech-logo.svg",
  brandMark: "/assets/icons/kintech-brand-mark.png",
  mission: null,
  vision: null,
  coreValues: [],
} as const;
```

This data is used in:
- Site header logo and company name (`components/site/site-header.tsx`)
- Footer company name, email, and location (`components/site/shared-sections.tsx`)
- Contact page email and location (`app/[locale]/contact/page.tsx`)
- Contact form mailto recipient (`components/site/contact-form.tsx`)

---

## B. Where to change leadership information

**File:** `lib/data/team/leadership.ts`

Each leader record has this shape:

```ts
{
  id: "ceo",
  name: "REPLACE_WITH_CEO_NAME",
  slug: "ceo",
  designation: "REPLACE_WITH_CEO_DESIGNATION",
  department: "Executive",
  image: "/assets/people/team_members/ceo.webp",
  shortBio: "REPLACE_WITH_CEO_SHORT_BIO",
  fullBio: null,
  expertise: [],
  socialLinks: {},
  featured: true,
  displayOrder: 1,
}
```

To replace a specific leader:

| Field | What to change |
|-------|---------------|
| `name` | Replace `REPLACE_WITH_CEO_NAME` with the person's actual name |
| `image` | Replace `/assets/people/team_members/ceo.webp` with your image path |
| `designation` | Replace `REPLACE_WITH_CEO_DESIGNATION` with "CEO", "Managing Director", etc. |
| `shortBio` | Replace `REPLACE_WITH_CEO_SHORT_BIO` with a short biography |
| `socialLinks` | Add LinkedIn, GitHub, Twitter, or website URLs |
| `department` | Department name (e.g. "Executive", "Engineering") |
| `featured` | Set to `true` to show in featured sections |
| `displayOrder` | Controls display order (lower = first) |

Existing placeholder records: `ceo`, `coo`, `cto`. Add more records following the same pattern. Do not mix leadership records with regular team members — they live in separate files.

---

## C. Where to add/remove team members

**File:** `lib/data/team/team-members.ts`

To add a new team member, append an object to the `teamMembers` array:

```ts
{
  id: "new-member",
  name: "REPLACE_WITH_NAME",
  slug: "new-member-slug",
  designation: "REPLACE_WITH_DESIGNATION",
  department: "REPLACE_WITH_DEPARTMENT",
  image: "/assets/people/team-new-member.webp",
  thumbnail: undefined,
  shortBio: "REPLACE_WITH_BIO",
  fullBio: null,
  expertise: [],
  socialLinks: {},
  featured: false,
  displayOrder: 5,
},
```

To remove a member, delete their object from the array.

**Image placement:** Place profile images in `public/assets/people/team_members/` and reference them by path in the `image` field. Existing images are preserved at:
- `/assets/people/team-sarah-kim.webp`
- `/assets/people/team-david-chen.webp`
- `/assets/people/team-maya-patel.webp`
- `/assets/people/team-alex-rivera.webp`

Real assets also exist in `public/assets/people/team_members/` but are not currently referenced by code.

---

## D. Where to add/remove projects

**Files:** `lib/data/projects/projects.ts`, `lib/data/projects/featured-projects.ts`

### Add a project

Append an object to the `projects` array in `projects.ts`:

```ts
{
  id: "unique-slug",
  slug: "unique-slug",
  title: "Project Title",
  client: "Client Name",
  category: "web",
  shortDescription: "Short description.",
  description: "Full project description.",
  challenge: null,
  solution: null,
  results: [],
  thumbnail: "/assets/projects/project-thumb-XX.webp",
  coverImage: "/assets/projects/project-thumb-XX.webp",
  gallery: ["/assets/projects/project-thumb-XX.webp"],
  technologies: [],
  completedAt: "2025",
  featured: false,
  displayOrder: 12,
},
```

**Unique slugs:** Each project `id` and `slug` must be unique. The `slug` is used in the URL (`/project/<slug>`).

**Images:** Place images in `public/assets/projects/`. Use predictable naming:
- `project-thumb-XX.webp` — thumbnail
- `project-XX-cover.webp` — cover image
- `project-XX-gallery-01.webp` — gallery images

### Feature a project

Set `featured: true` on a project record. Featured projects are available via the `featuredProjects` export.

### Set project categories

Use one of: `"web"`, `"mobile"`, `"website"`, `"seo"`. These map to filter labels defined in `messages/en.json` under `Portfolio.categories`.

### Remove a project

Delete the project object from the `projects` array. Also remove its ID from `homeProjectIds`, `serviceProjectIds`, or `portfolioProjectIds` in `lib/site-data.ts` if referenced there.

---

## E. Where to update testimonials

**File:** `lib/data/testimonials/testimonials.ts`

To add or edit a testimonial:

```ts
{
  id: "testimonial-10",
  clientName: "REPLACE_WITH_CLIENT_NAME",
  clientDesignation: "REPLACE_WITH_CLIENT_DESIGNATION",
  company: "REPLACE_WITH_CLIENT_COMPANY",
  clientAvatar: "/assets/people/testimonial-avatar-XX.webp",
  testimonialText: "REPLACE_WITH_TESTIMONIAL_TEXT",
  projectReference: null,
  rating: null,
  displayOrder: 10,
  featured: false,
},
```

**Avatar images:** Place in `public/assets/people/`. Existing avatars:
- `/assets/people/testimonial-avatar-01.webp` through `testimonial-avatar-09.webp`

Placeholder names (`REPLACE_WITH_CLIENT_NAME`, etc.) make it clear which content is temporary.

---

## F. How to replace images

Images are referenced by path inside data records. The relationship is:

```
public/assets/          ← actual image files
    ├── icons/          ← logo, brand mark, UI icons
    ├── people/         ← team photos, testimonial avatars
    ├── projects/       ← project thumbnails, covers, gallery
    └── tech/           ← technology icons
```

To replace an image:
1. Add your new image file to the appropriate `public/assets/` subdirectory.
2. Edit the corresponding data file and update the image path string.
3. The entire website will use the new image automatically.

**Example:** To replace the CEO image:
1. Add `public/assets/people/team_members/actual-ceo.webp`
2. Edit `lib/data/team/leadership.ts`, change `image: "/assets/people/team_members/ceo.webp"` to `image: "/assets/people/team_members/actual-ceo.webp"`

Never replace working images with broken paths. If an image is not yet available, leave the existing placeholder path.

---

## G. How to add a new leadership position

1. Add a new record to `lib/data/team/leadership.ts` with a unique `id`, `slug`, `designation`, and `image`.
2. The `designation` field supports any string (e.g. "CFO", "CMO", "Head of Engineering", "Managing Director").
3. Set `featured: true` if the leader should appear in featured sections.
4. Set `displayOrder` to control their position in lists.

No UI changes are needed — components that render leadership iterate over the `leadership` array dynamically.

---

## H. How to use the data

Example import:

```ts
import {
  companyInfo,
  leadership,
  teamMembers,
  projects,
  testimonials,
  services,
} from "@/lib/site-data";
```

Usage example in a component:

```tsx
import { companyInfo, teamMembers } from "@/lib/site-data";

function MyComponent() {
  return (
    <div>
      <h1>{companyInfo.name}</h1>
      <p>{companyInfo.email}</p>
      {teamMembers.map((member) => (
        <div key={member.id}>
          <img src={member.image} alt={member.name} />
          <h3>{member.name}</h3>
          <p>{member.designation}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## I. How to validate changes

Use the npm scripts defined in `package.json`:

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Run production build |
| `npm run start` | Start production server |
| `npx tsc --noEmit` | TypeScript type check |
| `npx eslint .` | ESLint lint check |

Run TypeScript and ESLint after making data changes to verify type correctness:

```sh
npx tsc --noEmit
npx eslint .
```

Run the production build to verify all routes render correctly:

```sh
npm run build
```

---

## File Summary

### Created files

```
lib/types/index.ts
lib/types/company.ts
lib/types/team.ts
lib/types/project.ts
lib/types/service.ts
lib/types/testimonial.ts
lib/types/navigation.ts

lib/data/index.ts
lib/data/company/index.ts
lib/data/company/company-info.ts
lib/data/company/company-stats.ts
lib/data/company/company-values.ts
lib/data/team/index.ts
lib/data/team/leadership.ts
lib/data/team/team-members.ts
lib/data/services/index.ts
lib/data/services/services.ts
lib/data/projects/index.ts
lib/data/projects/projects.ts
lib/data/projects/featured-projects.ts
lib/data/projects/project-categories.ts
lib/data/testimonials/index.ts
lib/data/testimonials/testimonials.ts
lib/data/navigation/index.ts
lib/data/navigation/main-navigation.ts
lib/data/navigation/footer-navigation.ts

DATA_GUIDE.md
```

### Modified files

```
lib/site-data.ts              — Re-exports from data modules; backward-compatible entry point
components/site/site-header.tsx — Uses companyInfo and mainNavigation from data
components/site/shared-sections.tsx — StatsStrip, TeamSection, FounderSection, ProjectGrid, SiteFooter use centralized data
components/site/project-card.tsx — Uses project.thumbnail and project.completedAt
components/site/testimonials-carousel.tsx — Uses testimonials data
components/site/contact-form.tsx — Uses companyInfo.email for mailto
app/[locale]/contact/page.tsx — Uses companyInfo for email and location
app/[locale]/project/[slug]/page.tsx — Uses project.thumbnail, project.completedAt, project.shortDescription
```

### Unchanged files

`lib/constants.ts` is retained for asset constants (ICONS, ILLUSTRATIONS, TECH_IMAGES, HOME_FEATURED_IMAGES, PROJECT_IMAGES). `messages/en.json` remains the source of truth for UI translation strings (navigation labels, section titles, button text, etc.).
