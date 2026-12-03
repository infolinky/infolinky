export interface AdPackageConfig {
  id: string;
  name: string;
  campaignCategory: "recurring-campaign" | "one-time-editorial";
  placement: string;
  dimensions: string;
  durationOptions: string;
  configuredPrice: "Request a Quote";
  description: string;
}

export interface MembershipTierConfig {
  id: "free" | "basic" | "pro";
  name: string;
  audience: string;
  monthlyPriceLabel: string;
  annualPriceLabel: string;
  dailyAiCredits: string;
  browserToolsLimit: string;
  features: string[];
  ctaLabel: string;
  isHighlighted?: boolean;
}

const base = import.meta.env?.BASE_URL ?? "/";

function normalizeGa4MeasurementId(raw?: string): string {
  const val = (raw || "").trim();
  if (!val || /^G-(X+|0+|1234+|TEST|DEMO|SAMPLE|PLACEHOLDER)/i.test(val)) return "";
  return /^G-[A-Z0-9]{6,20}$/i.test(val) ? val : "";
}

function normalizeGscToken(raw?: string): string {
  const val = (raw || "").trim();
  if (!val || val.length < 10 || /^(YOUR_|REPLACE_|TEST_|GSC_|GOOGLE_|PLACEHOLDER|EXAMPLE|X{6,})/i.test(val)) {
    return "";
  }
  return /^[A-Za-z0-9_=-]{10,128}$/.test(val) ? val : "";
}

