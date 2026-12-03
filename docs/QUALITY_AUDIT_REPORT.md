# InfoLinky — Comprehensive Security & Marketplace Audit Report

## 1. Platform Security Summary & Honest Limits
- Browser HTML, CSS, JavaScript, and client-side tools are inspectable by visitors via standard browser DevTools. Production builds explicitly set `minify: "esbuild"` and `sourcemap: false` in `vite.config.ts` to make casual copying harder without falsely claiming source code hiding is security.
- **No "100% Secure" Claims**: InfoLinky reduces risk across client, transport, API, and static hosting layers, while security remains an ongoing discipline (key rotation, server hosting maintenance, dependency updates).

---

## 2. Architecture Split for Free Hosting (GitHub Pages) vs. Backend Features
| Capability | Deployment Layer | Cost / Hosting Status |
|---|---|---|
| **27 Browser Tools, Marketplace UI, Categories, 11 Products, Search, Local Cart & Wishlist** | Static GitHub Pages (`/infolinky/`) | **$0 Free Hosting** — runs 100% in visitor browsers with zero backend secrets |
| **Contact, Advertise, Affiliate, Feedback & Tool Submission Forms** | Static Frontend → Web3Forms HTTPS | **Free Tier** via public Web3Forms key (`ac7cf9c0-80fd-426f-951c-94122181955f`) + `botcheck` honeypot |
| **8 Standard Server AI Tools + 1 Billing-Enabled AI Image Generator (`/api/ai/*`)** | Separately Hosted Node.js Backend (`server.ts`) | Requires free/low-cost Node host (e.g., Render, Fly.io, Railway, Cloud Run) to keep `GEMINI_API_KEY` secret; Image AI requires a billing-enabled API key |
| **Admin Mutations, User Accounts, Cross-Device Sync, Payments** | Auth + Database + Payment Gateway | Requires Firebase Auth / PostgreSQL / Cloud SQL + Stripe/Paddle/Lemon Squeezy (`docs/BACKEND_API_GUIDE.md`) |

---

## 3. Verified Vulnerabilities Found & Remediated

| Severity | Finding | Location | Remediation Applied |
|---|---|---|---|
| **Medium** | Upstream AI SDK raw error strings returned directly in HTTP responses | `server.ts` | Replaced raw `err.message` JSON output with sanitized messages & error codes; internal error details log server-side only |
| **Medium** | Missing HTTP security headers & Express fingerprinting (`X-Powered-By`) | `server.ts` | Disabled `x-powered-by`; added `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`, `Cross-Origin-Opener-Policy`, and production `Content-Security-Policy`; added `/api` JSON 404 + `128kb` body limit + malformed JSON handler |
| **Medium** | Unbounded SPA `?p=` redirect & route path helper could accept unexpected protocol strings | `public/404.html`, `src/lib/router.tsx` | Added strict `sanitizeRoutePath()` blocking `javascript:`, `data:`, `http(s):`, `//`, and non-route characters; cleaned `public/404.html` path segment extraction |
| **Low** | Unbounded `rateStore` IP map growth under long uptime / distributed traffic | `server.ts` | Added `pruneRateStore()` pruning expired entries and capping at 10,000 tracked records |
| **Low** | Missing explicit `sourcemap: false` and `minify` guarantee in Vite config | `vite.config.ts` | Explicitly set `build: { sourcemap: false, minify: "esbuild", target: "es2020" }` |
| **Low** | Client-side media/PDF tools lacked upload size caps & preview object URL revocation | `src/tools/MediaPdfTools.tsx` | Enforced 25 MB max image / 50 MB max PDF / 20-PDF merge limit + `URL.revokeObjectURL` cleanup |
| **Low** | Markdown HTML sanitizer did not explicitly forbid embed/form/style tags | `src/tools/DeveloperTools.tsx` | Added `FORBID_TAGS`, `FORBID_ATTR`, and `ALLOWED_URI_REGEXP` rules to `DOMPurify.sanitize()` |
| **Low** | Web3Forms UI lacked hidden `botcheck` honeypot, field length caps, and submit cooldown | `src/components/Web3FormCard.tsx`, `src/lib/web3forms.ts` | Added hidden `botcheck` honeypot checkbox, 10s submit cooldown, and string length limits |
| **Low** | `.gitignore` did not exclude `*.zip`, `*.pem`, `*.key`, `server.js`, `.vite/` | `.gitignore` | Updated `.gitignore` to block archive and key artifacts from git commits |

---

## 4. Safeguards Already Confirmed Working
- **Zero Exposed Secret Keys**: `GEMINI_API_KEY` is read strictly on the server inside `server.ts` and excluded from `dist/` and production client bundles. Note: Web3Forms access key `ac7cf9c0-80fd-426f-951c-94122181955f` is an intentionally public client routing token designed for static HTML forms.
- **No Fake Admin Auth or Stored Passwords**: `/admin` is read-only; `/login` and `/register` transmit zero credentials and never store passwords in `localStorage`.
- **Safe External Links**: All `target="_blank"` outbound links enforce `rel="noopener noreferrer"` (plus `sponsored` on affiliate listings).
- **Zero Known Dependency Vulnerabilities**: Both `npm audit --omit=dev` (225 packages) and `bun audit` (298 packages) reported **0 vulnerabilities**.
- **Preview Iframe Compatibility Note**: `X-Frame-Options: DENY` is intentionally omitted on the preview server so AI Studio iframe previews continue rendering cleanly; when self-hosting `server.ts` independently, owners may add `frame-ancestors 'self'` to CSP if embedding is unwanted.
