import { SITE_CONFIG } from "../config/siteConfig";

export interface MarketplaceCategory {
  slug: string;
  name: string;
  shortDescription: string;
  subcategories: string[];
  image: string;
  primaryRoute: string;
}

export type ProductCategory =
  | "AI Software"
  | "Website Builders"
  | "Web Hosting"
  | "SEO Software"
  | "Productivity Software"
  | "Graphic Design"
  | "Video Editing"
  | "Marketing Tools"
  | "Business Software"
  | "Educational Products";

export interface MarketplaceProduct {
  slug: string;
  id: string;
  name: string;
  vendor: string;
  category: ProductCategory;
  marketplaceCategorySlug: string;
  productType: "Software" | "Digital Product" | "Affiliate Partner";
  image: string;
  shortDescription: string;
  overview: string;
  features: string[];
  benefits: string[];
  limitations: string[];
  pricingInfo: string;
  ratingInfo: string;
  reviewSummary: string;
  comparisonNote: string;
  officialUrl: string;
  affiliateUrl?: string;
  affiliateStatusNote: string;
  isFeaturedSoftware?: boolean;
  isDigitalProduct?: boolean;
  isRecommended?: boolean;
  internalDownloadSlug?: string;
}

export interface ProductComparison {
  id: string;
  title: string;
  leftName: string;
  rightName: string;
  category: string;
  summary: string;
  rows: Array<{ criterion: string; left: string; right: string }>;
  verdict: string;
}

export interface DealOffer {
  id: string;
  title: string;
  partner: string;
  offerType: string;
  description: string;
  internalLink: string;
  externalUrl?: string;
  disclosureNote: string;
}

