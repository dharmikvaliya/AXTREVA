# AXTREVA TECHNOLOGIES — SEO Audit (Before Optimization)

**Audit Date:** 2026-12-19  
**Repository:** `c:\Users\ZeeGadgets\Desktop\AXTREVA`  
**Framework:** Next.js `16.4.6` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)

---

## 1. Architecture & Rendering Audit

- **Framework & Rendering:** Next.js 16 App Router with static/partial prerendering (`○` Static, `◐` Partial Prerender, `ƒ` Dynamic for `/api/contact`). Core HTML, headings, and metadata are server-rendered in initial HTML.
- **Trailing Slash & Canonical Behaviour:** `next.config.ts` does not explicitly configure `trailingSlash: false`, and `site.ts` defaults `NEXT_PUBLIC_SITE_URL` to `https://axtreva.com` instead of the active production URL `https://axtreva.vercel.app`.
- **Preview Deployment Protection:** No `VERCEL_ENV` check exists to prevent accidental indexing of Vercel preview deployments (`*.vercel.app`).

## 2. Metadata & Social Sharing Audit

- **Titles & Descriptions:** Root layout (`src/app/layout.tsx`) uses a `%s | AXTREVA TECHNOLOGIES` template; inner pages define `title`, `description`, and `alternates.canonical`.
- **Open Graph & Twitter Cards:** Defined at root layout, but **missing a dedicated OG / Twitter sharing image** (`opengraph-image` or static `1200×630` asset).
- **Subpage OG Overrides:** Inner pages inherit root OG title/description instead of page-specific `openGraph` and `twitter` metadata.

## 3. Crawling & Indexing Audit

- **`src/app/robots.ts`:** Generic `userAgent: "*"` allowing `/` and disallowing `/api/`. Missing explicit search-crawler directives (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) and preview-environment `noindex` / `Disallow: /` handling.
- **`src/app/sitemap.ts`:**
  - Missing `lastModified` dates.
  - Includes `upcomingEditorialTopics` (unpublished placeholder briefs) in `sitemap.xml`, which should be excluded until published.
  - Only covers `/services` (no individual service landing pages).

## 4. Entity SEO & Structured Data Audit

- **Existing JSON-LD:** Only a minimal `Organization` block in `src/app/layout.tsx` without stable `@id` URIs.
- **Missing Schemas:** `WebSite`, `WebPage`, `Person` (with `ProfilePage` on `/founder`), `Service`, `BreadcrumbList`, `SoftwareApplication` / `CreativeWork` on `/projects/[slug]`, and `Article` on `/insights/[slug]`.
- **Missing Entity Links:** `Organization` lacks `sameAs` linking to `https://www.instagram.com/axtreva.tech/` and `https://github.com/dharmikvaliya`.

## 5. Content, AEO, GEO & Service Pages Audit

- **Service Pages:** No dedicated service landing pages exist under `/services/[slug]` for core commercial intents (Website Development, E-Commerce, AI Automation, AI Agents, AI Chatbots, Custom Software, SaaS, MVP, MERN Stack).
- **Homepage Clarity:** Hero copy is brand-centric but lacks explicit entry points for non-technical buyers (*I need a website*, *I need an online store*, *I want to automate my business*, etc.) and lacks an AEO-ready FAQ section.
- **Projects:** `/projects/[slug]` lacks explicit `Development Approach`, `Verified Results`, `Limitations`, and `Related Services` sections.
- **Insights Engine:** `src/data/insights.ts` has `insightsData = []` and lacks a structured Markdown/content engine with `draft` / `published` states, author linking to Dharmik Valiya, table of contents, and editorial roadmap drafts.

## 6. Analytics, Conversion & Automated QA Audit

- **Analytics:** No Google Analytics 4, Search Console verification meta, Bing Webmaster verification meta, or privacy-conscious conversion event hooks exist.
- **Automated SEO Testing:** No `npm run seo:audit` script exists to validate titles, descriptions, canonicals, JSON-LD, `h1` hierarchy, `alt` attributes, sitemap consistency, or HTTP status codes.
