# Pixiverse Technology website

Marketing site for Pixiverse Technology. Light theme, no emojis, content from `PLAN.md`.

## Stack
- Next.js 16 (App Router, Cache Components, Turbopack) + TypeScript
- Tailwind CSS v4 (tokens in `src/app/globals.css`)
- Motion (`motion/react`) for reveals, menus and transitions
- GSAP + ScrollTrigger for the pinned process track and scroll sentence
- Lenis smooth scroll (disabled for reduced motion)
- react-hook-form + zod for the contact form, Resend for email
- lucide-react icons

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, all pages prerendered
npm run lint
```

## Content
All copy lives in `src/lib/content.ts`: services, case studies, industries, process, stats, testimonials, FAQ, roles.
Add a case study by appending to `caseStudies`; its page, sitemap entry and filters are generated automatically.

## Pages
`/`, `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/products/securetag`, `/industries`, `/industries/[slug]`,
`/about`, `/careers`, `/contact`, `/privacy`, `/terms`, 404, plus `sitemap.xml`, `robots.txt`, Open Graph image and icon.

## Contact form
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. Without a key the API logs enquiries and still returns success.

## Before launch
- Confirm the email address, location and social links in `site` (`src/lib/content.ts`).
- Replace the placeholder logo mark in `src/components/ui/Logo.tsx` and `src/app/icon.svg` if a brand logo exists.
- Confirm client permissions for named case studies (CaringYard).