export interface EditorialArticle {
  slug: string;
  title: string;
  category: "Online Earning" | "Website Building" | "AI Tutorials" | "Productivity" | "Digital Skills";
  readTime: string;
  image: string;
  excerpt: string;
  keyPoints: string[];
  route: string;
}

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    shortDescription: "Server-secured writing, summarizing, research, chat, and image AI assistants.",
    subcategories: ["AI Writing", "AI Chat & Research", "Content Rewriting", "AI Image Generation"],
    image: SITE_CONFIG.images.aiStudio,
    primaryRoute: "/ai-tools",
  },
  {
    slug: "productivity",
    name: "Productivity",
    shortDescription: "Time-saving calculators, QR utilities, speech readers, and daily workflow helpers.",
    subcategories: ["Reading Time", "Text-to-Speech", "QR Codes", "Age & BMI Calculators"],
    image: SITE_CONFIG.images.heroWorkspace,
    primaryRoute: "/free-tools",
  },
  {
    slug: "writing-and-content",
    name: "Writing and Content",
    shortDescription: "Word counters, text cleaners, grammar checks, case converters, and summarizers.",
    subcategories: ["Word & Character Counts", "Text Formatting & Cleaning", "Grammar & Style", "Summarizers"],
    image: SITE_CONFIG.images.digitalResourcesKit,
    primaryRoute: "/free-tools",
  },
  {
    slug: "seo-and-marketing",
    name: "SEO and Marketing",
    shortDescription: "SERP snippet previews, blog keyword matrices, Semrush insights, and funnel builders.",
    subcategories: ["Meta Tag Helpers", "Keyword Planning", "SEO Suites", "Affiliate Funnels"],
    image: SITE_CONFIG.images.seoAnalytics,
    primaryRoute: "/affiliate-programs",
  },
  {
    slug: "image-and-design",
    name: "Image and Design",
    shortDescription: "Browser-local image resizing, WebP compression, format conversion, Canva & Envato.",
    subcategories: ["Image Compression", "Resizing & Cropping", "Format Conversion", "Design Platforms"],
    image: SITE_CONFIG.images.designCreative,
    primaryRoute: "/marketplace",
  },
  {
    slug: "pdf-and-documents",
    name: "PDF and Documents",
    shortDescription: "Client-side PDF merging, page extraction, and metadata inspection with zero upload.",
    subcategories: ["Merge PDFs", "Split & Extract Pages", "Metadata Inspector", "Markdown Export"],
    image: SITE_CONFIG.images.digitalResourcesKit,
    primaryRoute: "/tools/pdf-tools",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    shortDescription: "JSON formatter/validator, Markdown editor, Base64, URL encoding, and Web Crypto passwords.",
    subcategories: ["JSON & Markdown", "Base64 & URL Encoding", "Password Entropy", "Static Hosting"],
    image: SITE_CONFIG.images.aiStudio,
    primaryRoute: "/free-tools",
  },
  {
    slug: "business-tools",
    name: "Business Tools",
    shortDescription: "Margin & percentage math, unit conversion, brand naming, and media kit templates.",
    subcategories: ["Margin & Markup", "Unit Conversions", "Brand Naming", "Media Kits"],
    image: SITE_CONFIG.images.affiliateEditorial,
    primaryRoute: "/free-tools",
  },
  {
    slug: "website-building",
    name: "Website Building",
    shortDescription: "GitHub Pages static guides, Systeme.io funnels, and beginner website launch stacks.",
    subcategories: ["Static Sites (Vite)", "Funnel Builders", "WordPress Launch", "SEO Checklists"],
    image: SITE_CONFIG.images.heroWorkspace,
    primaryRoute: "/build-a-website",
  },
  {
    slug: "hosting",
    name: "Hosting",
    shortDescription: "Compare Hostinger, Bluehost, GitHub Pages ($0), and Node.js backend hosting options.",
    subcategories: ["GitHub Pages ($0)", "WordPress Hosting", "Node.js API Servers", "Cloud Run / Render"],
    image: SITE_CONFIG.images.hostingCloud,
    primaryRoute: "/marketplace",
  },
  {
    slug: "software",
    name: "Software",
    shortDescription: "Curated SaaS platforms across marketing, design, video, hosting, and business operations.",
    subcategories: ["SEO & Funnels", "Design & Creative", "Video Production", "Business Operations"],
    image: SITE_CONFIG.images.videoMedia,
    primaryRoute: "/marketplace",
  },
  {
    slug: "digital-resources",
    name: "Digital Resources",
    shortDescription: "Downloadable SEO checklists, affiliate CSV trackers, eBooks, and starter website kits.",
    subcategories: ["Free Checklists", "CSV Spreadsheets", "Website Templates", "Media Kits"],
    image: SITE_CONFIG.images.digitalResourcesKit,
    primaryRoute: "/resources",
  },
  {
    slug: "online-earning",
    name: "Online Earning",
    shortDescription: "Realistic digital business models, affiliate ethics, and sustainable publisher strategies.",
    subcategories: ["Affiliate Marketing", "Digital Products", "Utility Micro-Sites", "Direct Sponsorships"],
    image: SITE_CONFIG.images.affiliateEditorial,
    primaryRoute: "/online-earning",
  },
  {
    slug: "education",
    name: "Education",
    shortDescription: "InfoLinky Learning Center tutorials, free starter eBook, and structured skill playbooks.",
    subcategories: ["Free eBook", "AI Prompting", "Technical SEO", "Digital Skills"],
    image: SITE_CONFIG.images.learningGuides,
    primaryRoute: "/learning-center",
  },
];

