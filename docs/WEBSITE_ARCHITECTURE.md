# AXTREVA TECHNOLOGIES — Website Architecture

## Application Structure

- `src/app/` — Next.js App Router pages, metadata, `sitemap.ts`, `robots.ts`, `icon.svg`, and `/api/contact/route.ts`
- `src/components/layout/` — `Navbar.tsx` (desktop + accessible mobile drawer), `Footer.tsx`
- `src/components/ui/` — `Logo.tsx`, `Button.tsx`, `SectionHeading.tsx`, `TechBadge.tsx`, `MotionPrimitives.tsx`
- `src/components/sections/` — `ServiceCard.tsx`, `ProjectCard.tsx`, `ProductCard.tsx`, `FounderIntroSection.tsx`, `CtaSection.tsx`, `InsightsDirectory.tsx`, `ContactForm.tsx`
- `src/components/visuals/` — `EcosystemIllustration.tsx`, `ProjectMockup.tsx`
- `src/data/` — Typed data modules (`site.ts`, `services.ts`, `projects.ts`, `products.ts`, `founder.ts`, `insights.ts`)

## API Routes

- `POST /api/contact`:
  - Validates payload using Zod (`fullName`, `businessEmail`, `companyName`, `projectType`, `budgetRange`, `projectDescription`)
  - Includes hidden honeypot (`website`) spam trap
  - Includes per-IP rate limiting (5 requests / 60s)
  - Optionally forwards to `process.env.CONTACT_WEBHOOK_URL` server-side