export const SITE_CONFIG = {
  brandName: "InfoLinky",
  ownerName: "Ali Raza",
  repository: "infolinky/infolinky",
  tagline: "Digital Marketplace for AI Tools, Free Online Utilities, Software & Learning Resources",
  websiteUrl: "https://infolinky.github.io/",
  freeEbookUrl: "https://infolinky.systeme.io/",
  contactEmail: "aliraza.kgm@gmail.com",
  targetRegions: "USA, UK, Australia, Europe, Pakistan & Worldwide",
  web3forms: {
    endpoint: "https://api.web3forms.com/submit",
    // Public Web3Forms access key supplied by owner Ali Raza
    accessKey:
      (import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
      "ac7cf9c0-80fd-426f-951c-94122181955f",
  },
  apiBaseUrl: (import.meta.env?.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") || "",
  google: {
    // Official Google Analytics 4 Measurement ID (allow valid env override if supplied)
    ga4MeasurementId:
      normalizeGa4MeasurementId(import.meta.env?.VITE_GA4_MEASUREMENT_ID as string | undefined) ||
      "G-S9Y18TM2LC",
    // Official Google Search Console HTML verification meta token (allow valid env override if supplied)
    searchConsoleVerification:
      normalizeGscToken(import.meta.env?.VITE_GSC_VERIFICATION as string | undefined) ||
      "FV3X4NxGMf1Z-_QXY6eqn3MZULSRW4rlqLZYZaAuuAA",
    // Replace empty strings (or set VITE_ADSENSE_*) only after Google AdSense approval
    adsenseClientId: (import.meta.env?.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() || "",
    adsenseSlots: {
      home: (import.meta.env?.VITE_ADSENSE_SLOT_HOME as string | undefined)?.trim() || "",
      sidebar: (import.meta.env?.VITE_ADSENSE_SLOT_SIDEBAR as string | undefined)?.trim() || "",
      article: (import.meta.env?.VITE_ADSENSE_SLOT_ARTICLE as string | undefined)?.trim() || "",
    },
  },
  // 11 verified local image assets
  images: {
    heroWorkspace: `${base}src/assets/images/hero_workspace_1795528354089.jpg`,
    ebookCover: `${base}src/assets/images/ebook_cover_1795528352695.jpg`,
    digitalResourcesKit: `${base}src/assets/images/digital_resources_kit_1795528352696.jpg`,
    affiliateEditorial: `${base}src/assets/images/affiliate_editorial_1795528353552.jpg`,
    aiStudio: `${base}src/assets/images/marketplace_ai_studio_1795622005233.jpg`,
    hostingCloud: `${base}src/assets/images/marketplace_hosting_cloud_1795622005641.jpg`,
    seoAnalytics: `${base}src/assets/images/marketplace_seo_analytics_1795622007527.jpg`,
    designCreative: `${base}src/assets/images/marketplace_design_creative_1795622006734.jpg`,
    videoMedia: `${base}src/assets/images/marketplace_video_media_1795622007476.jpg`,
    learningGuides: `${base}src/assets/images/marketplace_learning_guides_1795622007313.jpg`,
    dealsBundle: `${base}src/assets/images/marketplace_deals_bundle_1795622008052.jpg`,
  },
  advertisingPackages: [
    {
      id: "homepage-banner",
      name: "Homepage Feature Banner",
      campaignCategory: "recurring-campaign",
      placement: "Homepage mid-page responsive slot",
      dimensions: "970×250 Desktop / 320×100 Mobile",
      durationOptions: "14, 30, 60, or 90 Days",
      configuredPrice: "Request a Quote",
      description: "High-visibility placement inside the marketplace homepage, scheduled only after manual review and invoice settlement.",
    },
    {
      id: "ai-tools-sponsor",
      name: "AI Tools Directory Placement",
      campaignCategory: "recurring-campaign",
      placement: "AI Tools Marketplace top slot",
      dimensions: "728×90 Leaderboard + Featured Slot",
      durationOptions: "14, 30, 60, or 90 Days",
      configuredPrice: "Request a Quote",
      description: "Targeted display exposure for founders, writers, and developers browsing AI and productivity workflows.",
    },
    {
      id: "sidebar-banner",
      name: "Article & Tool Sidebar Slot",
      campaignCategory: "recurring-campaign",
      placement: "Right-rail desktop / inline mobile slot",
      dimensions: "300×250 Medium Rectangle",
      durationOptions: "14, 30, 60, or 90 Days",
      configuredPrice: "Request a Quote",
      description: "Consistent contextual placement alongside Software Reviews, Product Details, and Learning Guides.",
    },
    {
      id: "sponsored-review",
      name: "Sponsored Editorial Review or Article",
      campaignCategory: "one-time-editorial",
      placement: "Software Reviews / Resources Hub",
      dimensions: "1,200–1,800 word editorial · rel=\"sponsored\"",
      durationOptions: "One-Time Editorial Publication",
      configuredPrice: "Request a Quote",
      description: "Independent, clearly disclosed one-time editorial walkthrough carrying rel=\"sponsored\" on all applicable paid links.",
    },
  ] as AdPackageConfig[],
  membershipTiers: [
    {
      id: "free",
      name: "Free Explorer",
      audience: "For individuals & everyday creators",
      monthlyPriceLabel: "$0 / month",
      annualPriceLabel: "$0 / year",
      dailyAiCredits: "Backend Rate-Limited Tier",
      browserToolsLimit: "Unlimited (27 Client-Side Tools)",
      features: [
        "Unlimited access to all 27 browser-native utilities",
        "Zero login required for local text, image, QR & PDF tools",
        "Access to Free eBook page & starter resource checklists",
        "Standard rate-limited AI Assistant access when backend is active",
      ],
      ctaLabel: "Use Free Tools Now",
    },
    {
      id: "basic",
      name: "Basic Premium",
      audience: "For solo bloggers & affiliate marketers",
      monthlyPriceLabel: "Configurable (Pending Payment Setup)",
      annualPriceLabel: "Configurable (Pending Payment Setup)",
      dailyAiCredits: "Extended Daily AI Quota",
      browserToolsLimit: "Unlimited + Batch Export Presets",
      features: [
        "Higher daily AI writing, rewriting & keyword idea limits",
        "Ad-free workspace experience across all utility pages",
        "Cloud-synced saved products & templates (once backend is connected)",
        "Priority tool requests & email support",
      ],
      ctaLabel: "Request Early Access",
      isHighlighted: true,
    },
    {
      id: "pro",
      name: "Pro Business",
      audience: "For agencies, SaaS teams & publishers",
      monthlyPriceLabel: "Configurable (Pending Payment Setup)",
      annualPriceLabel: "Configurable (Pending Payment Setup)",
      dailyAiCredits: "High-Volume AI & Research Tier",
      browserToolsLimit: "Unlimited + Commercial Template License",
      features: [
        "Full AI Chat, Research, Article & Image Generation access (when configured)",
        "Commercial rights to all InfoLinky website & business templates",
        "Priority placement review for marketplace partner listings",
        "Dedicated support via aliraza.kgm@gmail.com",
      ],
      ctaLabel: "Contact for Pro Setup",
    },
  ] as MembershipTierConfig[],
} as const;
