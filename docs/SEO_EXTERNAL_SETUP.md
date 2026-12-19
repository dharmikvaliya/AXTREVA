# AXTREVA TECHNOLOGIES — External SEO & Analytics Setup

Configure the following environment variables in Vercel Project Settings (**Environment Variables**) for Production:

1. **Production Canonical URL (`NEXT_PUBLIC_SITE_URL`)**
   - Set to `https://axtreva.vercel.app` (or your custom domain once connected).
2. **Google Search Console (`NEXT_PUBLIC_GSC_VERIFICATION`)**
   - In Google Search Console, choose **URL prefix** (`https://axtreva.vercel.app/`), select **HTML tag** verification, copy the `content` token, and set `NEXT_PUBLIC_GSC_VERIFICATION`.
   - After deployment, submit `https://axtreva.vercel.app/sitemap.xml`.
3. **Bing Webmaster Tools (`NEXT_PUBLIC_BING_VERIFICATION`)**
   - Import from Google Search Console or use **HTML Meta Tag** (`msvalidate.01`), copy the token, and set `NEXT_PUBLIC_BING_VERIFICATION`.
4. **Google Analytics 4 (`NEXT_PUBLIC_GA_ID`)**
   - Create a GA4 Web Stream for `axtreva.vercel.app` and set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`.
   - IP anonymization is enabled (`anonymize_ip: true`) and PII is never sent in conversion events.
5. **Contact Form Webhook (`CONTACT_WEBHOOK_URL`)**
   - Server-only variable (never prefix with `NEXT_PUBLIC_`) for forwarding validated `/api/contact` submissions.