export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    slug: "systeme-io-platform",
    id: "prod-systeme-io",
    name: "Systeme.io All-in-One Funnel & Email Suite",
    vendor: "Systeme.io",
    category: "Marketing Tools",
    marketplaceCategorySlug: "seo-and-marketing",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.affiliateEditorial,
    shortDescription: "Funnel builder, email autoresponder, course hosting, and digital product checkout in one workspace.",
    overview:
      "Systeme.io replaces separate landing page builders, email tools, and course platforms for lean online businesses. InfoLinky uses Systeme.io to power its Free eBook lead magnet funnel.",
    features: [
      "Drag-and-drop funnel & opt-in page builder",
      "Automated email sequences & tag segmentation",
      "Digital course hosting & integrated affiliate management",
    ],
    benefits: [
      "Generous free starting tier lets creators launch an eBook funnel at $0",
      "Predictable pricing without stacking multiple SaaS subscriptions",
    ],
    limitations: [
      "Less visual design flexibility than custom React or WordPress + page builders",
      "Advanced enterprise CRM reporting is minimal",
    ],
    pricingInfo: "Free plan available; paid tiers scale by contacts (verify current rates on official site)",
    ratingInfo: "No unverified user ratings displayed — see editorial Strengths & Limitations below",
    reviewSummary: "Best-in-class starting value for creators launching lead magnets and email lists quickly.",
    comparisonNote: "Simpler and more affordable than stitching together separate ClickFunnels + Mailchimp stacks.",
    officialUrl: "https://systeme.io/",
    affiliateUrl: "https://systeme.io/affiliate-program",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: true,
    isRecommended: true,
  },
  {
    slug: "semrush-seo-suite",
    id: "prod-semrush",
    name: "Semrush SEO & Content Intelligence Suite",
    vendor: "Semrush",
    category: "SEO Software",
    marketplaceCategorySlug: "seo-and-marketing",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.seoAnalytics,
    shortDescription: "Keyword research, technical site audits, backlink tracking, and competitor SERP intelligence.",
    overview:
      "Semrush is a comprehensive search marketing platform built for agencies, SEO publishers, and B2B teams tracking organic rankings and content opportunities.",
    features: [
      "Keyword Magic Tool with search volume & difficulty estimates",
      "Automated technical crawler for broken links, canonicals, and Core Web Vitals",
      "Domain vs. Domain keyword gap & backlink audit reports",
    ],
    benefits: [
      "Consolidates keyword discovery, rank tracking, and site auditing under one login",
      "Strong historical SERP data across US, UK, AU, and EU markets",
    ],
    limitations: [
      "Monthly subscription cost is high for solo beginners",
      "Traffic figures are modeled estimates rather than direct Analytics numbers",
    ],
    pricingInfo: "Subscription SaaS (verify live monthly/annual plans on Semrush official pricing page)",
    ratingInfo: "Editorial evaluation only — no invented aggregate star scores",
    reviewSummary: "Worth the investment once organic content or client retainers generate recurring revenue.",
    comparisonNote: "Broader PPC + content toolkit than single-purpose rank trackers.",
    officialUrl: "https://www.semrush.com/",
    affiliateUrl: "https://www.semrush.com/partners/",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: true,
    isRecommended: true,
  },
  {
    slug: "hostinger-web-hosting",
    id: "prod-hostinger",
    name: "Hostinger Managed WordPress & Cloud Hosting",
    vendor: "Hostinger",
    category: "Web Hosting",
    marketplaceCategorySlug: "hosting",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.hostingCloud,
    shortDescription: "LiteSpeed-powered WordPress and cloud hosting with global data centers and guided setup.",
    overview:
      "Hostinger provides beginner-friendly web hosting with custom hPanel controls, automated SSL, and global server locations for WordPress blogs and small business sites.",
    features: [
      "LiteSpeed Web Server caching & free Let's Encrypt SSL",
      "1-click WordPress installer and staging tools on higher tiers",
      "Global server regions (USA, UK, Europe, Asia)",
    ],
    benefits: [
      "Low introductory multi-year pricing for new WordPress publishers",
      "Cleaner dashboard than legacy cPanel hosts",
    ],
    limitations: [
      "Standard renewal rates are higher than introductory promotional offers",
      "No phone support; support is ticket and live-chat based",
    ],
    pricingInfo: "Promotional multi-year plans with higher renewals (confirm live checkout total on Hostinger)",
    ratingInfo: "Editorial evaluation only — check official SLA & renewal terms",
    reviewSummary: "Strong entry-level host for dynamic WordPress sites; static sites can use GitHub Pages for $0.",
    comparisonNote: "Faster hPanel UX than traditional shared cPanel providers.",
    officialUrl: "https://www.hostinger.com/",
    affiliateUrl: "https://www.hostinger.com/affiliates",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: true,
  },
  {
    slug: "bluehost-wordpress-hosting",
    id: "prod-bluehost",
    name: "Bluehost WordPress Hosting & Domain Bundle",
    vendor: "Bluehost",
    category: "Website Builders",
    marketplaceCategorySlug: "website-building",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.heroWorkspace,
    shortDescription: "WordPress.org-recommended shared hosting with domain registration and beginner onboarding.",
    overview:
      "Bluehost caters primarily to US and global small businesses launching their first WordPress website or WooCommerce storefront.",
    features: [
      "Guided WordPress onboarding & block-based site setup",
      "Free domain name for the first year on qualifying plans",
      "24/7 chat and phone support tiers",
    ],
    benefits: [
      "Established ecosystem with straightforward WordPress installation",
      "Includes domain + hosting billing in a single account",
    ],
    limitations: [
      "Upsells during checkout require careful review",
      "Renewal pricing jumps after the initial promotional term",
    ],
    pricingInfo: "Tiered introductory plans (verify current term length and renewal rate on Bluehost)",
    ratingInfo: "Editorial evaluation only",
    reviewSummary: "Familiar starting point for WordPress beginners who value phone support.",
    comparisonNote: "Hostinger offers a faster LiteSpeed stack; Bluehost includes phone support.",
    officialUrl: "https://www.bluehost.com/",
    affiliateUrl: "https://www.bluehost.com/affiliates",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: false,
  },
  {
    slug: "canva-design-suite",
    id: "prod-canva",
    name: "Canva Visual Design & Brand Kit Platform",
    vendor: "Canva",
    category: "Graphic Design",
    marketplaceCategorySlug: "image-and-design",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.designCreative,
    shortDescription: "Browser-based graphic design studio for social banners, eBook PDFs, presentations, and ad creatives.",
    overview:
      "Canva empowers marketers, educators, and small businesses to design consistent visual collateral directly in the browser without complex desktop suites.",
    features: [
      "Thousands of templates for social cards, slide decks, and PDF lead magnets",
      "Centralized Brand Kit for fonts, logos, and hex palettes",
      "Real-time team commenting and multi-format PNG/PDF/SVG export",
    ],
    benefits: [
      "Substantial Free tier covers most starter creator needs",
      "Dramatically shortens turnaround time for blog thumbnails and ad creatives",
    ],
    limitations: [
      "Less suited for custom vector logo engineering or print-prepress CMYK precision",
    ],
    pricingInfo: "Free tier available; Pro & Teams plans billed monthly/annually (verify on Canva.com)",
    ratingInfo: "Editorial evaluation only",
    reviewSummary: "Indispensable visual companion for bloggers, affiliates, and small marketing teams.",
    comparisonNote: "Best for rapid layout assembly; pair with Envato Elements for raw stock video/themes.",
    officialUrl: "https://www.canva.com/",
    affiliateUrl: "https://www.canva.com/affiliates/",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: true,
    isRecommended: true,
  },
  {
    slug: "envato-elements-library",
    id: "prod-envato",
    name: "Envato Elements Creative Asset Subscription",
    vendor: "Envato",
    category: "Video Editing",
    marketplaceCategorySlug: "image-and-design",
    productType: "Affiliate Partner",
    image: SITE_CONFIG.images.videoMedia,
    shortDescription: "Unlimited downloads of stock video, motion templates, WordPress themes, fonts, and audio tracks.",
    overview:
      "Envato Elements offers agencies, video editors, and web developers an all-access creative asset library under a single commercial license.",
    features: [
      "Premiere Pro, After Effects, and DaVinci Resolve video templates",
      "WordPress themes, Figma UI kits, fonts, and royalty-free music",
      "Simple per-project commercial licensing",
    ],
    benefits: [
      "Predictable flat subscription replaces expensive per-clip stock video purchases",
    ],
    limitations: [
      "Assets must be registered to a specific project while subscription is active",
    ],
    pricingInfo: "Monthly or discounted annual individual/team subscription (verify on Envato)",
    ratingInfo: "Editorial evaluation only",
    reviewSummary: "High ROI for YouTube creators, video editors, and freelance web designers.",
    comparisonNote: "Complements Canva by providing raw Premiere/After Effects motion assets and code themes.",
    officialUrl: "https://elements.envato.com/",
    affiliateUrl: "https://www.envato.com/affiliates/",
    affiliateStatusNote: "Official vendor URL (owner tracking parameter pending approval)",
    isFeaturedSoftware: true,
  },
  {
    slug: "infolinky-ai-studio-suite",
    id: "prod-infolinky-ai",
    name: "InfoLinky Server-Secured AI Tools Suite",
    vendor: "InfoLinky",
    category: "AI Software",
    marketplaceCategorySlug: "artificial-intelligence",
    productType: "Software",
    image: SITE_CONFIG.images.aiStudio,
    shortDescription:
      "8 standard server AI tools plus 1 AI Image Generator requiring a billing-enabled API key on a separately hosted Node.js backend.",
    overview:
      "InfoLinky's AI workspace includes 8 standard server AI tools (writing, blogging, email, product copy, rewriter, summarizer, chat, and research) plus 1 AI Image Generator that requires a billing-enabled API key. All AI features require a separately hosted Node.js backend (server.ts) so secret keys never touch browser bundles.",
    features: [
      "8 standard server AI tools: Writing, Blog Article, Email, Product Copy, Rewriter, Summarizer, Chat, and Research",
      "1 AI Image Generation Studio endpoint requiring a billing-enabled Gemini API key",
      "Server-side rate limiting (15/min, 60/day) and zero frontend API key exposure",
    ],
    benefits: [
      "Runs inside the same InfoLinky workspace alongside 27 offline browser tools when paired with a hosted Node.js backend",
    ],
    limitations: [
      "AI features require a separately hosted Node.js backend (server.ts) with GEMINI_API_KEY; static GitHub Pages builds need VITE_API_BASE_URL configured",
      "AI Image Generator specifically requires a billing-enabled Gemini API key",
    ],
    pricingInfo: "Open-source architecture; requires separately hosted Node.js backend + server API key (billing-enabled key for Image AI)",
    ratingInfo: "InfoLinky First-Party Module",
    reviewSummary: "Transparent, privacy-respecting AI workflow suite without client-side key leaks.",
    comparisonNote: "Separates static browser utilities from server-gated AI calls cleanly.",
    officialUrl: "https://infolinky.github.io/ai-tools",
    affiliateStatusNote: "First-party InfoLinky suite — no affiliate markup",
    isFeaturedSoftware: true,
  },
  {
    slug: "infolinky-productivity-bundle",
    id: "prod-infolinky-free-tools",
    name: "InfoLinky 27 Browser Productivity Utilities",
    vendor: "InfoLinky",
    category: "Productivity Software",
    marketplaceCategorySlug: "productivity",
    productType: "Software",
    image: SITE_CONFIG.images.dealsBundle,
    shortDescription: "Zero-login browser suite for Currency Converter, PDF merge/split, QR codes, image compression, JSON, Base64, and math.",
    overview:
      "Every utility in InfoLinky's Free Tools catalog runs locally in your browser using JavaScript, HTML5 Canvas, Web Crypto, and pdf-lib.",
    features: [
      "27 real interactive tools including Currency Converter, PDF Merge/Split, Image Resizer/Compressor, and QR SVG/PNG",
      "No file uploads to external servers for local utilities",
      "Instant copy, reset, and file download actions",
    ],
    benefits: [
      "100% free on GitHub Pages with instant response time",
    ],
    limitations: [
      "Client-side PDF tools cannot modify owner-password-encrypted PDFs",
    ],
    pricingInfo: "Free ($0) — 100% browser-based",
    ratingInfo: "InfoLinky Core Suite",
    reviewSummary: "Built for everyday creators, students, marketers, and developers.",
    comparisonNote: "Zero ads clutter or forced account registration.",
    officialUrl: "https://infolinky.github.io/free-tools",
    affiliateStatusNote: "First-party InfoLinky suite",
    isRecommended: true,
  },
  {
    slug: "infolinky-starter-ebook",
    id: "prod-infolinky-ebook",
    name: "Digital Tools & Online Business Starter eBook",
    vendor: "InfoLinky",
    category: "Educational Products",
    marketplaceCategorySlug: "education",
    productType: "Digital Product",
    image: SITE_CONFIG.images.ebookCover,
    shortDescription: "Actionable beginner manual covering lean website builds, free tools, SEO, and ethical affiliate funnels.",
    overview:
      "Written for creators and entrepreneurs worldwide, this starter guide breaks down how to combine static web tools, helpful content, and vetted partner programs.",
    features: [
      "GitHub Pages static architecture walkthrough",
      "Ethical affiliate selection & FTC disclosure checklist",
      "Content funnel setup via Systeme.io",
    ],
    benefits: [
      "Free access via InfoLinky's dedicated eBook page and Systeme.io delivery funnel",
    ],
    limitations: [
      "Delivered externally via Systeme.io email funnel rather than direct unauthenticated PDF file",
    ],
    pricingInfo: "Free ($0) via InfoLinky eBook Funnel",
    ratingInfo: "InfoLinky Educational Resource",
    reviewSummary: "Clear starting roadmap for launching a digital utility and content business.",
    comparisonNote: "Pairs directly with our downloadable Markdown and CSV templates.",
    officialUrl: SITE_CONFIG.freeEbookUrl,
    affiliateUrl: SITE_CONFIG.freeEbookUrl,
    affiliateStatusNote: "Official InfoLinky Systeme.io Funnel",
    isDigitalProduct: true,
    isRecommended: true,
    internalDownloadSlug: "/free-ebook",
  },
  {
    slug: "infolinky-seo-launch-pack",
    id: "prod-seo-checklist-pack",
    name: "Technical SEO & Affiliate Tracker Starter Kit",
    vendor: "InfoLinky",
    category: "Business Software",
    marketplaceCategorySlug: "digital-resources",
    productType: "Digital Product",
    image: SITE_CONFIG.images.digitalResourcesKit,
    shortDescription: "Instant free downloads: Technical SEO Checklist (.md), Affiliate Tracker (.csv), and Media Kit (.md).",
    overview:
      "Ready-to-use Markdown and CSV templates engineered for publishers launching new content websites, affiliate directories, and direct sponsorship rate cards.",
    features: [
      "Technical SEO & Search Console launch checklist (.md)",
      "Affiliate network commission & cookie tracker spreadsheet (.csv)",
      "Direct sponsorship & banner rate card template (.md)",
    ],
    benefits: [
      "Immediate browser download with zero email wall",
    ],
    limitations: [
      "Static template files—open in Excel, Google Sheets, Notion, or any Markdown editor",
    ],
    pricingInfo: "Free ($0) Instant Download",
    ratingInfo: "InfoLinky Resource Pack",
    reviewSummary: "Practical operational templates ready for day-one publishing.",
    comparisonNote: "Customize and reuse across unlimited client or personal sites.",
    officialUrl: "https://infolinky.github.io/resources",
    affiliateStatusNote: "First-party InfoLinky Digital Download",
    isDigitalProduct: true,
    internalDownloadSlug: "/resources",
  },
  {
    slug: "infolinky-learning-playbook",
    id: "prod-learning-guides",
    name: "Digital Skills & Website Launch Study Guides",
    vendor: "InfoLinky",
    category: "Educational Products",
    marketplaceCategorySlug: "education",
    productType: "Digital Product",
    image: SITE_CONFIG.images.learningGuides,
    shortDescription: "Structured tutorials on AI prompt clarity, GitHub Pages hosting, and sustainable online revenue.",
    overview:
      "A curated collection of practical tutorials published inside InfoLinky's Learning Center for self-taught builders, freelancers, and digital marketers.",
    features: [
      "Step-by-step GitHub Pages + Vite deployment guides",
      "AI workflow & prompt engineering fundamentals",
      "Beginner affiliate & direct advertising ethics",
    ],
    benefits: [
      "Plain-language guidance free from get-rich-quick hype",
    ],
    limitations: [
      "Self-paced web guides; no video course portal yet",
    ],
    pricingInfo: "Free ($0) Open Access",
    ratingInfo: "InfoLinky Learning Center",
    reviewSummary: "Grounded technical and digital business education.",
    comparisonNote: "Updated continuously alongside InfoLinky's tool directory.",
    officialUrl: "https://infolinky.github.io/learning-center",
    affiliateStatusNote: "First-party InfoLinky Educational Resource",
    isDigitalProduct: true,
    internalDownloadSlug: "/learning-center",
  },
];

