# Pixiverse Technology — Website Plan (end to end)

Status: research done, build not started. Date: 2026-12-05.
Domain assumed: `pixiverse.in` (seen in the SecureTag setup) — confirm.

---

## 1. Inputs and what we take from each

| Source | Role | What we take | What we do NOT take |
|---|---|---|---|
| sonata-software.com | Official content reference (owner's pick) | Information architecture: offerings → solutions → services → industries → insights → about/careers → contact. Product-page template (problem → solution → features → outcome stats → differentiators → FAQ → form). Eyebrow + headline pattern, big-number proof, enquiry-type dropdown on the contact form. | Enterprise jargon density, 15-section homepage length, placeholder copy (their "Why choose us" is still Lorem Ipsum). |
| 7span.com | UI/UX reference | Mega-menu with grouped services, four-pillar "What we do" block, case-study cards with 3–4 metric bullets, stats beside photo tiles, partner/certification badge row, review-platform badges, single clear CTA ("Book a call"). | Their layout and copy. |
| bharatquantumprospera.com | UI/UX reference | Editorial feel: headline with one italic serif accent word, numbered services (01/11), uppercase tracked eyebrows, credentialed team cards, FAQ, dual nav CTA (secondary "Book a call" + primary "Get a quote"). | Stale ticker idea (their deadline bar is outdated — a warning, not a feature). |
| codelixitsolutions.com + `D:\codelix-new\Codelix-new` | Motion/flow reference (your code) | Patterns only: Lenis smooth scroll, GSAP timelines + ScrollTrigger reveals, page loader logo reveal (`reference.md`), `ScrollSentence` word-by-word reveal, client logo marquee, sticky nav behaviour, SSG for SEO, Supabase-backed admin for blog/case studies/enquiries. | No component, section, layout, CSS or copy is copied. Every section is written fresh. |

### Direction in one line
Sonata's structure and credibility, 7span's clarity and proof, BQP's editorial typography, Codelix-grade motion — in a calm light theme, no emojis.

---

## 2. Positioning and content

**Who:** Pixiverse Technology — product engineering partner for regulated and operational software (health/clinical, community services, asset tracking), plus custom web, mobile, cloud and AI work.

**Hero idea (draft):** eyebrow `PRODUCT ENGINEERING`, headline "Software that holds up *in production*." Sub: one line on building secure, compliant platforms end to end. CTAs: "Book a call" / "See our work".

### Case studies (from your notes + local source)

1. **Clinical Electronic Data Capture (EDC) platform** — never name Keymay; call it "a clinical research technology company".
   - What it does: electronic capture, management and storage of clinical-trial data; study/form/visit builder, subjects, form queries, audit trail, notifications, data export, site/CRO organisation and user management.
   - Stack (verified in source): Java 21, Spring Boot microservices (user-management, subject, form, query, audit, encryption, export, notification), Spring Cloud, PostgreSQL + Flyway, Hibernate, MapStruct, OpenAPI/Swagger, Thymeleaf + Flying Saucer PDF, Ehcache, Docker, AWS; React 18 + Redux + Tailwind frontend with OpenAPI-generated clients.
   - Angle: compliance-grade audit trail, encryption service, modular services. (Do not claim specific certifications like 21 CFR Part 11 unless you confirm.)
   - Screens: rebuild as blurred/redacted mock UI, no client branding or real data.
2. **CaringYard** — community care platform. REST APIs for users, service listings, booking, feedback; secure, scalable. Spring Boot, Hibernate, MySQL, JWT, AWS, Docker, React, Flutter.
3. **SecureTag** (own product → also goes in "Products") — QR tags for vehicles/products. Scan → reason → owner alerted live + email; contact shared only after owner consent; Lost Mode shares contact and location; admin bulk code generation and ZIP/PNG export; role management. Next.js 14, Supabase (Auth, Postgres, RLS, Realtime), Resend email, mobile app.
4. **Upwork projects** — see section 2a below (pulled from the signed-in profile).

### 2a. Upwork profile — full extract (read 2026-12-05)

**Profile:** Ashish S., Gandhinagar, India · verified · "Data Engineer | Backend Specialist – Power BI, Snowflake, Python, SQL" · $15/hr · $700+ earned · 2 jobs · 25 hours · both jobs 5.0 · agency link: AzureWork (246 hrs) · B.Tech CS, Nirma University (2012–2016).
**Positioning on Upwork:** data engineering and analytics first (Databricks, Snowflake, SQL, Python, Power BI with DAX, AWS/Azure), backed by backend/full-stack (Java, Spring Boot, Kafka, React, Next.js, CI/CD, Swagger, Vercel/Netlify).
**Employment history:** Cognizant, Software Engineer (Jun 2016 – Mar 2020) → Amazon, Application Developer (Mar – Nov 2020) → SAP, Senior Software Engineer (Dec 2020 – Jan 2023) → QAD, Principal Software Engineer (Feb 2023 – Feb 2024) → self-employed Business Analyst (Feb 2024 – now). About 10 years total.

**Portfolio (7 items):**

| # | Title | Role | What it is | Stack | Website use |
|---|---|---|---|---|---|
| P1 | Comprehensive End-to-End SecureTag Product Development (Jul 2024) | Senior Full Stack Dev | QR tags for lost items, pets, luggage, ID cards and emergency medical info; finder contacts owner through a private channel. Figma from client concept → Next.js marketing site (static) → React 18 + Tailwind customer portal and admin portal → Java backend, Swagger docs → AWS → tested with 1,000 users. Live: securetag.in | Java, Spring Boot, React, Next.js, AWS | Merge into SecureTag product page and case study. Note: this is the Java/AWS version; the local `D:\securetag clone` is a newer Next.js + Supabase build — show both as "v1 platform" and "v2 rebuild" or pick one. "Tested with 1,000 users" is a usable proof point. |
| P2 | SecureTag – Analytical Dashboard (Dec 2025) | Business Analyst | Power BI dashboard on SecureTag ops and sales data: product performance, client activity, inventory by region, KPI and trend tracking. | Power BI, SQL, PostgreSQL, Python, API Gateway | Section on the SecureTag page + Data/BI service example. |
| P3 | Event Registration and Chapter-wise Business Analytics Dashboard (Dec 2025) | Data Analyst | Registrations, revenue and engagement by chapter for an events/membership organisation. | Power BI, SQL, Python, PostgreSQL | Case study (Data & BI). Client unnamed — describe as "a business networking organisation". |
| P4 | Arihant Garment – Sales Performance & Business Analytics Dashboard (Dec 2025) | Business Analyst | Raw sales → product, category and region trends, top sellers, revenue monitoring for management. | Power BI, SQL, Python, Snowflake | Case study (Retail / apparel). Get permission to use the client name, else "an apparel manufacturer". |
| P5 | Application Logging Service for SAP BTP (Jul 2024) | Senior Full Stack Dev | Central logging stack: app logs streamed via Loggregator into Elastic Stack for storage, visualisation and analysis. Public SAP product. | Java, Spring Boot, Kafka, Node.js, React, Elastic | Employer work at SAP — show only under "Team experience" ("our engineers have built observability services for a global enterprise software vendor"), not as a Pixiverse client project, and no SAP logo without permission. |
| P6 | TITAN Cyber Threat Intelligence Platform (Jul 2024) | Senior Backend Engineer | Refactor to remove direct DB dependencies in favour of REST APIs, raise test coverage, post-release support. Product of Intel 471. | Java, Spring Boot, Spring Security, Swagger, Kibana | Strong security/enterprise proof. Confirm whether this was a direct contract (then: anonymised case study, "a cyber threat intelligence provider") or employer work (then: team experience only). |
| P7 | AI Multimedia Tool Development (Jul 2024) | Full Stack Engineer | Modules for raster-to-SVG conversion and text-to-speech inside a multimedia app. | Java, Spring Boot, Dropwizard, React | Small case study under AI services. |

**Completed Upwork jobs (testimonials):**
- *React.js Developer for Dashboard Front-End (API Integration)*, Sep–Oct 2024, 5.0, 20 hrs, React/Next.js/Tailwind UI. Client review (usable as testimonial, shortened): praised excellent full-stack skills and said they would rehire for the next React/Next.js project.
- *SAP BTP CAP Java Expert – Mentorship*, Feb–Mar 2025, 5.0, 5 hrs, Java/Hibernate. Review: "Very professional and expert dev."

**What this changes in the plan**
- Add a seventh service: **Data engineering and BI** (Databricks, Snowflake, SQL/Python ETL, Power BI dashboards). It is the main Upwork positioning and has 3 portfolio pieces.
- Add an industry: **Retail and apparel** (Arihant). Add **Cybersecurity** only if P6 can be shown.
- New "Team experience" strip on About/Home: "Engineers with backgrounds at SAP, Amazon, QAD and Cognizant" — text only, no logos, and owner must confirm this is acceptable.
- Proof numbers we can honestly use now: ~10 years engineering experience, 1,000-user load test (SecureTag), 5.0 client ratings. Do not show Upwork's $700 / 2 jobs figures.
- Case-study order for /work: EDC → SecureTag (platform + analytics) → CaringYard → TITAN-style security refactor (if allowed) → Arihant sales analytics → Chapter analytics → AI multimedia.

Each case study page: client type + region tag, challenge, what we built, architecture diagram, stack chips, 3–4 outcome metrics (only real numbers), testimonial if available, next-project link.

### Services (7, numbered 01–07)
01 Product engineering (web platforms, SaaS) · 02 Mobile apps (Flutter, React Native) · 03 Backend and APIs (Java/Spring Boot, Kafka, Node, microservices) · 04 Data engineering and BI (Databricks, Snowflake, SQL/Python ETL, Power BI) · 05 Cloud and DevOps (AWS, Azure, Docker, CI/CD) · 06 AI solutions (LLM features, automation, media AI) · 07 UI/UX design.
Pair with "Engagement models": fixed scope, dedicated team, staff augmentation.

### Industries (start with what is proven)
Healthcare and life sciences (EDC) · Community and care services (CaringYard) · Automotive and asset tracking (SecureTag) · plus whatever Upwork adds (e-commerce, fintech, etc.). No industry page without at least one real project.

---

## 3. Sitemap

```
/                      Home
/services              Services overview
/services/[slug]       7 service pages
/products/securetag    Product page (Sonata product template)
/work                  Case studies grid (filter by industry/service)
/work/[slug]           Case study detail
/industries/[slug]     Only for proven industries
/about                 Story, values, team, process
/careers               Open roles + culture
/insights              Blog (MDX/CMS) — optional at launch
/contact               Form + booking + addresses
/privacy, /terms       Legal
404
```

### Homepage section order (10 sections, not 15)
1. Nav: logo · Services (mega-menu) · Work · Products · Industries · About · Insights · [Book a call] [Get a quote]
2. Hero: eyebrow, headline with italic serif accent word, sub, 2 CTAs, subtle animated grid/gradient visual (no stock photo)
3. Proof strip: tech/partner logo marquee (AWS, Spring, React, Flutter, Supabase …)
4. Scroll-sentence statement (word-by-word reveal, our own text)
5. Services: numbered 01–07 list; hover reveals detail + arrow
6. Selected work: 3 large case-study cards (EDC, CaringYard, SecureTag) with metric bullets
7. Product spotlight: SecureTag — sticky scroll showing scan → consent → alert flow
8. Process: Discover → Design → Build → Launch → Support (horizontal pinned steps on desktop, stacked on mobile)
9. Numbers + testimonials (only verified figures)
10. FAQ + final CTA ("Tell us what you're building") → Footer

---

## 4. Design system (light theme)

- **Background:** warm off-white `#FAFAF7`, surfaces `#FFFFFF`, borders `#E7E5E0`.
- **Text:** ink `#0E1116`, secondary `#4B5563`, muted `#8A8F98`.
- **Brand accent:** one primary (proposal: deep electric blue around `#2F5BFF`) + one quiet secondary for charts/tags. Final palette to be built as a full 50–950 scale with an APCA/WCAG audit before build (I can run this with the palette tools when we start).
- **Type:** UI/body — Geist Sans or Inter (variable); display accents — Instrument Serif italic for the one emphasised word per headline; mono — Geist Mono for eyebrows/labels. Fluid sizes with `clamp()`.
- **Grid:** 12 columns, max width 1280–1440, generous section spacing (120–160px desktop).
- **Components:** hairline-border cards, 12–16px radius, no heavy shadows, pill buttons, numbered lists, stat blocks, tag chips.
- **Icons:** Lucide (line icons). No emojis anywhere, including copy and alt text.
- **Imagery:** product UI mockups, abstract grids/gradients, real team photos when available. No generic stock handshakes.

## 5. Motion rules
- Lenis smooth scroll (respect `prefers-reduced-motion`: disable smoothing and reveals).
- Reveal on scroll: fade + 16–24px rise, 0.6–0.8s, `cubic-bezier(0.19,1,0.22,1)`, small stagger.
- Headline line-split reveal (GSAP SplitText — free since GSAP 3.13).
- Logo marquee, magnetic primary buttons, count-up stats, sticky/pinned storytelling for SecureTag and process.
- Short first-visit loader (logo draw, under 1.2s, once per session) — idea from your `reference.md`, implemented fresh.
- Route transitions: light curtain/fade (View Transitions API or Motion `AnimatePresence`).
- Budget: motion must never block LCP; hero text renders visible without JS.

---

## 6. Tech stack and libraries

| Need | Choice | Why |
|---|---|---|
| Framework | **Next.js 15+ (App Router) + TypeScript** | Static generation + server components for SEO, image optimisation, metadata API, route handlers for the form. (Codelix used Vite + custom SSG; Next removes that custom work.) |
| Styling | **Tailwind CSS v4** | CSS-first tokens, fast. |
| Primitives | **shadcn/ui** (on Radix) | Accessible menus, accordion, dialog, tabs; code lives in our repo so it is fully restyled. |
| Motion (React) | **Motion** (`motion/react`, ex-Framer Motion) | Component-level enter/exit, layout, hover. |
| Motion (scroll) | **GSAP + ScrollTrigger + SplitText** | Pinned sections, text splits; all plugins free now. Use `@gsap/react` `useGSAP`. |
| Smooth scroll | **Lenis** | Same feel as Codelix. |
| Effect snippets | **Magic UI / Aceternity UI** — select 2–3 only (marquee, animated grid pattern, number ticker, border beam) | Copy-in components; restyle to our tokens. |
| Carousel | **Embla Carousel** | Testimonials, mobile case cards. |
| Icons | **lucide-react** | Clean line set. |
| Forms | **react-hook-form + zod**, **Resend** email, **Cloudflare Turnstile** spam check | |
| Booking | **Cal.com** embed | "Book a call". |
| Content | Phase 1: **MDX** in repo (case studies, blog). Phase 2 option: **Sanity** or Supabase admin (like Codelix) if non-devs need to edit. |
| SEO | Next Metadata API, `next-sitemap`, JSON-LD (Organization, Service, Article, Breadcrumb), dynamic OG images (`next/og`) |
| Analytics | Vercel Analytics or Plausible + Google Search Console |
| Hosting | **Vercel** (Codelix already deploys there) |
| Quality | ESLint, Prettier, Playwright smoke tests, Lighthouse CI |

---

## 7. Build phases (start when you say go)

| Phase | Work | Output |
|---|---|---|
| 0. Inputs | Logo files, final brand colour, Upwork projects text, real numbers, team photos, addresses, contact email/phone | Content checklist closed |
| 1. Foundations | Next.js + Tailwind v4 + shadcn setup, tokens, fonts, Lenis/GSAP providers, layout, nav with mega-menu, footer, loader | Running shell on Vercel preview |
| 2. Home | 10 sections above, motion pass | Home page done |
| 3. Work | MDX schema, case-study template, 3 case studies + Upwork ones, work grid with filters | `/work` live |
| 4. Services + Product | Service template x7, SecureTag product page | Inner pages |
| 5. Company | About, Careers, Contact (form, Resend, Turnstile, Cal.com), legal, 404 | All pages |
| 6. SEO/perf/a11y | Metadata, sitemap, JSON-LD, OG images, Lighthouse 95+ on all four, WCAG AA, reduced-motion, cross-browser + mobile QA | Launch-ready |
| 7. Launch | Domain DNS to Vercel, Search Console, analytics, redirects | Live site |
| 8. Later | Blog/Insights, CMS, industry pages, careers ATS link | Growth |

## 8. Acceptance criteria
- Light theme only, no emojis, no Keymay mention anywhere (code, alt text, metadata, image files).
- No copied Codelix sections or copy; motion patterns reimplemented.
- LCP < 2.0s on 4G mobile, CLS < 0.05, Lighthouse 95+.
- All metrics shown on the site are real and approved by the owner.

## 9. Open questions for you / the owner
1. Brand colour and logo — existing, or should we design them?
2. Upwork: is TITAN (Intel 471) a direct contract or employer work? Can we name Arihant Garment? OK to mention SAP/Amazon/QAD/Cognizant backgrounds in text? Which SecureTag version to feature (Java/AWS v1 or Next.js/Supabase v2)?
3. Real numbers: years, projects delivered, team size, countries, retention.
4. Office address(es) and contact details.
5. Do we have client permission to show CaringYard by name and any screens?
6. Blog at launch or later?
