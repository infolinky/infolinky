export interface SoftwareReview {
  slug: string;
  name: string;
  category: string;
  summary: string;
  bestFor: string;
  pricingModel: string;
  strengths: string[];
  limitations: string[];
  officialUrl: string;
  verdict: string;
}

export interface DigitalProduct {
  id: string;
  title: string;
  category: "eBook" | "Website Template" | "Business Template" | "Productivity Resource" | "Downloadable Guide";
  accessType: "Free External Funnel" | "Instant Free Download" | "Future Paid Digital Delivery";
  description: string;
  externalUrl?: string;
  downloadFilename?: string;
  downloadContent?: string;
  priceNote: string;
}

export const SOFTWARE_REVIEWS: SoftwareReview[] = [
  {
    slug: "systeme-io-review",
    name: "Systeme.io",
    category: "Funnels & Email Marketing",
    summary:
      "An integrated funnel builder, email marketing suite, and digital product delivery platform built for lean online businesses.",
    bestFor: "Solo creators launching lead magnets, free eBooks, and digital courses on a tight budget.",
    pricingModel: "Free tier available; paid plans scale by contact list size",
    strengths: [
      "Combines landing pages, email campaigns, and digital delivery in one dashboard",
      "Free tier allows testing lead magnets before upgrading",
      "Built-in affiliate management for creators selling digital products",
    ],
    limitations: [
      "Design customization is less granular than standalone WordPress + Elementor",
      "Advanced enterprise CRM branching is limited",
    ],
    officialUrl: "https://systeme.io/",
    verdict:
      "A practical starting stack for creators who prefer launching quickly over maintaining multiple separate plugins.",
  },
  {
    slug: "semrush-review",
    name: "Semrush",
    category: "SEO & Content Intelligence",
    summary:
      "Comprehensive keyword research, competitor traffic estimation, backlink auditing, and technical SEO crawling platform.",
    bestFor: "Content publishers, SEO consultants, and B2B teams conducting systematic keyword planning.",
    pricingModel: "Subscription-based (verify current monthly/annual plans on official site)",
    strengths: [
      "Deep historical keyword difficulty and SERP feature analysis",
      "Automated technical site audits catch canonical, broken link, and schema issues",
      "Competitor domain gap comparison highlights underserved content angles",
    ],
    limitations: [
      "Entry subscription cost is steep for hobbyists",
      "Traffic estimates are modeled projections rather than exact Google Analytics data",
    ],
    officialUrl: "https://www.semrush.com/",
    verdict:
      "Ideal once a publication generates steady traffic or client retainers that justify dedicated SEO tooling.",
  },
  {
    slug: "hostinger-review",
    name: "Hostinger",
    category: "Web Hosting",
    summary:
      "Affordable LiteSpeed-powered shared and cloud hosting with global data centers and guided WordPress installation.",
    bestFor: "New website owners launching WordPress blogs, portfolios, or small business sites.",
    pricingModel: "Multi-year introductory promotional rates with higher standard renewals",
    strengths: [
      "Clean custom hPanel control panel simpler than legacy cPanel",
      "Free SSL certificates and global server region choices",
      "Strong entry-level page response times on LiteSpeed servers",
    ],
    limitations: [
      "Lowest advertised rates require multi-year upfront commitment",
      "Phone support is unavailable; support runs via live chat and tickets",
    ],
    officialUrl: "https://www.hostinger.com/",
    verdict:
      "Well suited for budget-conscious founders launching dynamic WordPress sites—while static sites like InfoLinky run free on GitHub Pages.",
  },
  {
    slug: "canva-review",
    name: "Canva",
    category: "Design & Brand Assets",
    summary:
      "Collaborative browser design studio for social graphics, pitch decks, lead magnet PDFs, and short-form visual assets.",
    bestFor: "Marketers, bloggers, and small businesses producing consistent visual assets without Adobe Creative Cloud.",
    pricingModel: "Generous Free plan; Canva Pro unlocks brand kits and background removal",
    strengths: [
      "Fast template-driven workflow for YouTube thumbnails, pins, and ad creatives",
      "Team brand kits enforce consistent hex colors and typography",
      "Exports clean print-ready PDFs and web-optimized PNG/JPGs",
    ],
    limitations: [
      "Vector precision and complex typography control trail dedicated tools like Figma or Illustrator",
    ],
    officialUrl: "https://www.canva.com/",
    verdict:
      "Essential everyday visual utility for digital publishers creating lead magnet covers and advertising creatives.",
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "free-ebook-funnel",
    title: "The InfoLinky Digital Tools & Online Business Starter eBook",
    category: "eBook",
    accessType: "Free External Funnel",
    description:
      "Practical guide covering browser productivity workflows, ethical affiliate selection, SEO foundations, and lean website launches.",
    externalUrl: "https://infolinky.systeme.io/",
    priceNote: "Free via InfoLinky Systeme.io Funnel",
  },
  {
    id: "seo-launch-checklist",
    title: "Technical SEO & Launch Verification Checklist (.md)",
    category: "Downloadable Guide",
    accessType: "Instant Free Download",
    description:
      "Ready-to-use Markdown checklist covering canonical tags, sitemap.xml, robots.txt, OpenGraph, Core Web Vitals, and Search Console verification.",
    downloadFilename: "infolinky-seo-launch-checklist.md",
    downloadContent: `# InfoLinky Technical SEO & Launch Checklist\n\n## 1. Indexability & Crawlability\n- [ ] Verify robots.txt allows public pages and points to sitemap.xml\n- [ ] Confirm unique <title> (30–60 chars) and <meta name="description"> (120–160 chars) per route\n- [ ] Confirm canonical URL matches preferred HTTPS domain\n- [ ] Submit sitemap.xml inside Google Search Console\n\n## 2. Social & Structured Data\n- [ ] Add og:title, og:description, og:type, twitter:card\n- [ ] Validate Schema.org JSON-LD (WebSite / SoftwareApplication)\n\n## 3. Compliance & Trust\n- [ ] Publish Affiliate Disclosure, Privacy Policy, Cookie Policy, Terms\n- [ ] Verify all outbound affiliate links carry rel="sponsored noopener noreferrer"\n- [ ] Confirm zero exposed API keys in frontend bundles\n`,
    priceNote: "Free Direct Download",
  },
  {
    id: "affiliate-comparison-sheet",
    title: "Affiliate Program Evaluation & Commission Tracker (.csv)",
    category: "Business Template",
    accessType: "Instant Free Download",
    description:
      "Structured CSV spreadsheet template for comparing cookie windows, payout minimums, payment methods (Payoneer/Wise), and network rules.",
    downloadFilename: "infolinky-affiliate-tracker-template.csv",
    downloadContent: `Program,Network,Category,Commission Model,Cookie Window,Payout Method,Min Payout,Tracking URL Status,Notes\nSemrush,Impact / Direct,SEO & Marketing,Recurring / CPA,120 Days,Wire / PayPal,Verify Official Terms,Pending Owner ID,High B2B intent\nSysteme.io,In-House,Funnels & Email,Lifetime Recurring,Lead-Based,PayPal / Wise,Verify Official Terms,Pending Owner ID,Powers Free eBook funnel\nHostinger,Impact / Direct,Web Hosting,Percentage CPA,30 Days,PayPal / Bank,Verify Official Terms,Pending Owner ID,Disclose renewal rates\nCanva,Impact,Design,CPA per Pro Signup,30 Days,Bank / PayPal,Verify Official Terms,Pending Owner ID,Strong free-to-pro onboarding\n`,
    priceNote: "Free Direct Download",
  },
  {
    id: "static-saas-landing-template",
    title: "Clean White SaaS & Tool Directory Website Starter Kit",
    category: "Website Template",
    accessType: "Future Paid Digital Delivery",
    description:
      "Modular React + Tailwind CSS template architecture optimized for GitHub Pages static deployment, tool pages, and ad-ready slots.",
    priceNote: "Planned Paid Product (Delivery Backend Required)",
  },
  {
    id: "ad-rate-card-sop",
    title: "Direct Sponsorship & Media Kit Proposal Template",
    category: "Productivity Resource",
    accessType: "Instant Free Download",
    description:
      "Clean Markdown media kit template for independent publishers pitching direct banner placements and sponsored software reviews.",
    downloadFilename: "infolinky-direct-ad-media-kit-template.md",
    downloadContent: `# Publisher Direct Advertising Media Kit Template\n\n## Audience Profile\n- Geographic Focus: USA, UK, Australia, Europe & Global Creators\n- Primary Reader Intent: Software discovery, productivity utilities, SEO & digital business\n\n## Available Placements\n1. Homepage Feature Banner (970x250 / 320x100)\n2. Directory Top Leaderboard (728x90)\n3. Article Sidebar Placement (300x250)\n4. Disclosed Sponsored Review (rel="sponsored")\n\n## Approval Policy\nAll creatives and landing pages undergo manual quality review and advance invoice confirmation before activation.\n`,
    priceNote: "Free Direct Download",
  },
];
