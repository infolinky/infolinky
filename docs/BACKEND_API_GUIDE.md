# Backend & AI API Setup Guide

## Architecture Separation
InfoLinky separates static browser utilities from server-side AI operations:
- **Static Frontend (GitHub Pages)**: All 27 client-side tools work with **$0/month** hosting.
- **Separately Hosted Node.js Backend (`server.ts`)**: Required for all AI features (**8 standard server AI tools** via `/api/ai/run` and `/api/ai/chat`, plus **1 AI Image Generator** via `/api/ai/image` requiring a billing-enabled API key), rate limiting, and future database/payment webhooks.

## Environment Variables
- `GEMINI_API_KEY` — Kept strictly server-side in `process.env`. Never prefix with `VITE_`.
- `PORT` — Defaults to `3000`.
- `VITE_API_BASE_URL` — Leave blank when frontend and backend share the same origin; set to your deployed API origin (e.g. `https://infolinky-api.onrender.com`) when the frontend is hosted separately on GitHub Pages.

## Rate Limiting & Usage Controls
`server.ts` enforces an IP-based sliding-window rate limiter:
- **15 requests / minute** per IP (`429` with `Retry-After`)
- **60 requests / day** per IP on the free tier

For production multi-instance scaling, replace the in-memory `Map` in `server.ts` with Redis (e.g., Upstash Redis free tier) and attach authenticated user IDs.

## Models & Costs
- **Text AI Tools (`gemini-4-hydrogen`)**: Fast, cost-efficient model suitable for writing, summarizing, rewriting, and chat. Works with standard Gemini API keys within Google's published free/pay-as-you-go limits.
- **Image Generation (`gemini-3.1-flash-lite-image`)**: Requires a billing-enabled (paid tier) Gemini API key. Without billing enabled, `/api/ai/image` returns an explicit HTTP `402` notice instead of faking results.

## Affordable Hosting Options for `server.ts`
| Provider | Free / Starter Tier | Notes |
| --- | --- | --- |
| **Render** | Free Web Service (spins down on idle) / $7 mo Starter | Easy Node 22 deployment from GitHub |
| **Railway** | $5/mo Hobby usage credit | Persistent uptime, easy Postgres add-on |
| **Google Cloud Run** | Generous monthly free invocations | Scale-to-zero containers, native Gemini compatibility |
| **Fly.io** | Pay-as-you-go small VMs (~$2–$5/mo) | Low latency global regions |