export const PRODUCT_COMPARISONS: ProductComparison[] = [
  {
    id: "systeme-vs-wordpress",
    title: "Systeme.io vs. WordPress + Hostinger",
    leftName: "Systeme.io",
    rightName: "WordPress + Hostinger",
    category: "Funnels & Websites",
    summary: "Choosing between an all-in-one funnel builder and self-hosted WordPress publishing.",
    rows: [
      { criterion: "Best Primary Use", left: "Lead magnets, email funnels, digital products", right: "SEO blogs, large content libraries, full customization" },
      { criterion: "Starting Cost", left: "Free plan available ($0 to start)", right: "Domain + hosting plan required" },
      { criterion: "Maintenance", left: "Fully managed SaaS (zero plugins)", right: "Plugin, theme & backup updates needed" },
      { criterion: "Email Marketing", left: "Built-in autoresponder included", right: "Requires separate email provider" },
    ],
    verdict: "Start with Systeme.io for fast eBook/email funnels; pick WordPress + Hostinger for long-term editorial SEO.",
  },
  {
    id: "canva-vs-envato",
    title: "Canva vs. Envato Elements",
    leftName: "Canva",
    rightName: "Envato Elements",
    category: "Design & Creative Assets",
    summary: "Browser-based template editing vs. an unlimited library of raw creative assets.",
    rows: [
      { criterion: "Core Workflow", left: "Browser drag-and-drop graphic & PDF editor", right: "Download raw stock video, fonts, themes & templates" },
      { criterion: "Learning Curve", left: "Beginner-friendly (minutes)", right: "Requires Premiere, Figma, WordPress, or Illustrator" },
      { criterion: "Free Option", left: "Generous Free plan", right: "Paid subscription required for downloads" },
      { criterion: "Best For", left: "Social graphics, pitch decks, lead magnets", right: "Video editors, agencies, web developers" },
    ],
    verdict: "Use Canva for everyday marketing graphics; add Envato Elements when producing video or WordPress client work.",
  },
  {
    id: "github-pages-vs-shared-hosting",
    title: "GitHub Pages (Static) vs. Shared Web Hosting",
    leftName: "GitHub Pages (Vite/React)",
    rightName: "Hostinger / Bluehost",
    category: "Web Hosting",
    summary: "Zero-cost static site deployment vs. server-side PHP/database hosting.",
    rows: [
      { criterion: "Monthly Cost", left: "$0 / month for public repos", right: "Intro promotional rate + standard renewal" },
      { criterion: "Server Code / DB", left: "Static HTML/CSS/JS only (use external APIs)", right: "Includes PHP, MySQL & server storage" },
      { criterion: "Speed & Security", left: "Global CDN, minimal attack surface", right: "Depends on caching & WordPress maintenance" },
      { criterion: "Ideal For", left: "Browser tools, portfolios, SaaS frontends", right: "WordPress CMS & dynamic PHP apps" },
    ],
    verdict: "Use GitHub Pages (like InfoLinky!) for client-side tool sites; choose managed hosting when you need WordPress/MySQL.",
  },
];

