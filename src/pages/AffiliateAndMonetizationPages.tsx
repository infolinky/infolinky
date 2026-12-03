import { useMemo, useState } from "react";
import { Search, ExternalLink, Check, ShieldAlert, AlertCircle, Link2, AlertTriangle } from "lucide-react";
import { AFFILIATE_PROGRAMS } from "../data/affiliates";
import { SITE_CONFIG } from "../config/siteConfig";
import { usePageMeta } from "../lib/seo";
import { AppLink } from "../lib/router";
import { Web3FormCard } from "../components/Web3FormCard";
import { AdSlot } from "../components/AdSlot";
import { validateVerifiedExternalUrl } from "../lib/vendorLinks";

/* AFFILIATE PROGRAMS DIRECTORY */
export function AffiliateProgramsPage() {
  usePageMeta({
    title: "Affiliate Programs Directory – Verified Partner Listings",
    description:
      "Compare official SaaS, hosting, design, and affiliate network programs including Semrush, Systeme.io, Hostinger, Canva, Impact, and Amazon Associates.",
    path: "/affiliate-programs",
  });

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "SEO & Marketing", "Funnels & Email", "Web Hosting", "Design & Assets", "Affiliate Networks"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AFFILIATE_PROGRAMS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.bestFor.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#2563EB] mb-2">Verified Official Program Directory</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Affiliate Programs Directory</h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Curated software and network programs evaluated for creators and digital businesses. Always confirm live commission rates directly on each official partner portal.
          </p>
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Semrush, Hostinger, Impact..."
            className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm"
          />
        </div>
      </div>

      {/* Mandatory Affiliate Disclosure */}
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-xs text-slate-700 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p>
          <strong className="text-[#101C35]">Affiliate Disclosure:</strong> Links currently point to official vendor partner portals as transparent placeholders until approved owner tracking IDs are supplied. See our{" "}
          <AppLink to="/affiliate-disclosure" className="text-[#2563EB] underline font-medium">
            full Affiliate Disclosure
          </AppLink>
          .
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F8FAFC] border border-slate-200">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              category === c ? "bg-white text-[#101C35] shadow-sm border border-slate-200" : "text-slate-600 hover:text-[#101C35]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((prog) => {
          const portalCheck = validateVerifiedExternalUrl(prog.officialProgramUrl);
          return (
          <article key={prog.id} className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                <span>{prog.category}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="text-amber-700 font-medium">{prog.ownerTrackingStatus}</span>
              </p>
              <h2 className="text-xl font-bold text-[#101C35]">{prog.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{prog.summary}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <dt className="text-slate-500">Commission Structure</dt>
                  <dd className="font-medium text-[#101C35] mt-0.5">{prog.commissionNote}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Cookie / Attribution</dt>
                  <dd className="font-medium text-[#101C35] mt-0.5">{prog.cookieWindowNote}</dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div>
                  <p className="font-semibold text-[#059669] mb-1">Key Strengths</p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600">
                    {prog.pros.map((pro, i) => (
                      <li key={i}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-slate-700 mb-1">Considerations</p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600">
                    {prog.considerations.map((con, i) => (
                      <li key={i}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 truncate">Best for: {prog.bestFor}</span>
              {portalCheck.status === "verified" ? (
                <a
                  href={portalCheck.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#101C35] hover:bg-[#1e3159] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-xs font-semibold text-amber-900 whitespace-nowrap shrink-0">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Link Unavailable</span>
                </span>
              )}
            </div>
          </article>
          );
        })}
      </div>

      {/* Comparison Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#101C35]">Side-by-Side Program Comparison</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs text-slate-600">
              <tr>
                <th className="py-3 px-4 font-semibold">Program</th>
                <th className="py-3 px-4 font-semibold">Category</th>
                <th className="py-3 px-4 font-semibold">Best Audience</th>
                <th className="py-3 px-4 font-semibold">Link Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {AFFILIATE_PROGRAMS.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-[#101C35]">{p.name}</td>
                  <td className="py-3 px-4 text-slate-600">{p.category}</td>
                  <td className="py-3 px-4 text-slate-600">{p.bestFor}</td>
                  <td className="py-3 px-4 text-xs text-amber-700">Official URL (Tracking Pending)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* AFFILIATE MARKETING & REFERRAL SYSTEM ARCHITECTURE */
export function AffiliateMarketingPage() {
  usePageMeta({
    title: "Affiliate Marketing Guides & InfoLinky Referral Architecture",
    description:
      "Learn practical affiliate marketing strategies and preview InfoLinky's partner referral architecture and application form.",
    path: "/affiliate-marketing",
  });

  const [partnerCode, setPartnerCode] = useState("CREATOR25");
  const sampleRefUrl = `${SITE_CONFIG.websiteUrl}?ref=${encodeURIComponent(partnerCode.trim() || "PARTNER")}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Affiliate Strategy & Partner Architecture</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">
          Affiliate Marketing & Partner Referral Program
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
          Actionable guides for ethical affiliate publishing alongside the technical architecture for InfoLinky's upcoming in-house referral program.
        </p>
      </div>

      {/* Honest System Status Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3 text-sm text-amber-950">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
        <div>
          <p className="font-semibold">Partner Tracking & Payout Status: Architecture Ready (Backend Setup Required)</p>
          <p className="mt-1 text-xs leading-relaxed">
            Live referral attribution cookies, conversion ledgers, and automated payouts will activate only after a hosted database (e.g., PostgreSQL/Firestore), server authentication, and verified payment processor are connected.
          </p>
        </div>
      </div>

      {/* Interactive Referral Link Format Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#101C35]">01. Referral Link Structure & Workflow</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Test how InfoLinky referral links will format partner attribution parameters once backend tracking is enabled:
          </p>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sample Partner Code</label>
            <input
              type="text"
              value={partnerCode}
              onChange={(e) => setPartnerCode(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono"
            />
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 text-xs font-mono text-[#2563EB] break-all flex items-center gap-2">
            <Link2 className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>{sampleRefUrl}</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600 pt-2">
            <li>1. Partner submits registration & manual quality review.</li>
            <li>2. Server generates signed referral code + tracks attribution events in DB.</li>
            <li>3. Admin dashboard audits conversions for self-referral or chargeback fraud before approving payout requests.</li>
          </ul>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#101C35]">02. Affiliate Marketing Best Practices</h2>
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong>Solve the workflow first:</strong> High-trust sites attract visitors through genuinely useful utilities (calculators, formatters, templates) and recommend software only where it directly completes the job.
            </p>
            <p>
              <strong>Disclose clearly:</strong> Every page containing affiliate links must display an unambiguous disclosure in plain English per FTC, UK ASA, and EU guidelines.
            </p>
            <p>
              <strong>Compare limitations honestly:</strong> Stating who should <em>not</em> buy a tool builds long-term reader trust and reduces refund reversals.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Inquiry Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#101C35] mb-2">Apply for InfoLinky Affiliate Partner Waitlist</h2>
        <p className="text-sm text-slate-600 mb-6">
          Submit your website, YouTube channel, or newsletter details. Applications are reviewed manually before partner onboarding opens.
        </p>
        <Web3FormCard
          formType="affiliate-inquiry"
          subjectPrefix="[InfoLinky Affiliate Partner Inquiry]"
          submitLabel="Submit Partner Application"
          fields={[
            { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Sara Ahmed" },
            { name: "email", label: "Email Address", type: "email", required: true, placeholder: "sara@domain.com" },
            { name: "website", label: "Website or Channel URL", type: "url", required: true, placeholder: "https://yoursite.com" },
            {
              name: "promotionChannel",
              label: "Primary Promotion Channel",
              type: "select",
              options: ["Blog / SEO Content", "YouTube / Video", "Email Newsletter", "Agency Client Referrals", "Social Community"],
            },
            { name: "notes", label: "Audience & Promotion Plan", type: "textarea", required: true, placeholder: "Describe your audience regions and how you plan to feature InfoLinky tools..." },
          ]}
        />
      </section>
    </div>
  );
}

/* ADVERTISE WITH US */
export function AdvertisePage() {
  usePageMeta({
    title: "Advertise on InfoLinky – Direct Campaigns & Sponsored Reviews",
    description:
      "Request 14, 30, 60, or 90-day recurring advertising campaigns or one-time disclosed Sponsored Editorial Reviews on InfoLinky. Request a Quote pricing with manual review.",
    path: "/advertise",
  });

  const [campaignTrack, setCampaignTrack] = useState<"recurring" | "one-time">("recurring");

  const recurringPackages = useMemo(
    () => SITE_CONFIG.advertisingPackages.filter((pkg) => pkg.campaignCategory === "recurring-campaign"),
    []
  );

  const oneTimePackages = useMemo(
    () => SITE_CONFIG.advertisingPackages.filter((pkg) => pkg.campaignCategory === "one-time-editorial"),
    []
  );

  const selectTrackAndScroll = (track: "recurring" | "one-time") => {
    setCampaignTrack(track);
    const el = document.getElementById("advertise-request-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const formFields = useMemo(
    () => [
      { name: "businessName", label: "Business / Company Name", type: "text" as const, required: true, placeholder: "Acme SaaS Ltd." },
      { name: "contactPerson", label: "Contact Person", type: "text" as const, required: true, placeholder: "Jordan Taylor" },
      { name: "email", label: "Business Email", type: "email" as const, required: true, placeholder: "marketing@acmesaas.com" },
      { name: "websiteUrl", label: "Target Website URL", type: "url" as const, required: true, placeholder: "https://acmesaas.com" },
      {
        name: "adType",
        label: "Campaign Format",
        type: "select" as const,
        required: true,
        options:
          campaignTrack === "recurring"
            ? [
                "Homepage Feature Banner Campaign",
                "AI Tools Directory Placement",
                "Article & Tool Sidebar Advertisement",
                "Marketplace Category Banner Campaign",
              ]
            : [
                "One-Time Sponsored Editorial Review",
                "One-Time Sponsored Tutorial / Walkthrough",
              ],
      },
      {
        name: "preferredPlacement",
        label: "Preferred Placement",
        type: "select" as const,
        required: true,
        options:
          campaignTrack === "recurring"
            ? [
                "Homepage Mid Banner (970x250 / 320x100)",
                "AI Tools Directory Top Slot (728x90)",
                "Tool / Article Sidebar Slot (300x250)",
                "In-Article Display Placement",
              ]
            : [
                "Software Reviews Hub (One-Time Publication)",
                "Digital Resources & Guides Hub (One-Time Publication)",
              ],
      },
      {
        name: "duration",
        label: campaignTrack === "recurring" ? "Campaign Duration" : "Publication Schedule",
        type: "select" as const,
        required: true,
        options:
          campaignTrack === "recurring"
            ? ["14 Days", "30 Days", "60 Days", "90 Days"]
            : ["One-Time Editorial Publication"],
      },
      {
        name: "budget",
        label: "Proposed Budget (USD) or Quote Request",
        type: "text" as const,
        required: true,
        placeholder: "Enter USD amount (e.g. 300 USD) or Request a Quote",
      },
      {
        name: "creativeUrl",
        label: "Creative Asset Link (Optional)",
        type: "url" as const,
        placeholder: "https://example.com/creative-asset.png",
      },
      {
        name: "campaignDescription",
        label: "Campaign Description & Goals",
        type: "textarea" as const,
        required: true,
        placeholder:
          campaignTrack === "recurring"
            ? "Describe your product, target geography (USA, UK, AU, EU, etc.), desired start date, and landing page details..."
            : "Describe the product to be reviewed, target audience, key workflows to evaluate, and disclosure contact details...",
      },
      {
        name: "policyConfirmed",
        label: "Mandatory Review & Settlement Policy",
        type: "checkbox" as const,
        required: true,
        checkboxLabel:
          'I confirm this inquiry is a "Request a Quote" submission. No advertisement or review publishes automatically; manual owner approval and verified invoice settlement are required prior to publication, and applicable paid links carry rel="sponsored".',
      },
    ],
    [campaignTrack]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Direct B2B Advertising &amp; Sponsorships</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Advertise on InfoLinky</h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
          Reach builders, SEO practitioners, writers, and digital business owners across the USA, UK, Australia, Europe, and worldwide. All pricing is provided via Request a Quote following manual review.
        </p>
      </div>

      {/* Placement Inventory: Clearly Separated Recurring Campaigns vs One-Time Sponsored Editorial Reviews */}
      <section className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">Option 1 · Fixed-Term Display &amp; Directory Runs</p>
              <h2 className="text-xl font-bold text-[#101C35]">Recurring Advertising Campaigns (14, 30, 60, or 90 Days)</h2>
            </div>
            <span className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
              Pricing: Request a Quote
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recurringPackages.map((pkg) => (
              <div key={pkg.id} className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-[#101C35]">{pkg.name}</h3>
                    <span className="text-[11px] font-mono text-[#2563EB] font-semibold whitespace-nowrap">{pkg.durationOptions}</span>
                  </div>
                  <p className="text-sm text-slate-600">{pkg.description}</p>
                  <dl className="pt-2 border-t border-slate-100 text-xs space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Placement</dt>
                      <dd className="font-medium text-[#101C35] text-right">{pkg.placement}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Dimensions</dt>
                      <dd className="font-mono text-[#101C35] text-right">{pkg.dimensions}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Available Terms</dt>
                      <dd className="font-medium text-[#101C35] text-right">{pkg.durationOptions}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Pricing</dt>
                      <dd className="font-semibold text-amber-700 text-right">{pkg.configuredPrice}</dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => selectTrackAndScroll("recurring")}
                  className="w-full py-2 px-3 rounded-lg border border-slate-300 hover:border-[#2563EB] hover:text-[#2563EB] text-xs font-semibold text-[#101C35] transition-colors cursor-pointer"
                >
                  Request Recurring Campaign Quote
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#059669]">Option 2 · Dedicated One-Time Editorial Publication</p>
              <h2 className="text-xl font-bold text-[#101C35]">One-Time Sponsored Editorial Reviews</h2>
            </div>
            <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5">
              Includes <code className="font-mono">rel="sponsored"</code> &amp; Disclosure
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {oneTimePackages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-bold text-[#101C35]">{pkg.name}</h3>
                    <span className="text-xs font-mono font-semibold text-[#059669]">{pkg.durationOptions}</span>
                  </div>
                  <p className="text-sm text-slate-600">{pkg.description}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-2 border-t border-slate-100 text-xs">
                    <span>
                      <strong className="text-slate-500 font-medium">Placement:</strong>{" "}
                      <span className="text-[#101C35] font-medium">{pkg.placement}</span>
                    </span>
                    <span>
                      <strong className="text-slate-500 font-medium">Format:</strong>{" "}
                      <span className="font-mono text-[#101C35]">{pkg.dimensions}</span>
                    </span>
                    <span>
                      <strong className="text-slate-500 font-medium">Pricing:</strong>{" "}
                      <span className="font-semibold text-amber-700">{pkg.configuredPrice}</span>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => selectTrackAndScroll("one-time")}
                  className="px-4 py-2.5 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Sponsored Review Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manual Approval, Pending AdSense & Disclosure Policy Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-start gap-3 text-sm text-slate-700">
          <AlertCircle className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#101C35]">Manual Review &amp; Verified Invoice Settlement Policy</p>
            <p className="mt-1 text-xs leading-relaxed">
              No advertisement or sponsored article publishes automatically. Every request is routed directly to{" "}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#2563EB] font-semibold hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>{" "}
              for manual brand-fit and landing-page safety vetting. Placements are scheduled only after written owner approval and verified invoice settlement. All sponsored content is clearly labeled and uses <code className="font-mono">rel="sponsored"</code> on applicable paid outbound links.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex items-start gap-3 text-sm text-slate-700">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#101C35]">Google AdSense &amp; Direct Placement Status</p>
            <p className="mt-1 text-xs leading-relaxed">
              {SITE_CONFIG.google.adsenseClientId
                ? "Google AdSense publisher tags are active alongside direct sponsorship reservations."
                : "Google AdSense publisher approval is currently pending. Reserved ad containers across the site display direct sponsorship invitations rather than active programmatic ads."}
            </p>
          </div>
        </div>
      </div>

      {/* Complete Advertising Inquiry Form */}
      <section id="advertise-request-form" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-xl font-bold text-[#101C35]">Submit an Advertising Campaign Request</h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your campaign type below and complete all required fields for a tailored quote.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 self-start">
            <button
              type="button"
              onClick={() => setCampaignTrack("recurring")}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                campaignTrack === "recurring"
                  ? "bg-white text-[#101C35] shadow-sm border border-slate-200"
                  : "text-slate-600 hover:text-[#101C35]"
              }`}
            >
              Recurring (14–90 Days)
            </button>
            <button
              type="button"
              onClick={() => setCampaignTrack("one-time")}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                campaignTrack === "one-time"
                  ? "bg-white text-[#101C35] shadow-sm border border-slate-200"
                  : "text-slate-600 hover:text-[#101C35]"
              }`}
            >
              One-Time Sponsored Review
            </button>
          </div>
        </div>

        <Web3FormCard
          formType="advertise-with-us"
          subjectPrefix={
            campaignTrack === "recurring"
              ? "[InfoLinky Recurring Ad Request]"
              : "[InfoLinky Sponsored Review Request]"
          }
          submitLabel={
            campaignTrack === "recurring"
              ? "Request Campaign Quote"
              : "Request Sponsored Review Quote"
          }
          extraMetadata={{
            campaignCategory:
              campaignTrack === "recurring"
                ? "Recurring Advertising Campaign"
                : "One-Time Sponsored Editorial Review",
            pricingPolicy: "Request a Quote",
            approvalRequirement:
              "Manual owner approval and verified invoice settlement mandatory prior to publication; rel=sponsored on paid links.",
          }}
          customValidate={(vals) => {
            if ((vals.businessName || "").trim().length < 2) {
              return "Please enter your full Business or Company Name.";
            }
            if ((vals.contactPerson || "").trim().length < 2) {
              return "Please enter the full name of the Contact Person.";
            }
            const rawBudget = (vals.budget || "").trim();
            const lowerBudget = rawBudget.toLowerCase();
            const isQuoteRequest = lowerBudget.includes("quote");
            const numericMatch = rawBudget.match(/-?\d+(?:\.\d+)?/);
            const parsedAmount = numericMatch ? Number(numericMatch[0]) : NaN;
            if (!isQuoteRequest && (!Number.isFinite(parsedAmount) || parsedAmount < 10 || rawBudget.startsWith("-"))) {
              return 'Please enter a valid proposed budget in USD (minimum 10 USD) or enter "Request a Quote".';
            }
            if ((vals.campaignDescription || "").trim().length < 20) {
              return "Please provide at least 20 characters describing your product, campaign goals, and landing page.";
            }
            return null;
          }}
          fields={formFields}
        />
      </section>

      <AdSlot placement="article" label="Example Direct Banner Placement Area" />
    </div>
  );
}

/* MEMBERSHIP & PRICING */
export function MembershipAndPricingPage({ mode }: { mode: "membership" | "pricing" }) {
  usePageMeta({
    title: mode === "pricing" ? "Pricing & Plan Limits" : "Premium Membership Architecture",
    description:
      "Compare Free Explorer, Basic Premium, and Pro Business membership options plus InfoLinky's Pakistan and international payment integration blueprint.",
    path: mode === "pricing" ? "/pricing" : "/membership",
  });

  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="pb-8 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#2563EB] mb-2">Flexible Subscription Architecture</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">
            {mode === "pricing" ? "Membership Plans & Usage Limits" : "InfoLinky Premium Membership"}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Browser-native tools remain free for everyone. Paid tiers are architecturally prepared for extended AI quotas, ad-free workspaces, and commercial template licenses once payment verification is active.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl bg-[#F8FAFC] border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              billing === "monthly" ? "bg-white text-[#101C35] shadow-sm border border-slate-200" : "text-slate-600"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              billing === "annual" ? "bg-white text-[#101C35] shadow-sm border border-slate-200" : "text-slate-600"
            }`}
          >
            Annual
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950 leading-relaxed">
        <strong>Payment & Checkout Notice:</strong> No card checkout is active yet. InfoLinky never stores card numbers directly—paid upgrades will activate strictly through verified webhook confirmation from a supported payment provider.
      </div>

      {/* Tier Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SITE_CONFIG.membershipTiers.map((tier) => (
          <div
            key={tier.id}
            className={`rounded-2xl border p-6 flex flex-col justify-between space-y-6 ${
              tier.isHighlighted ? "border-[#2563EB] bg-white" : "border-slate-200 bg-white"
            }`}
          >
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">{tier.audience}</p>
                <h2 className="text-xl font-bold text-[#101C35] mt-1">{tier.name}</h2>
                <p className="text-lg font-bold text-[#2563EB] mt-2 font-mono tabular-nums">
                  {billing === "monthly" ? tier.monthlyPriceLabel : tier.annualPriceLabel}
                </p>
              </div>

              <dl className="border-t border-b border-slate-100 py-3 space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Browser Utilities</dt>
                  <dd className="font-semibold text-[#059669]">{tier.browserToolsLimit}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">AI Usage Credits</dt>
                  <dd className="font-semibold text-[#101C35]">{tier.dailyAiCredits}</dd>
                </div>
              </dl>

              <ul className="space-y-2.5 text-sm text-slate-700">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {tier.id === "free" ? (
              <AppLink
                to="/ai-tools"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#101C35] hover:bg-[#1b2d52] text-white text-sm font-semibold"
              >
                {tier.ctaLabel}
              </AppLink>
            ) : (
              <AppLink
                to="/contact"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white text-sm font-semibold transition-colors"
              >
                {tier.ctaLabel}
              </AppLink>
            )}
          </div>
        ))}
      </div>

      {/* Pakistan + International Payment Integration Research */}
      <section className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-[#101C35]">Pakistan & International Payment Gateway Architecture</h2>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          Because Stripe does not natively onboard Pakistan-domiciled individual bank accounts without a foreign entity (such as a UK/US LLC), InfoLinky's subscription blueprint prioritizes providers that genuinely support Pakistani founders selling globally:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <h3 className="text-sm font-bold text-[#101C35]">1. Lemon Squeezy / Paddle (Global MoR)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Merchant-of-Record checkout accepting global Visa/Mastercard/PayPal/Apple Pay, handling US/EU/UK VAT automatically, and paying out via Payoneer or Wise bank transfer.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <h3 className="text-sm font-bold text-[#101C35]">2. Safepay / PayFast PK (Local PKR)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              SBP-regulated Pakistani payment gateways supporting local Visa/Mastercard, JazzCash, EasyPaisa, and bank accounts for domestic subscribers.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <h3 className="text-sm font-bold text-[#101C35]">3. Webhook-Verified Entitlements</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Server routes verify HMAC webhook signatures before writing subscription status, renewal period, and usage credits—never granting access from client redirects.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
