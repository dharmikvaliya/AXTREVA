# AXTREVA TECHNOLOGIES — SEO Audit (After Optimization)

**Audit Date:** 2026-12-19  
**Production Target:** `https://axtreva.vercel.app`

---

## 1. Automated Verification Results (Observed)

- **`npm run lint`:** Passed (0 errors, 0 warnings).
- **`npm run build`:** Passed (`Next.js 16.4.6 (Turbopack)`), generating **46 static/partial-prerendered routes**.
- **`npm run seo:audit` (`scripts/seo-audit.mjs`):** Passed across **25 indexable routes** and **2 draft routes**:
  - HTTP `200` on all 25 indexable routes, HTTP `404` on unknown routes.
  - 25/25 unique `<title>` tags and non-empty `<meta name="description">` tags.
  - 25/25 valid `<link rel="canonical">` tags pointing to `https://axtreva.vercel.app`.
  - Validated `noindex` on draft Insights articles and absence of drafts in `sitemap.xml`.
  - Validated `robots.txt` (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Sitemap:` directive, preview-env `Disallow: /`).
  - Validated JSON-LD parsing on all 25 indexable routes (`Organization`, `WebSite`, `Person`, `WebPage`, `ProfilePage`, `Service`, `SoftwareApplication`, `Article`, `BreadcrumbList`).
  - Verified all `<img>` tags include `alt` attributes.
- **`npx playwright test`:** Passed **7/7 E2E tests (`24.5s`)**, including desktop/mobile navigation, form validation, zero console errors, image `naturalWidth > 0`, and zero horizontal overflow across `360px`–`1920px`.

## 2. Core Web Vitals & Field Data Note

- Local production build uses `next/font/google` (`Inter`, `Space Grotesk`, `JetBrains Mono` with `display: "swap"`), AVIF/WebP image optimization (`next.config.ts`), and static/partial prerendering.
- Live Lighthouse laboratory scores and CrUX 75th-percentile field data (`LCP`, `INP`, `CLS`) were not measured locally in this run and should be recorded against the live `https://axtreva.vercel.app/` URL after Vercel deployment.
