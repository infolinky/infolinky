# Monetization, Affiliate & Payment Gateway Guide

## 1. Web3Forms Setup (Contact, Advertise, Tool & Partner Forms)
1. Go to [web3forms.com](https://web3forms.com/) and enter `aliraza.kgm@gmail.com` to receive your public access key.
2. Add `VITE_WEB3FORMS_ACCESS_KEY=your-public-key` to `.env` or GitHub Actions build variables.
3. Web3Forms delivers validated submissions directly to `aliraza.kgm@gmail.com` without needing a custom SMTP server.

## 2. Updating Affiliate Tracking Links
- All affiliate listings live in `src/data/affiliates.ts`.
- Currently they point to verified official vendor affiliate portals (`Owner Tracking ID Pending`).
- Once approved in Impact, PartnerStack, Systeme.io, Amazon Associates, CJ, ShareASale, or ClickBank, replace `officialProgramUrl` with your approved tracking URL and update `ownerTrackingStatus`.

## 3. Direct Advertising Workflow (`/advertise`)
- Placement inventory is centrally configured in `src/config/siteConfig.ts` (`advertisingPackages`), separating recurring display campaigns (`14, 30, 60, or 90 Days`) from one-time Sponsored Editorial Reviews (`rel="sponsored"`).
- All placements default to `"Request a Quote"` pricing; never invent public rates without owner confirmation.
- Campaigns never auto-publish; review creative URLs manually, send an invoice, and publish only after cleared payment.

## 4. Payment Gateways for Pakistan & International Customers
InfoLinky never stores credit card numbers directly. Choose one or both of the following verified architectures before enabling paid subscriptions or digital product checkouts:

1. **Global Merchant of Record (Recommended for USA/UK/EU/AU sales from Pakistan)**:
   - **Lemon Squeezy** or **Paddle**: Handles global cards, Apple Pay, PayPal, and international VAT/sales tax compliance, settling payouts to Pakistani founders via **Payoneer** or **Wise**.
2. **Local Pakistan PKR Checkout**:
   - **Safepay** or **PayFast PK**: Supports local Pakistani bank accounts, Visa/Mastercard, JazzCash, and EasyPaisa.
3. **Webhook Entitlement Verification**:
   - Connect provider webhooks to a dedicated backend endpoint (`POST /api/webhooks/payment`) that verifies cryptographic signatures before activating user membership plans in your database (PostgreSQL / Firestore).
