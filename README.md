# InfoLinky — Digital Marketplace for AI Tools, Free Utilities & Software

InfoLinky (`https://infolinky.github.io/`) is an Amazon-inspired digital marketplace and utility platform created by Ali Raza, combining:

- **27 Free Browser-Native Utilities** (works offline & on GitHub Pages with zero login): Word Counter, Character Counter, Case Converter, Text Formatter, **Text Cleaner**, Rule-Based Grammar Checker, Local Text Summarizer, JSON Formatter/Validator, Markdown Editor & Sanitized Preview, **Base64 Encoder/Decoder**, **URL Encoder/Decoder**, Cryptographic Password Generator, QR Code Generator (PNG/SVG), Reading Time Calculator, Web Speech Text-to-Speech, Image Resizer, Image Compressor, Image Format Converter, PDF Merge/Split/Inspector (`pdf-lib`), Unit Converter, Percentage Calculator, Business Name Generator, **Age Calculator**, **BMI Calculator**, **Currency Converter & Exchange Rates**, Meta Tag SERP Helper, and Blog Topic/Keyword Generator.
- **8 Standard Server AI Tools + 1 Paid-Key AI Image Generator** *(requires a separately hosted Node.js backend `server.ts`)*: AI Writing Assistant, Blog Article Assistant, Email Writer, Product Description Generator, AI Content Rewriter, AI Summarizer, AI Chat Assistant, AI Research Assistant, plus 1 AI Image Generation Studio endpoint requiring a billing-enabled Gemini API key (`/api/ai/*` powered by `@google/genai`).
- **Software & Digital Product Marketplace**: 14 main category hubs, internal product detail pages (`/products/:slug`), side-by-side comparison matrices, verified free deals, local-storage Wishlist & Cart, and official partner links.
- **Learning Center, Online Earning Guides, Free eBook Funnel & Web3Forms Integration**.

## Folder Structure

```
├── index.html                    # Entry HTML with SEO, OpenGraph, Fonts, JSON-LD
├── server.ts                     # Express backend + rate limiter + Gemini API routes
├── vite.config.ts                # Vite config (root "/" base path for infolinky.github.io)
├── package.json                  # Project manifest & scripts
├── package-lock.json             # npm lockfile for reproducible npm ci installs
├── bun.lock                      # Bun lockfile
├── .npmrc                        # Enables legacy-peer-deps for Vite/esbuild peerOptional compatibility
├── .env.example                  # Public/server env var placeholders
├── public/
│   ├── 404.html                  # GitHub Pages SPA route recovery (/)
│   ├── ads.txt                   # Google AdSense placeholder & instructions
│   ├── robots.txt                # Crawler directives
│   └── sitemap.xml               # Complete sitemap for tools, categories & products
├── src/
│   ├── config/siteConfig.ts      # Central configuration (brand, owner, Web3Forms, Google, images)
│   ├── data/                     # Tools catalog (36), marketplace categories (14), products (11), affiliates
│   ├── lib/                      # Router, marketplaceStore (localStorage Cart/Wishlist), SEO, Web3Forms, AI client
│   ├── components/               # 2-Row Marketplace Layout & Search, AdSlot, SafeImage, Web3FormCard
│   ├── tools/                    # All 27 browser tools + 8 standard server AI + 1 paid-key image AI workspaces
│   └── pages/                    # Homepage (21 sections), Marketplace, Categories, Product Detail, Cart/Wishlist, Account, Editorial, Legal, Console
└── docs/                         # Setup, Google, Backend, Monetization, Deploy & Audit guides
```

## Quick Start (Full-Stack Local Development)

```bash
npm ci
cp .env.example .env
# Optional: add GEMINI_API_KEY in .env for server AI routes
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Starts Express + Vite middleware on port 3000.
- `npm run build` — Standard root `/` production build.
- `npm run build` / `npm run build:gh-pages` — Builds `dist/` with `base: "/"` for GitHub Pages (`https://infolinky.github.io/`).
- `npm start` — Runs production Express server serving `dist/` and `/api/*`.
- `npm run lint` — Runs TypeScript type checking (`tsc --noEmit`).

## Additional Guides

- [GitHub Pages Deployment Guide](docs/GITHUB_PAGES_DEPLOY.md)
- [Google Integrations Guide (GA4, Search Console, AdSense)](docs/GOOGLE_INTEGRATIONS.md)
- [Backend & AI API Setup Guide](docs/BACKEND_API_GUIDE.md)
- [Monetization, Affiliate & Payment Gateway Guide](docs/MONETIZATION_PAYMENT_GUIDE.md)
- [Final Functionality & Security Audit Report](docs/QUALITY_AUDIT_REPORT.md)
