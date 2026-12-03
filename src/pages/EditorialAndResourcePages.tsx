import { ExternalLink, Download, ArrowUpRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { SOFTWARE_REVIEWS, DIGITAL_PRODUCTS } from "../data/editorial";
import { SITE_CONFIG } from "../config/siteConfig";
import { usePageMeta } from "../lib/seo";
import { AppLink } from "../lib/router";
import { SafeImage } from "../components/SafeImage";
import { AdSlot } from "../components/AdSlot";
import { triggerTextDownload } from "../tools/ToolShared";
import { validateVerifiedExternalUrl } from "../lib/vendorLinks";

/* SOFTWARE REVIEWS */
export function SoftwareReviewsPage() {
  usePageMeta({
    title: "Software Reviews – Honest SaaS & Creator Tool Evaluations",
    description:
      "Balanced, independent reviews of Systeme.io, Semrush, Hostinger, and Canva covering strengths, pricing realities, and limitations.",
    path: "/reviews",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Independent Editorial Analysis</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Software Reviews</h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
          Practical evaluations examining pricing structures, workflow fit, and trade-offs—without inflated scorecards.
        </p>
      </div>

      <div className="space-y-6">
        {SOFTWARE_REVIEWS.map((rev) => {
          const officialCheck = validateVerifiedExternalUrl(rev.officialUrl);
          return (
          <article key={rev.slug} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs text-slate-500">{rev.category} · {rev.pricingModel}</p>
                <h2 className="text-2xl font-bold text-[#101C35] mt-1">{rev.name} Review</h2>
              </div>
              {officialCheck.status === "verified" ? (
                <a
                  href={officialCheck.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:border-[#2563EB] text-xs font-semibold text-[#101C35] self-start"
                >
                  <span>Visit Official Site</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-xs font-semibold text-amber-900 self-start">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Vendor Link Unavailable</span>
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{rev.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="rounded-xl bg-[#F8FAFC] p-4 border border-slate-200">
                <h3 className="font-bold text-[#059669] mb-2">Where It Excels</h3>
                <ul className="list-disc pl-4 space-y-1.5 text-slate-700">
                  {rev.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-4 border border-slate-200">
                <h3 className="font-bold text-[#101C35] mb-2">Limitations to Weigh</h3>
                <ul className="list-disc pl-4 space-y-1.5 text-slate-700">
                  {rev.limitations.map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </div>
            </div>

            <p className="text-sm text-[#101C35] font-medium">
              Verdict: <span className="font-normal text-slate-600">{rev.verdict} Best for: {rev.bestFor}</span>
            </p>
          </article>
          );
        })}
      </div>

      <AdSlot placement="article" label="Software Reviews Placement" />
    </div>
  );
}

/* ONLINE EARNING */
export function OnlineEarningPage() {
  usePageMeta({
    title: "Online Earning Models – Sustainable Digital Business Playbooks",
    description:
      "Realistic, skill-based digital monetization models: utility web apps, ethical affiliate publishing, digital downloads, and direct sponsorships.",
    path: "/online-earning",
  });

  const models = [
    {
      num: "01",
      title: "Browser Micro-Utilities + Search Traffic",
      desc: "Build fast, genuinely useful calculators, converters, and file utilities that solve recurring daily problems and earn through AdSense or relevant SaaS partnerships.",
      reality: "Requires 6–12 months of consistent SEO indexing and high-utility UX before meaningful ad RPMs accumulate.",
    },
    {
      num: "02",
      title: "High-Intent Software Comparisons & Tutorials",
      desc: "Publish honest walkthroughs comparing hosting, email funnels, and SEO platforms with transparent pros, limitations, and affiliate disclosures.",
      reality: "Focus on evergreen search queries where buyers compare two concrete tools rather than generic listicles.",
    },
    {
      num: "03",
      title: "Digital Templates, eBooks & Checklists",
      desc: "Offer free lead-magnet checklists or eBooks (such as InfoLinky's Systeme.io funnel) to build an owned email audience before launching paid templates.",
      reality: "Merchant-of-Record platforms (Lemon Squeezy / Paddle) simplify international tax compliance for solo creators.",
    },
    {
      num: "04",
      title: "Direct B2B Newsletter & Directory Sponsorships",
      desc: "Once a niche tool directory serves steady targeted visitors, direct flat-rate sponsorships often outperform automated display ad networks.",
      reality: "Requires clean traffic reporting, manual advertiser vetting, and clear rel='sponsored' compliance.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#059669] mb-2">Practical Digital Monetization</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Sustainable Online Earning</h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
          Zero get-rich-quick claims. Below are proven digital asset models built around useful software, technical writing, and direct value exchange.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((m) => (
          <div key={m.num} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#101C35]">
              {m.num}. {m.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              <strong className="text-[#101C35]">Practical Reality:</strong> {m.reality}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#101C35]">Start With the Free InfoLinky Starter eBook</h2>
          <p className="text-sm text-slate-600 mt-1">Step-by-step foundations delivered via our Systeme.io funnel.</p>
        </div>
        <AppLink
          to="/free-ebook"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold whitespace-nowrap shrink-0"
        >
          <span>Open Free eBook Page</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </AppLink>
      </div>
    </div>
  );
}

/* BUILD A WEBSITE */
export function BuildWebsitePage() {
  usePageMeta({
    title: "Build a Website – Static GitHub Pages vs. Full-Stack Hosting",
    description:
      "Architectural comparison for launching fast business websites on GitHub Pages, WordPress hosting, or Node.js/Express backends.",
    path: "/build-a-website",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="pb-8 border-b border-slate-200">
        <p className="text-xs font-semibold text-[#2563EB] mb-2">Technical Launch Blueprint</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">Build a Website the Lean Way</h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
          Choose the right hosting stack based on whether you need zero-cost static delivery, a WordPress CMS, or secure server-side AI APIs.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs text-slate-600">
            <tr>
              <th className="py-3 px-4 font-semibold">Stack Option</th>
              <th className="py-3 px-4 font-semibold">Best For</th>
              <th className="py-3 px-4 font-semibold">Typical Hosting Cost</th>
              <th className="py-3 px-4 font-semibold">Secret Keys & DB</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="py-3.5 px-4 font-bold text-[#101C35]">GitHub Pages (React + Vite)</td>
              <td className="py-3.5 px-4 text-slate-600">Static business sites, client-side tools, portfolios</td>
              <td className="py-3.5 px-4 font-mono text-[#059669]">$0 / month</td>
              <td className="py-3.5 px-4 text-slate-600">Frontend only (pair with Web3Forms or external API)</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-[#101C35]">Node.js / Express (Render, Railway, Cloud Run)</td>
              <td className="py-3.5 px-4 text-slate-600">AI API proxies, rate limiting, memberships, webhooks</td>
              <td className="py-3.5 px-4 font-mono text-[#101C35]">$0–$7 / month starter</td>
              <td className="py-3.5 px-4 text-slate-600">Full server-side process.env & database support</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-[#101C35]">Managed WordPress (Hostinger / Bluehost)</td>
              <td className="py-3.5 px-4 text-slate-600">Editorial blogs & non-developer publishing teams</td>
              <td className="py-3.5 px-4 font-mono text-[#101C35]">Intro ~$3–$5 / month</td>
              <td className="py-3.5 px-4 text-slate-600">Included MySQL & PHP server environment</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">InfoLinky's Hybrid Architecture</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            InfoLinky separates client-side utilities (which build cleanly into static files for <code className="font-mono">/</code> on GitHub Pages) from <code className="font-mono">server.ts</code> API routes so simple tools never require a paid server.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">Essential Launch Tools</h2>
          <ul className="space-y-2 text-sm text-[#2563EB] font-medium">
            <li><AppLink to="/tools/meta-tag-helper" className="hover:underline">→ Meta Title & OpenGraph Helper</AppLink></li>
            <li><AppLink to="/tools/qr-code-generator" className="hover:underline">→ QR Code Generator for Print & Links</AppLink></li>
            <li><AppLink to="/tools/image-compressor" className="hover:underline">→ WebP Image Compressor for Core Web Vitals</AppLink></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* DIGITAL RESOURCES */
export function ResourcesPage() {
  usePageMeta({
    title: "Digital Resources – eBooks, Checklists & Business Templates",
    description:
      "Download free SEO checklists, affiliate trackers, media kit templates, and access InfoLinky's Free eBook.",
    path: "/resources",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-200">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs font-semibold text-[#2563EB]">Digital Resource Library</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">
            Templates, Guides & Digital Downloads
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practical Markdown checklists, CSV affiliate tracking sheets, and starter business assets you can download immediately or access via our Systeme.io eBook funnel.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] bg-[#F8FAFC]">
            <SafeImage
              src={SITE_CONFIG.images.digitalResourcesKit}
              alt="Clean flat-lay of editorial templates, aluminum tablet, and navy folder"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DIGITAL_PRODUCTS.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <div>
              <p className="text-xs text-slate-500">
                {item.category} · <span className="font-medium text-[#101C35]">{item.priceNote}</span>
              </p>
              <h2 className="mt-2 text-lg font-bold text-[#101C35]">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100">
              {item.accessType === "Free External Funnel" && (
                <AppLink
                  to="/free-ebook"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-xs font-bold"
                >
                  <span>Open Free eBook Page</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              )}

              {item.accessType === "Instant Free Download" && item.downloadFilename && item.downloadContent && (
                <button
                  type="button"
                  onClick={() => triggerTextDownload(item.downloadFilename!, item.downloadContent!)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download {item.downloadFilename}</span>
                </button>
              )}

              {item.accessType === "Future Paid Digital Delivery" && (
                <AppLink
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-[#101C35] hover:border-[#2563EB]"
                >
                  <span>Request Early Access (Requires Paid Checkout Setup)</span>
                </AppLink>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* FREE EBOOK LANDING PAGE */
export function FreeEbookPage() {
  usePageMeta({
    title: "Free eBook – Digital Tools & Online Business Starter Guide",
    description:
      "Access the free InfoLinky eBook via Systeme.io covering practical AI tools, static web publishing, and ethical affiliate strategies.",
    path: "/free-ebook",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#D4AF37]">Free Download via Systeme.io</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">
            The InfoLinky Digital Tools & Online Business Guide
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A concise, jargon-free manual designed for creators, freelancers, and new publishers in the USA, UK, Europe, Australia, Pakistan, and worldwide.
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            {[
              "Setting up zero-cost static web infrastructure on GitHub Pages",
              "Choosing verified SaaS affiliate programs without hype",
              "Structuring browser tools and content funnels for compounding traffic",
            ].map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 space-y-2">
            <a
              href={SITE_CONFIG.freeEbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold"
            >
              <span>Continue to Free eBook Funnel (Systeme.io)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-slate-500">
              Delivered via InfoLinky's external Systeme.io email funnel rather than an unauthenticated direct PDF link.
            </p>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <div className="w-64 aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
            <SafeImage
              src={SITE_CONFIG.images.ebookCover}
              alt="InfoLinky Digital Business Guide hardcover mockup"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
