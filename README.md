# KinTech

Production English website for the KinTech digital product agency. The implementation follows the nine screens in the approved Figma file.

## Stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4
- next-intl

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npx tsc --noEmit --incremental false
npm run build
```

## Routes

- `/`
- `/services`
- `/portfolio`
- `/about`
- `/contact`
- `/project`
- `/sign-in`
- `/sign-up`

Set `NEXT_PUBLIC_SITE_URL` in production to generate canonical URLs, the sitemap, and robots metadata for the deployed domain.
