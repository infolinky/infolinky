# Google Integrations Setup Guide

InfoLinky uses environment variables (`VITE_*`) and `public/ads.txt` so no placeholder publisher IDs are ever hard-coded or faked.

## 1. Google Analytics 4 (GA4)
1. Create a GA4 property at [analytics.google.com](https://analytics.google.com/).
2. Copy your **Measurement ID** (`G-XXXXXXXXXX`).
3. Set `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` in `.env` (or GitHub Actions build secrets).
4. `vite.config.ts` injects `gtag.js` into static HTML when configured at build time, and `src/lib/seo.ts` sends `page_view` events on every SPA route transition while guarding against duplicate script loads or unconfigured placeholder IDs.

## 2. Google Search Console
1. Open [search.google.com/search-console](https://search.google.com/search-console) and add `https://infolinky.github.io/` as a URL Prefix property.
2. Choose **HTML tag** verification and copy only the `content="..."` token.
3. Set `VITE_GSC_VERIFICATION=your-token` in your `.env` or GitHub Actions build secrets (`vite.config.ts` injects `<meta name="google-site-verification" content="..." />` into `dist/index.html` at build time, and `src/lib/seo.ts` maintains it at runtime).
4. Once verified, submit: `https://infolinky.github.io/sitemap.xml`.

## 3. Google AdSense & `ads.txt`
1. Apply for AdSense only after publishing sufficient original editorial content and having all policy pages live (Privacy, Cookie, Terms, Contact, About).
2. After approval, retrieve your Publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`) and create responsive ad units.
3. Update `public/ads.txt` by uncommenting and replacing the sample line:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
4. Set environment variables before building:
   - `VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX`
   - `VITE_ADSENSE_SLOT_HOME=1234567890`
   - `VITE_ADSENSE_SLOT_SIDEBAR=2345678901`
   - `VITE_ADSENSE_SLOT_ARTICLE=3456789012`
5. Until valid IDs are supplied, `src/components/AdSlot.tsx` renders a neutral sponsorship reservation box linking to `/advertise` and never displays misleading ad UI.