export const DEALS_AND_OFFERS: DealOffer[] = [
  {
    id: "deal-infolinky-tools",
    title: "27 Browser-Native Tools — Forever Free Access",
    partner: "InfoLinky",
    offerType: "Always Free ($0)",
    description: "Run Currency Converter, PDF Merge/Split, QR Generator, Image Compressor, Base64, URL Encoder, Age & BMI Calculators locally with zero login.",
    internalLink: "/free-tools",
    disclosureNote: "First-party InfoLinky utility suite.",
  },
  {
    id: "deal-systeme-free",
    title: "Systeme.io Free Forever Starter Plan",
    partner: "Systeme.io",
    offerType: "Official Free Plan",
    description: "Launch your first eBook opt-in funnel and email list on Systeme.io's official free tier before upgrading.",
    internalLink: "/products/systeme-io-platform",
    externalUrl: "https://systeme.io/",
    disclosureNote: "Verify current free-tier contact limits on Systeme.io's official pricing page.",
  },
  {
    id: "deal-infolinky-templates",
    title: "Free SEO Launch Checklist & Affiliate CSV Bundle",
    partner: "InfoLinky Resources",
    offerType: "Free Instant Download",
    description: "Download our Technical SEO Checklist (.md), Affiliate Program Tracker (.csv), and Media Kit template (.md) directly.",
    internalLink: "/resources",
    disclosureNote: "First-party InfoLinky digital downloads.",
  },
  {
    id: "deal-canva-free",
    title: "Canva Free Tier for Creators & Bloggers",
    partner: "Canva",
    offerType: "Official Free Tier",
    description: "Design blog graphics, PDF covers, and social posts in your browser on Canva's official free plan.",
    internalLink: "/products/canva-design-suite",
    externalUrl: "https://www.canva.com/",
    disclosureNote: "Official vendor link; Pro upgrade optional.",
  },
];

