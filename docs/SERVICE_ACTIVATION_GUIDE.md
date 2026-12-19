# AXTREVA Service & Industry Activation Guide

This guide explains how to activate `COMING_SOON` or `DRAFT` services, packages, and industry pages without redesigning any component or route.

## 1. Activating a Service or Category

1. Open `src/data/agencyCatalogue.ts`.
2. Locate the target item in `agencyServices` (e.g., `svc-meta-ads` or `svc-instagram-management`).
3. Change `availability` from `"COMING_SOON"` or `"DRAFT"` to `"LIMITED_AVAILABILITY"` or `"AVAILABLE"`.
4. Update the parent category in `agencyCategories`:
   - Set `isCoreAvailable: true`
   - Update `availabilitySummary` (e.g., `"Agency Service — Available Now"`).
5. Run `npm run build` to verify static generation and check `/services` and `/services/category/[slug]`.

## 2. Activating a Service Package

1. Open `src/data/packages.ts`.
2. Locate the package in `servicePackages`.
3. Update `availability` to `"AVAILABLE"` or `"LIMITED_AVAILABILITY"`.

## 3. Publishing a Draft Industry Page

1. Open `src/data/industries.ts`.
2. Locate the target industry (currently `status: "draft"`).
3. Author complete, unique `challenges`, `recommendedSolutions`, `techStackAndChannels`, and `faqs` (avoid duplicating copy from other industries).
4. Change `status` from `"draft"` to `"published"`.
5. `generateStaticParams` in `src/app/industries/[slug]/page.tsx` and `src/app/sitemap.ts` will automatically include the new industry page at build time.
