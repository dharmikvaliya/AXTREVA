# AXTREVA TECHNOLOGIES — QA Verification Report

## Build & Static Analysis

- **ESLint (`npm run lint`):** Passed with 0 errors and 0 warnings.
- **Next.js Production Build (`npm run build`):** Passed cleanly (`Next.js 16.4.6 (Turbopack)`), generating 26 static, partial-prerendered, and dynamic routes (`/`, `/about`, `/services`, `/products`, `/projects`, `/projects/[slug]`, `/founder`, `/insights`, `/insights/[slug]`, `/contact`, `/api/contact`, `/sitemap.xml`, `/robots.txt`, `/icon.svg`).

## Playwright E2E Suite (`npx playwright test`)

Executed against the production server (`npm run start`) with Chromium: **7/7 tests passed (24.3s)**.

1. **Homepage rendering & console check:** Verified title, hero H1, primary CTAs (`START A PROJECT`, `EXPLORE OUR WORK`), and zero browser console errors.
2. **Desktop navigation (1440px):** Verified all primary navigation links (`About`, `Services`, `Products`, `Projects`, `Insights`, `Founder`, `Contact`) render target headings.
3. **Mobile navigation (390px):** Verified hamburger toggle opens drawer, navigates to `/founder`, and renders Dharmik Valiya's profile.
4. **Direct route access, reload, & image integrity:** Verified HTTP 200 and browser reload across `/`, `/about`, `/services`, `/products`, `/projects`, `/projects/ai-document-intelligence-platform`, `/projects/talentflow-ai`, `/insights`, `/founder`, and `/contact`, with `naturalWidth > 0` for all rendered images.
5. **Contact form client & server validation:** Verified empty-form client validation (`role="alert"` + field errors) and end-to-end submission to `POST /api/contact` returning the `Enquiry Received` state.
6. **Contact API negative test:** Verified `POST /api/contact` returns HTTP `400` with `ok: false` for invalid payloads.
7. **Responsive layout & overflow check:** Verified zero horizontal overflow (`scrollWidth <= innerWidth + 1`) across `360px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` viewports, and generated full-page screenshots in `test-screenshots/`.

## Security & Privacy Verification

- No API keys or private credentials exist in client-side components (`src/components/`, `src/app/`).
- Server-side webhook forwarding (`CONTACT_WEBHOOK_URL`) is isolated inside `src/app/api/contact/route.ts`.
- Honeypot field (`website`) and per-IP rate limiting are active on `/api/contact`.
