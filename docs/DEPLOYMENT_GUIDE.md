# AXTREVA TECHNOLOGIES — Deployment Guide

## Recommended Platform: Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Configure environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL` — Your production domain (e.g., `https://axtreva.com`)
   - `CONTACT_WEBHOOK_URL` — Optional server-side webhook URL for contact form submissions (never prefix with `NEXT_PUBLIC_`)
4. Build Command: `npm run build`
5. Output: Next.js default (App Router)

## Pre-Deployment Verification

Run locally before deploying:
```bash
npm run lint
npm run build
npx playwright test
```
