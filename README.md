# AXTREVA TECHNOLOGIES — Company Website & Founder Portfolio

Production-ready Next.js (App Router, TypeScript, Tailwind CSS) website for **AXTREVA TECHNOLOGIES** and founder **Dharmik Valiya**.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 with central design tokens (`src/lib/tokens.ts`, `src/app/globals.css`)
- **Motion:** Framer Motion (`framer-motion`) with `prefers-reduced-motion` support
- **Icons:** Lucide React (`lucide-react`)
- **Validation:** Zod (`zod`) for server-side contact API validation
- **Testing:** Playwright (`@playwright/test`)

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set values as needed:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Run production build & verification:**
   ```bash
   npm run lint
   npm run build
   npx playwright test
   ```

## Routes

- `/` — Home
- `/about` — Company Mission, Vision & Methodology
- `/services` — Core & Expanding Engineering Services
- `/products` — Scalable SaaS Product Catalogue
- `/projects` & `/projects/[slug]` — Verified Founder Engineering Showcase
- `/founder` — Dharmik Valiya Founder Profile
- `/insights` & `/insights/[slug]` — Expandable Technical Insights
- `/contact` — Validated Enquiry Form & `/api/contact` Endpoint
- `/sitemap.xml` & `/robots.txt` — SEO Indexing
