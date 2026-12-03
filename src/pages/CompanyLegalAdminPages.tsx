import { useEffect, useState } from "react";
import { Shield, CheckCircle2, AlertTriangle, Server } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { ALL_TOOLS, BROWSER_TOOLS, AI_TOOLS } from "../data/toolsCatalog";
import { MARKETPLACE_CATEGORIES, MARKETPLACE_PRODUCTS, PRODUCT_COMPARISONS } from "../data/marketplace";
import { SOFTWARE_REVIEWS } from "../data/editorial";
import { AFFILIATE_PROGRAMS } from "../data/affiliates";
import { fetchAiHealth, AiHealthStatus } from "../lib/aiClient";
import { usePageMeta } from "../lib/seo";
import { AppLink } from "../lib/router";
import { Web3FormCard } from "../components/Web3FormCard";

/* ABOUT */
export function AboutPage() {
  usePageMeta({
    title: "About InfoLinky",
    description:
      "Learn about InfoLinky's mission: practical browser utilities, transparent AI workflows, and honest digital business research.",
    path: "/about",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Platform Identity</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">About InfoLinky</h1>
      </div>

      <div className="space-y-4 text-base text-slate-700 leading-relaxed">
        <p>
          <strong>InfoLinky</strong> (<code className="text-sm font-mono">infolinky.github.io</code>) is an independent digital marketplace, web utilities suite, AI workflow hub, and digital business intelligence platform founded by {SITE_CONFIG.ownerName} for creators, marketers, developers, and small teams globally.
        </p>
        <p>
          Our engineering principle is simple: simple daily tasks—counting words, formatting JSON, generating QR codes, compressing images, or merging PDFs—should run directly in your browser without mandatory logins or tracking bloat.
        </p>
        <p>
          Where external AI models are helpful (long-form drafting, rewriting, multi-turn research), InfoLinky routes requests through a rate-limited server backend so secret API credentials never touch browser bundles.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-2">
        <h2 className="text-base font-bold text-[#101C35]">Direct Contact</h2>
        <p className="text-sm text-slate-600">
          Owner & Editorial Inquiries:{" "}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#2563EB] font-semibold hover:underline">
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      </div>
    </div>
  );
}

/* CONTACT & ALL WEB3FORMS INQUIRIES */
export function ContactPage() {
  usePageMeta({
    title: "Contact & Forms – Inquiries, Tool Requests & Partnerships",
    description:
      "Contact InfoLinky via Web3Forms for general inquiries, AI tool submissions, feature requests, feedback, or business partnerships.",
    path: "/contact",
  });

  const [tab, setTab] = useState<"contact" | "submit-tool" | "request-tool" | "partnership" | "feedback">("contact");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Web3Forms Integration</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Contact InfoLinky</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Choose the appropriate form below. Validated submissions route directly to {SITE_CONFIG.contactEmail} via Web3Forms once your access key is configured.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F8FAFC] border border-slate-200">
        {[
          { id: "contact", label: "Contact Us" },
          { id: "submit-tool", label: "Submit AI Tool" },
          { id: "request-tool", label: "Request a Tool" },
          { id: "partnership", label: "Partnership Inquiry" },
          { id: "feedback", label: "Platform Feedback" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === t.id ? "bg-white text-[#101C35] shadow-sm border border-slate-200" : "text-slate-600 hover:text-[#101C35]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        {tab === "contact" && (
          <Web3FormCard
            formType="general-contact"
            subjectPrefix="[InfoLinky Contact]"
            submitLabel="Send Message"
            fields={[
              { name: "name", label: "Your Name", type: "text", required: true, placeholder: "Full name" },
              { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@example.com" },
              { name: "subject", label: "Topic", type: "text", required: true, placeholder: "General question or support" },
              { name: "message", label: "Message", type: "textarea", required: true, placeholder: "How can we help?" },
            ]}
          />
        )}

        {tab === "submit-tool" && (
          <Web3FormCard
            formType="submit-ai-tool"
            subjectPrefix="[InfoLinky Submit Tool]"
            submitLabel="Submit Tool for Review"
            fields={[
              { name: "name", label: "Founder / Submitter Name", type: "text", required: true },
              { name: "email", label: "Contact Email", type: "email", required: true },
              { name: "toolName", label: "Tool Name", type: "text", required: true },
              { name: "toolUrl", label: "Official Tool URL", type: "url", required: true, placeholder: "https://..." },
              {
                name: "pricingModel",
                label: "Pricing Model",
                type: "select",
                options: ["Free", "Freemium", "Paid Subscription", "Open Source"],
              },
              { name: "description", label: "Tool Capabilities & Documentation", type: "textarea", required: true },
            ]}
          />
        )}

        {tab === "request-tool" && (
          <Web3FormCard
            formType="request-tool"
            subjectPrefix="[InfoLinky Tool Request]"
            submitLabel="Request New Utility"
            fields={[
              { name: "name", label: "Your Name", type: "text", required: true },
              { name: "email", label: "Email Address", type: "email", required: true },
              { name: "requestedTool", label: "Requested Utility Name", type: "text", required: true, placeholder: "e.g., CSV to JSON Converter" },
              { name: "useCase", label: "Required Inputs & Outputs", type: "textarea", required: true },
            ]}
          />
        )}

        {tab === "partnership" && (
          <Web3FormCard
            formType="partnership-inquiry"
            subjectPrefix="[InfoLinky Partnership]"
            submitLabel="Send Partnership Proposal"
            fields={[
              { name: "name", label: "Contact Name", type: "text", required: true },
              { name: "email", label: "Business Email", type: "email", required: true },
              { name: "company", label: "Company / Brand", type: "text", required: true },
              { name: "website", label: "Website URL", type: "url", required: true, placeholder: "https://" },
              { name: "proposal", label: "Partnership Scope", type: "textarea", required: true },
            ]}
          />
        )}

        {tab === "feedback" && (
          <Web3FormCard
            formType="feedback"
            subjectPrefix="[InfoLinky Feedback]"
            submitLabel="Send Feedback"
            fields={[
              { name: "name", label: "Your Name", type: "text", required: true },
              { name: "email", label: "Email Address", type: "email", required: true },
              {
                name: "area",
                label: "Feedback Area",
                type: "select",
                options: ["Browser Tools", "AI Tools", "Affiliate Directory", "Performance / Mobile UX", "Bug Report"],
              },
              { name: "feedback", label: "Details", type: "textarea", required: true },
            ]}
          />
        )}
      </div>
    </div>
  );
}

/* ADMIN & ARCHITECTURE CONSOLE (TRANSPARENT READ-ONLY CONFIGURATION & BLUEPRINT) */
export function AdminArchitecturePage() {
  usePageMeta({
    title: "Owner Console & Platform Architecture",
    description:
      "Inspect live InfoLinky configuration status, AI backend readiness, AdSense slots, and required backend architecture for admin operations.",
    path: "/admin",
  });

  const [aiHealth, setAiHealth] = useState<AiHealthStatus | null>(null);

  useEffect(() => {
    fetchAiHealth().then(setAiHealth);
  }, []);

  const checks = [
    {
      name: `Browser Utilities (${BROWSER_TOOLS.length} Free Tools)`,
      status: "Operational (Static & Server)",
      ok: true,
      detail:
        "Includes 21 original tools + 6 new utilities (Currency Converter, Text Cleaner, Base64, URL Encoder, Age & BMI Calculators).",
    },
    {
      name: "Separately Hosted Node.js Gemini AI Proxy (/api/ai/*)",
      status: aiHealth?.aiConfigured ? "Active (Key Configured)" : aiHealth?.reachable ? "Server Running (GEMINI_API_KEY Unset)" : "Static Mode (Separately Hosted Node.js Backend Required)",
      ok: Boolean(aiHealth?.aiConfigured),
      detail: `Requires a separately hosted Node.js backend (server.ts) keeping GEMINI_API_KEY server-side for 8 standard server AI tools plus 1 AI Image Generator requiring a billing-enabled API key.`,
    },
    {
      name: "Web3Forms Delivery",
      status: SITE_CONFIG.web3forms.accessKey ? "Access Key Configured" : "Awaiting Public Access Key",
      ok: Boolean(SITE_CONFIG.web3forms.accessKey),
      detail: `Routes Contact, Advertise, Newsletter, Tool Submission, and Affiliate forms to ${SITE_CONFIG.contactEmail}.`,
    },
    {
      name: "Google Analytics 4, Search Console & AdSense",
      status:
        SITE_CONFIG.google.ga4MeasurementId ||
        SITE_CONFIG.google.searchConsoleVerification ||
        SITE_CONFIG.google.adsenseClientId
          ? "Configured"
          : "Awaiting Measurement ID / Verification / AdSense Approval",
      ok: Boolean(
        SITE_CONFIG.google.ga4MeasurementId ||
          SITE_CONFIG.google.searchConsoleVerification ||
          SITE_CONFIG.google.adsenseClientId
      ),
      detail:
        "GA4, Google Search Console verification, and AdSense use configurable placeholders (VITE_GA4_MEASUREMENT_ID, VITE_GSC_VERIFICATION, VITE_ADSENSE_*) and remain disabled until real credentials are configured.",
    },
    {
      name: "Marketplace Auth, Orders & Admin Mutations",
      status: "Backend Database & Auth Required",
      ok: false,
      detail:
        "No admin passwords or fake orders live in client code. Cart & Wishlist persist locally via localStorage until PostgreSQL/Firestore + server auth are connected.",
    },
  ];

  const adminModules = [
    { name: "Tools", source: "src/data/toolsCatalog.ts", count: `${ALL_TOOLS.length} Tools (${BROWSER_TOOLS.length} Free + 8 Server AI + 1 Paid-Key Image AI)` },
    { name: "Products", source: "src/data/marketplace.ts", count: `${MARKETPLACE_PRODUCTS.length} Marketplace Listings` },
    { name: "Categories", source: "src/data/marketplace.ts", count: `${MARKETPLACE_CATEGORIES.length} Main Categories` },
    { name: "Reviews & Comparisons", source: "src/data/editorial.ts & marketplace.ts", count: `${SOFTWARE_REVIEWS.length} Reviews · ${PRODUCT_COMPARISONS.length} Matrices` },
    { name: "Affiliate Links", source: "src/data/affiliates.ts", count: `${AFFILIATE_PROGRAMS.length} Partner Programs` },
    { name: "Resources & eBook", source: "src/data/editorial.ts", count: "Downloads + Systeme.io Funnel" },
    { name: "Website Settings", source: "src/config/siteConfig.ts", count: "URLs, Contact, GA4, GSC, Web3Forms" },
    { name: "Advertisements", source: "src/config/siteConfig.ts & AdSlot.tsx", count: `${SITE_CONFIG.advertisingPackages.length} Ad Packages` },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#FF9900] uppercase tracking-wider mb-2">Security-First Owner Console</p>
        <h1 className="text-3xl font-bold tracking-tight text-[#101C35]">Platform Status &amp; Admin Architecture</h1>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl">
          Read-only owner overview for {SITE_CONFIG.ownerName} inspecting live environment integrations, catalog counts, image assets, and future backend management modules without exposing secret keys.
        </p>
      </div>

      <div className="space-y-3">
        {checks.map((c) => (
          <div key={c.name} className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {c.ok ? (
                <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <h2 className="text-sm font-bold text-[#101C35]">{c.name}</h2>
                <p className="text-xs text-slate-600 mt-1">{c.detail}</p>
              </div>
            </div>
            <span className={`text-xs font-mono font-semibold whitespace-nowrap ${c.ok ? "text-[#059669]" : "text-amber-700"}`}>
              {c.status}
            </span>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#101C35]">Marketplace Content &amp; Future Admin Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {adminModules.map((mod) => (
            <div key={mod.name} className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-sm font-bold text-[#101C35]">{mod.name}</p>
              <p className="text-xs font-semibold text-[#059669]">{mod.count}</p>
              <p className="text-[11px] font-mono text-slate-500">{mod.source}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-700">
        <div className="flex items-center gap-2 font-bold text-[#101C35]">
          <Shield className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
          <span>Full Admin Dashboard Roadmap (Backend Required)</span>
        </div>
        <p className="text-xs leading-relaxed">
          When deploying a persistent database (PostgreSQL via Cloud SQL / Supabase or Firestore) alongside Firebase Auth or OAuth, these 8 modules route to authenticated admin endpoints for adding/editing tools, updating marketplace products and affiliate links, approving direct ads, and exporting usage records.
        </p>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 pt-1">
          <Server className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reference guides: /docs/BACKEND_API_GUIDE.md, /docs/GOOGLE_INTEGRATIONS.md &amp; /docs/MONETIZATION_PAYMENT_GUIDE.md</span>
        </div>
      </div>
    </div>
  );
}

/* LEGAL PAGES */
function LegalShell({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  usePageMeta({
    title,
    description: `${title} for InfoLinky (${SITE_CONFIG.websiteUrl}).`,
    path,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="pb-5 border-b border-slate-200">
        <h1 className="text-3xl font-bold tracking-tight text-[#101C35]">{title}</h1>
        <p className="text-xs text-slate-500 mt-1">Last updated: November 2026 · Contact: {SITE_CONFIG.contactEmail}</p>
      </div>
      <div className="space-y-4 text-sm text-slate-700 leading-relaxed">{children}</div>
    </div>
  );
}

export function AffiliateDisclosurePage() {
  return (
    <LegalShell title="Affiliate Disclosure" path="/affiliate-disclosure">
      <p>
        InfoLinky participates in affiliate marketing programs and partner networks to support free access to our browser utilities and editorial guides.
      </p>
      <p>
        When you click an affiliate link or partner referral link on InfoLinky and complete a qualifying signup or purchase, we may earn a commission at no additional cost to you.
      </p>
      <p>
        Currently, directory listings display official vendor URLs marked as pending owner tracking IDs until approved partner URLs are added. Editorial reviews reflect honest strengths and limitations regardless of affiliate relationships.
      </p>
      <p>
        Sponsored articles and direct advertisements are explicitly labeled and reviewed manually prior to publication.
      </p>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" path="/privacy-policy">
      <p>
        <strong>Local Tool Processing:</strong> Browser-native utilities (including Word Counter, JSON Formatter, Password Generator, QR Generator, Image Resizer/Compressor/Converter, and PDF Merge/Split) process your text, images, and PDF files strictly inside your browser memory. InfoLinky does not upload those files to any server.
      </p>
      <p>
        <strong>AI Tools:</strong> When using server-backed AI assistants, your submitted prompt is transmitted over HTTPS to our backend server and forwarded to the configured AI provider solely to generate your response. Do not submit sensitive passwords, government IDs, or payment card numbers into AI prompts.
      </p>
      <p>
        <strong>Contact & Advertising Forms:</strong> Form submissions use Web3Forms to deliver your inquiry to {SITE_CONFIG.contactEmail}. We use submitted contact details only to respond to your request.
      </p>
      <p>
        <strong>Analytics & Advertising:</strong> Google Analytics 4 and Google AdSense scripts load only when valid publisher/measurement IDs are configured by the site owner.
      </p>
    </LegalShell>
  );
}

export function CookiePolicyPage() {
  return (
    <LegalShell title="Cookie Policy" path="/cookie-policy">
      <p>
        InfoLinky's core browser utilities operate without setting tracking cookies.
      </p>
      <p>
        If Google Analytics 4 or Google AdSense is enabled in future site configuration, third-party cookies may be used to measure aggregate traffic or serve relevant ads in compliance with applicable regional consent laws (GDPR/UK/CCPA).
      </p>
      <p>
        You can clear or block cookies at any time via your browser privacy settings.
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms and Conditions" path="/terms">
      <p>
        By accessing InfoLinky ({SITE_CONFIG.websiteUrl}), you agree to use our utilities and AI tools responsibly and in compliance with applicable laws.
      </p>
      <p>
        <strong>Intellectual Property &amp; Copyright:</strong> © {new Date().getFullYear()} InfoLinky ({SITE_CONFIG.ownerName}). All original branding, page copy, editorial guides, custom SVG marks, curated catalog data, and visual layout are proprietary works of InfoLinky unless explicitly licensed otherwise. Unauthorized bulk scraping, cloning, automated mirroring, or commercial redistribution of this marketplace is prohibited. Note that browser-side HTML, CSS, and JavaScript remain inspectable by standard web browsers, while server-side AI orchestration and private keys reside exclusively on secured backend infrastructure.
      </p>
      <p>
        <strong>Acceptable Security Conduct:</strong> You may not attempt denial-of-service floods, automated bot spam, prompt-injection abuse against rate-limited AI endpoints, or bypasses of usage quotas. Abuse triggers automatic HTTP rate throttling.
      </p>
      <p>
        <strong>No Warranty:</strong> All calculators, text utilities, PDF/image tools, and AI outputs are provided "as is" without warranty of fitness for legal, financial, medical, or mission-critical engineering decisions. Always verify critical outputs independently.
      </p>
      <p>
        <strong>Advertising &amp; Memberships:</strong> Direct advertising requests require manual owner approval and verified payment confirmation prior to publication. Future paid membership features are governed by verified payment provider terms.
      </p>
    </LegalShell>
  );
}

/* CUSTOM 404 PAGE */
export function NotFoundPage() {
  usePageMeta({
    title: "404 – Page Not Found",
    description: "The requested page could not be found on InfoLinky.",
    path: "/404",
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
      <p className="text-sm font-mono font-bold text-[#2563EB]">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-[#101C35]">Page Not Found</h1>
      <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
        The URL you visited does not exist or may have moved. Explore our tools directory or return to the homepage.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <AppLink
          to="/"
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
        >
          Back to Homepage
        </AppLink>
        <AppLink
          to="/ai-tools"
          className="px-5 py-2.5 rounded-lg border border-slate-300 text-[#101C35] text-sm font-semibold hover:border-[#2563EB]"
        >
          Browse All Tools
        </AppLink>
      </div>
    </div>
  );
}
