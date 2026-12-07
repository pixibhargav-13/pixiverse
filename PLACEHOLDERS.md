# Placeholder data to replace

Everything below is dummy content added to fill the layout for SEO and marketing. Replace each item with real figures or delete it before launch. Search the code for `PLACEHOLDER` to find them.

## Numbers (`src/lib/content.ts`)

| Where | Item | Current dummy value | Status |
| --- | --- | --- | --- |
| `bigStats` (Home, About) | Projects delivered | 40+ | Placeholder |
| `bigStats` | Engineers, designers and data specialists | 25+ | Placeholder |
| `bigStats` | Countries clients operate from | 6 | Placeholder |
| `bigStats` | Clients who return or refer | 92% | Placeholder |
| `bigStats` | Sprint milestones on time | 98% | Placeholder |
| `bigStats` | Years of experience | 10+ | Real (Upwork profile) |
| `bigStats` | SecureTag load test users | 1,000 | Real |
| `bigStats` | Client rating | 5.0 | Real (Upwork) |
| `company.founded` | Founding year (also in schema.org data) | 2019 | Placeholder |
| `company.team` | Team size | 25+ | Placeholder |
| `regions` (Home, About) | Client counts by country | India 18, US 9, UK 4, UAE 4, Germany 3, Australia 2 (total 40) | Placeholder |
| `partner.facts` (InfiVidhya section) | Programmes shaped, trainees mentored, capstones reviewed | 10, 30+, 12 | Placeholder |

## Claims and commitments (`promises` in `src/lib/content.ts`, shown on Home and Services)

- "Proposal in 48 hours" (also repeated in the FAQ answer on cost)
- "Demo every two weeks"
- "Code in your repository"
- "Free two-week trial" for dedicated teams. **Confirm this is an offer you want to make, or remove it.**

## FAQ answers to confirm (`faqs`)

- Pricing: "Small focused builds often start around USD 10,000"
- Timeline: "Most first releases take 8 to 14 weeks"

## Client list (`clientTypes`, trust strip under the hero)

Anonymised descriptions, not logos. Replace with approved client logos or names once clients agree. "Professional association with 24 chapters" and "Creative AI start-up" are assumptions from the Upwork projects.

## Insights articles (`src/lib/insights.ts`)

- The four articles are written as real, useful content, but the publish dates (Sep to Nov 2026) and author ("Pixiverse Engineering") are placeholders.
- The last article says moving transforms "typically cut daily run times substantially". Add a real figure if you have one.

## Product screens (`src/components/screens/`)

All numbers, names and records inside the screenshots are sample data (for example "248 / 300 subjects", "12,480 active tags", "₹ 48.6 Cr revenue"). They are labelled on the site as recreations.

## Still needed from the owner

- Real email, phone number, office address and social links (`site` in `src/lib/content.ts`).
- Real client testimonials with names and companies (only the two Upwork reviews are used now).
- Logo.
- Permission to name CaringYard.
- Any certifications or awards (none are claimed on the site).

## Confirmed and real

- Academic partner: InfiVidhya, https://infividhya.com (top bar, footer, Home, About, Careers).

## SecureTag screenshots (real)

SecureTag screens are now real screenshots in `public/work/securetag/`, lightly edited (cropped, cursor removed):
- Public pages captured from https://securetag.in (landing, emergency SOS, scenarios, mobile landing).
- Logged-in web and Android app screens taken from the official demo video, which uses a demo account and sample data (Aarav Mehta, +15555550100, GJ01 AB 1234).
- v1 screens taken from the SecureTag user manual.

Other projects (EDC, CaringYard, analytics, threat intel, AI) still use code-drawn recreations until real screenshots are supplied.

## Stock photos (replace with our own)

`src/lib/photos.ts` uses free Unsplash photos (Unsplash License) for:
- CaringYard garden photos (case page hero, photo grid, the in-app screens).
- Engineering team photos in the home "What we build" strip.
Swap these for real photos of CaringYard jobs and of our team when available.

## Needs owner input

- Intel 471 case study: written from our existing threat-intel project notes. Add the Upwork project details (scope, dates, feedback) to `src/lib/content.ts`.
- CaringYard: copy now describes a gardener marketplace. Confirm services, numbers and stack.
- SecureTag timeline on the home page (2024 v1, 2025 v2, 2026 Android app and SOS): confirm the years.
