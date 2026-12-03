import React, { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Wrench,
  BookOpen,
  Tag,
  CheckCircle2,
  Send,
  AlertCircle,
  Scale,
  Globe,
  TrendingUp,
} from "lucide-react";
import { AppLink } from "../lib/router";
import { usePageMeta } from "../lib/seo";
import { SITE_CONFIG } from "../config/siteConfig";
import { ALL_TOOLS, BROWSER_TOOLS, AI_TOOLS } from "../data/toolsCatalog";
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_PRODUCTS,
  PRODUCT_COMPARISONS,
  DEALS_AND_OFFERS,
  LATEST_ARTICLES,
} from "../data/marketplace";
import { SOFTWARE_REVIEWS, DIGITAL_PRODUCTS } from "../data/editorial";
import { SafeImage } from "../components/SafeImage";
import { AdSlot } from "../components/AdSlot";
import { ProductCard } from "./MarketplaceAndCategoryPages";
import { submitToWeb3Forms } from "../lib/web3forms";

export function HomePage() {
  usePageMeta({
    title: "InfoLinky – Digital Marketplace for AI Tools, Free Utilities & Software",
    description:
      "Amazon-inspired digital marketplace featuring 27 free browser utilities, 8 standard server AI tools, 1 paid-key AI Image Generator (via separately hosted Node.js backend), software reviews, and educational resources.",
    path: "/",
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterBusy, setNewsletterBusy] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const featuredAiTools = AI_TOOLS.filter((t) => t.featuredOnHome).slice(0, 4);
  const popularFreeTools = BROWSER_TOOLS.filter((t) => t.featuredOnHome).slice(0, 6);
  const recentlyAddedTools = BROWSER_TOOLS.filter((t) => t.isNew);
  const featuredSoftware = MARKETPLACE_PRODUCTS.filter((p) => p.isFeaturedSoftware).slice(0, 3);
  const digitalProducts = MARKETPLACE_PRODUCTS.filter((p) => p.isDigitalProduct).slice(0, 3);
  const recommendedProducts = MARKETPLACE_PRODUCTS.filter((p) => p.isRecommended).slice(0, 3);
  const affiliateProducts = MARKETPLACE_PRODUCTS.filter((p) => p.productType === "Affiliate Partner").slice(0, 4);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterStatus({ ok: false, msg: "Please enter a valid email address." });
      return;
    }
    setNewsletterBusy(true);
    setNewsletterStatus(null);
    const res = await submitToWeb3Forms({
      subject: `[InfoLinky Newsletter] – ${email}`,
      fromName: "InfoLinky Newsletter Subscriber",
      replyTo: email,
      formType: "newsletter-subscription",
      fields: { email, source: "Homepage Newsletter" },
    });
    setNewsletterBusy(false);
    setNewsletterStatus({ ok: res.ok, msg: res.message });
    if (res.ok) setNewsletterEmail("");
  };

  return (
    <div className="bg-[#F5F6F8] pb-12 space-y-10">
      {/* SECTION 3: HERO BANNER + AMAZON-INSPIRED 4-CARD QUICK DEPARTMENT QUADRANT */}
      <section className="bg-[#101C35] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-[#FF9900] text-xs font-bold tracking-wide">
                <span>{ALL_TOOLS.length} Interactive Tools · {MARKETPLACE_CATEGORIES.length} Categories · Free &amp; Open Access</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
                Your Digital Marketplace for AI Workflows, Free Tools &amp; Software.
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Run {BROWSER_TOOLS.length} privacy-first utilities directly in your browser (including Currency Converter, PDF &amp; Image tools), explore 8 standard server AI tools plus 1 billing-enabled AI Image Generator via a separately hosted Node.js backend, and browse vetted software products.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <AppLink
                  to="/free-tools"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold transition-colors"
                >
                  <span>Browse {BROWSER_TOOLS.length} Free Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/software-marketplace"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#101C35] hover:bg-slate-100 text-sm font-bold transition-colors"
                >
                  <span>Software Marketplace</span>
                </AppLink>
                <AppLink
                  to="/free-ebook"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-white/25 hover:border-[#FF9900] text-white text-sm font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
                  <span>Free eBook</span>
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/10] bg-[#192A4D]">
                <SafeImage
                  src={SITE_CONFIG.images.heroWorkspace}
                  alt="InfoLinky digital workspace with clean desk setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Card Quick Department Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white text-[#222222] p-5 flex flex-col justify-between space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#101C35]">AI Studio &amp; Assistants</h2>
                <p className="text-xs text-slate-600 mt-1">
                  8 standard server AI tools + 1 AI Image Generator (billing-enabled API key) via a separately hosted Node.js backend.
                </p>
              </div>
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F5F6F8]">
                <SafeImage src={SITE_CONFIG.images.aiStudio} alt="AI workspace graphic" className="w-full h-full object-cover" />
              </div>
              <AppLink to="/ai-tools" className="text-xs font-bold text-[#2563EB] hover:underline">
                Explore AI Tools →
              </AppLink>
            </div>

            <div className="rounded-xl bg-white text-[#222222] p-5 flex flex-col justify-between space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#101C35]">{BROWSER_TOOLS.length} Free Browser Utilities</h2>
                <p className="text-xs text-slate-600 mt-1">
                  Currency Converter, PDF merge/split, QR generator, image tools &amp; calculators.
                </p>
              </div>
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F5F6F8]">
                <SafeImage src={SITE_CONFIG.images.dealsBundle} alt="Browser productivity tools" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <AppLink to="/free-tools" className="text-xs font-bold text-[#059669] hover:underline">
                  Open Free Tools →
                </AppLink>
                <AppLink to="/tools/currency-converter" className="text-xs font-bold text-[#2563EB] hover:underline">
                  Currency Converter
                </AppLink>
              </div>
            </div>

            <div className="rounded-xl bg-white text-[#222222] p-5 flex flex-col justify-between space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#101C35]">Software &amp; Hosting Deals</h2>
                <p className="text-xs text-slate-600 mt-1">
                  Compare Systeme.io, Semrush, Hostinger, Canva &amp; Envato Elements.
                </p>
              </div>
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F5F6F8]">
                <SafeImage src={SITE_CONFIG.images.hostingCloud} alt="Cloud hosting & SaaS marketplace" className="w-full h-full object-cover" />
              </div>
              <AppLink to="/software-marketplace" className="text-xs font-bold text-[#2563EB] hover:underline">
                Browse Marketplace →
              </AppLink>
            </div>

            <div className="rounded-xl bg-white text-[#222222] p-5 flex flex-col justify-between space-y-3">
              <div>
                <h2 className="text-base font-bold text-[#101C35]">Free eBook &amp; Templates</h2>
                <p className="text-xs text-slate-600 mt-1">
                  Starter eBook, SEO checklist (.md), Affiliate CSV tracker &amp; Media Kit.
                </p>
              </div>
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F5F6F8]">
                <SafeImage src={SITE_CONFIG.images.digitalResourcesKit} alt="Digital starter resource kit" className="w-full h-full object-cover" />
              </div>
              <AppLink to="/free-ebook" className="text-xs font-bold text-[#FF9900] hover:underline">
                Get Free eBook →
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* SECTION 4: POPULAR CATEGORIES (14 MAIN CATEGORIES) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-[#101C35]">Popular Categories</h2>
              <p className="text-xs text-slate-600">Browse all 14 marketplace hubs across AI, tools, software, hosting &amp; learning</p>
            </div>
            <AppLink to="/categories" className="text-xs font-bold text-[#2563EB] hover:underline">
              View All 14 Categories →
            </AppLink>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {MARKETPLACE_CATEGORIES.map((cat) => (
              <AppLink
                key={cat.slug}
                to={`/categories/${cat.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-3 hover:border-[#FF9900] transition-all flex flex-col justify-between"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#F5F6F8] mb-2">
                  <SafeImage src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs font-bold text-[#101C35] group-hover:text-[#2563EB] line-clamp-2">{cat.name}</p>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 5: FEATURED AI TOOLS */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF9900]" aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Featured AI Tools</h2>
              </div>
              <p className="text-xs text-slate-600">
                8 standard server AI tools + 1 AI Image Generator (billing-enabled API key) requiring a separately hosted Node.js backend.
              </p>
            </div>
            <AppLink to="/ai-tools" className="text-xs font-bold text-[#2563EB] hover:underline">
              Explore All {AI_TOOLS.length} AI Tools →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredAiTools.map((tool) => (
              <AppLink
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 hover:border-[#FF9900] hover:bg-white transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#2563EB]">{tool.modeLabel}</span>
                  <h3 className="text-base font-bold text-[#101C35] mt-1">{tool.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-3">{tool.shortDescription}</p>
                </div>
                <span className="mt-3 text-xs font-bold text-[#101C35]">Launch AI Tool →</span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 6: POPULAR FREE TOOLS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#059669]" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Popular Free Tools</h2>
            </div>
            <AppLink to="/free-tools" className="text-xs font-bold text-[#059669] hover:underline">
              Browse All {BROWSER_TOOLS.length} Browser Tools →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularFreeTools.map((tool) => (
              <AppLink
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-[#FF9900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#059669]">
                    {tool.category} · {tool.modeLabel}
                  </span>
                  <h3 className="text-base font-bold text-[#101C35] mt-1">{tool.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{tool.shortDescription}</p>
                </div>
                <span className="mt-3 text-xs font-bold text-[#2563EB]">Open Utility →</span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 7: RECENTLY ADDED TOOLS (6 NEW FREE TOOLS INCLUDING CURRENCY CONVERTER) */}
        <section className="rounded-2xl border border-[#FF9900]/40 bg-[#FFFDF8] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-[#FF9900] text-[#101C35] text-[11px] font-bold mb-1">
                RECENTLY ADDED
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">
                {recentlyAddedTools.length} New Free Utilities &amp; Converters
              </h2>
            </div>
            <AppLink to="/free-tools" className="text-xs font-bold text-[#101C35] hover:text-[#FF9900]">
              See All {BROWSER_TOOLS.length} Free Tools →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentlyAddedTools.map((tool) => (
              <AppLink
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#FF9900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#059669]">{tool.category}</span>
                  <h3 className="text-sm font-bold text-[#101C35] mt-1">{tool.name}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-3">{tool.shortDescription}</p>
                </div>
                <span className="mt-3 text-xs font-bold text-[#FF9900]">Try Now →</span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* MID-HOMEPAGE AD PLACEMENT */}
        <AdSlot placement="home" label="Homepage Marketplace Placement · AdSense / Direct Partner Slot" />

        {/* SECTION 8: FEATURED SOFTWARE */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Featured Software</h2>
            <AppLink to="/software-marketplace" className="text-xs font-bold text-[#2563EB] hover:underline">
              Explore Software Marketplace →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredSoftware.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* SECTION 9: DIGITAL PRODUCTS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Digital Products &amp; Starter Kits</h2>
            <AppLink to="/resources" className="text-xs font-bold text-[#2563EB] hover:underline">
              View Digital Resources →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {digitalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* SECTION 10: RECOMMENDED PRODUCTS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Recommended for Creators &amp; Founders</h2>
            <AppLink to="/software-marketplace" className="text-xs font-bold text-[#2563EB] hover:underline">
              Compare All Solutions →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* SECTION 11 & 12: SOFTWARE REVIEWS + PRODUCT COMPARISONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#101C35]">Software Reviews</h2>
              <AppLink to="/reviews" className="text-xs font-bold text-[#2563EB] hover:underline">
                All Reviews →
              </AppLink>
            </div>
            <div className="space-y-3">
              {SOFTWARE_REVIEWS.slice(0, 3).map((rev) => (
                <AppLink
                  key={rev.slug}
                  to="/reviews"
                  className="block rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 hover:border-[#FF9900]"
                >
                  <p className="text-[11px] font-semibold text-[#059669]">{rev.category}</p>
                  <h3 className="text-sm font-bold text-[#101C35] mt-0.5">{rev.name} Review</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{rev.verdict}</p>
                </AppLink>
              ))}
            </div>
          </section>

          <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#FF9900]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#101C35]">Product Comparisons</h2>
              </div>
              <AppLink to="/comparisons" className="text-xs font-bold text-[#2563EB] hover:underline">
                Full Matrices →
              </AppLink>
            </div>
            <div className="space-y-3">
              {PRODUCT_COMPARISONS.map((comp) => (
                <AppLink
                  key={comp.id}
                  to="/comparisons"
                  className="block rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 hover:border-[#FF9900]"
                >
                  <p className="text-[11px] font-semibold text-[#2563EB]">{comp.category}</p>
                  <h3 className="text-sm font-bold text-[#101C35] mt-0.5">{comp.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{comp.verdict}</p>
                </AppLink>
              ))}
            </div>
          </section>
        </div>

        {/* SECTION 13: SPECIAL OFFERS */}
        <section className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-[#FF9900]" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-bold">Special Offers &amp; Forever-Free Plans</h2>
            </div>
            <AppLink to="/deals" className="text-xs font-bold text-[#FF9900] hover:underline">
              View All Deals &amp; Offers →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEALS_AND_OFFERS.map((offer) => (
              <AppLink
                key={offer.id}
                to={offer.internalLink}
                className="rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 p-4 flex flex-col justify-between space-y-2 transition-colors"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#FF9900] text-[#101C35] text-[10px] font-bold">
                    {offer.offerType}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-2">{offer.title}</h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-3">{offer.description}</p>
                </div>
                <span className="text-xs font-semibold text-[#FF9900]">View Offer Details →</span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 14: AFFILIATE PRODUCTS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Partner &amp; Affiliate Products</h2>
              <p className="text-xs text-slate-600">
                Verified software partners — click any product to inspect features, limitations &amp; disclosure before visiting.
              </p>
            </div>
            <AppLink to="/affiliate-programs" className="text-xs font-bold text-[#2563EB] hover:underline">
              Open Affiliate Directory →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {affiliateProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* SECTION 15: DIGITAL RESOURCES */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Digital Resources &amp; Free Downloads</h2>
              <p className="text-xs text-slate-600">Instant Markdown checklists, CSV spreadsheets &amp; partner rate cards</p>
            </div>
            <AppLink to="/resources" className="text-xs font-bold text-[#2563EB] hover:underline">
              Open Resource Library →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIGITAL_PRODUCTS.slice(0, 4).map((item) => (
              <AppLink
                key={item.id}
                to={item.accessType === "Free External Funnel" ? "/free-ebook" : "/resources"}
                className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 hover:border-[#FF9900] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#059669]">{item.priceNote}</span>
                  <h3 className="text-sm font-bold text-[#101C35] mt-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-3">{item.description}</p>
                </div>
                <span className="mt-3 text-xs font-bold text-[#2563EB]">
                  {item.accessType === "Free External Funnel" ? "Open eBook Page →" : "Download File →"}
                </span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 16: FREE EBOOK (LINKS INTERNALLY TO /free-ebook FIRST!) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-2.5 py-1 rounded bg-[#FFF8EC] border border-[#FF9900]/40 text-xs font-bold text-[#101C35]">
              FREE STARTER EBOOK
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101C35]">
              Digital Tools &amp; Online Business Guide
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Read the complete starter overview on InfoLinky's dedicated eBook page and access your copy through our Systeme.io funnel.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <AppLink
                to="/free-ebook"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Open Free eBook Page</span>
              </AppLink>
              <AppLink
                to="/learning-center"
                className="px-4 py-3 rounded-lg border border-slate-300 text-xs font-bold text-[#101C35] hover:border-[#FF9900]"
              >
                Explore Learning Center
              </AppLink>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <AppLink to="/free-ebook" className="w-56 aspect-[3/4] rounded-xl overflow-hidden border border-slate-200 bg-[#F5F6F8] hover:border-[#FF9900] transition-colors">
              <SafeImage
                src={SITE_CONFIG.images.ebookCover}
                alt="InfoLinky Digital Tools & Online Business Starter eBook"
                className="w-full h-full object-cover"
              />
            </AppLink>
          </div>
        </section>

        {/* SECTION 17 & 18: ONLINE EARNING GUIDES + WEBSITE BUILDING TUTORIALS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#059669]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#101C35]">Online Earning Guides</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Practical business playbooks built around browser micro-utilities, honest software reviews, digital downloads, and direct sponsorships—zero hype.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> Utility Micro-Sites + Organic Traffic</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> Ethical Affiliate Marketing Strategy</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> Merchant-of-Record Global Checkout Setup</li>
            </ul>
            <AppLink to="/online-earning" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline">
              <span>Read Online Earning Guides</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#101C35]">Website Building Tutorials</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Compare $0 GitHub Pages static deployment, managed WordPress hosting, and Node.js / Express backends for secure AI API proxies.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" /> Vite + React on GitHub Pages (/)</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" /> WordPress Launch &amp; SEO Checklist</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" /> Hybrid Static Frontend + Express API</li>
            </ul>
            <AppLink to="/build-a-website" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline">
              <span>Open Website Launch Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </section>
        </div>

        {/* SECTION 19: LATEST ARTICLES */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101C35]">Latest Articles &amp; Tutorials</h2>
            <AppLink to="/learning-center" className="text-xs font-bold text-[#2563EB] hover:underline">
              Visit Learning Center →
            </AppLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LATEST_ARTICLES.map((art) => (
              <AppLink
                key={art.slug}
                to={art.route}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#FF9900] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#F5F6F8] overflow-hidden">
                    <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#2563EB]">
                      {art.category} · {art.readTime}
                    </p>
                    <h3 className="text-sm font-bold text-[#101C35] group-hover:text-[#2563EB] line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{art.excerpt}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 text-xs font-bold text-[#101C35]">Read Tutorial →</div>
              </AppLink>
            ))}
          </div>
        </section>

        {/* SECTION 20: NEWSLETTER SUBSCRIPTION */}
        <section className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF9900]">InfoLinky Dispatch</p>
            <h2 className="text-2xl sm:text-3xl font-bold">Get New Free Tools &amp; Practical Digital Guides</h2>
            <p className="text-sm text-slate-300">
              Subscribe via Web3Forms to receive new tool releases, SEO checklists, and honest software comparisons delivered to your inbox—zero spam.
            </p>
          </div>
          <div className="lg:col-span-5">
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="homepage-newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <input
                id="homepage-newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 rounded-lg bg-white text-[#222222] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]"
              />
              <button
                type="submit"
                disabled={newsletterBusy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] disabled:opacity-60 text-[#101C35] text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{newsletterBusy ? "Subscribing..." : "Subscribe"}</span>
              </button>
            </form>
            {newsletterStatus && (
              <div
                role="status"
                className={`mt-2.5 text-xs flex items-center gap-1.5 ${
                  newsletterStatus.ok ? "text-emerald-300" : "text-amber-300"
                }`}
              >
                {newsletterStatus.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{newsletterStatus.msg}</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