export const LATEST_ARTICLES: EditorialArticle[] = [
  {
    slug: "how-to-run-ai-tools-safely-with-static-hosting",
    title: "How to Pair a $0 GitHub Pages Frontend with a Secure AI Backend",
    category: "Website Building",
    readTime: "5 min read",
    image: SITE_CONFIG.images.aiStudio,
    excerpt: "Why client-side utilities belong on static CDNs while Gemini API calls must stay behind a rate-limited Express server.",
    keyPoints: ["Keep GEMINI_API_KEY in server process.env", "Run 27 utilities locally in browser", "Use Web3Forms for static contact forms"],
    route: "/build-a-website",
  },
  {
    slug: "ethical-affiliate-publishing-guide",
    title: "Building High-Trust Software Reviews Without Fake Ratings",
    category: "Online Earning",
    readTime: "6 min read",
    image: SITE_CONFIG.images.affiliateEditorial,
    excerpt: "How transparent strengths, honest limitations, and clear disclosures outperform exaggerated affiliate hype.",
    keyPoints: ["Disclose affiliate links clearly", "Highlight who a tool is NOT for", "Compare total renewal pricing honestly"],
    route: "/affiliate-marketing",
  },
  {
    slug: "browser-privacy-pdf-and-image-workflows",
    title: "Client-Side PDF & Image Tools: Faster Workflows With Zero Server Uploads",
    category: "Productivity",
    readTime: "4 min read",
    image: SITE_CONFIG.images.digitalResourcesKit,
    excerpt: "Using HTML5 Canvas and pdf-lib in the browser keeps sensitive documents and assets on your own device.",
    keyPoints: ["Compress PNGs to WebP locally", "Merge & split PDFs in browser memory", "Verify JSON & Base64 offline"],
    route: "/free-tools",
  },
  {
    slug: "technical-seo-checklist-for-new-sites",
    title: "Technical SEO Foundations: Canonical URLs, Sitemaps & Subpath Routing",
    category: "Digital Skills",
    readTime: "5 min read",
    image: SITE_CONFIG.images.seoAnalytics,
    excerpt: "Practical checklist for ensuring GitHub Pages SPAs index cleanly in Google Search Console without 404 refresh errors.",
    keyPoints: ["Match root (/) Vite base paths", "Configure 404.html SPA recovery", "Verify sitemap.xml & robots.txt"],
    route: "/learning-center",
  },
];
