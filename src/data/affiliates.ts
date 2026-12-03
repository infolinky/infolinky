export interface AffiliateProgramItem {
  id: string;
  name: string;
  category: "SEO & Marketing" | "Funnels & Email" | "Web Hosting" | "Design & Assets" | "Affiliate Networks";
  commissionNote: string;
  cookieWindowNote: string;
  bestFor: string;
  officialProgramUrl: string;
  ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)";
  summary: string;
  pros: string[];
  considerations: string[];
}

export const AFFILIATE_PROGRAMS: AffiliateProgramItem[] = [
  {
    id: "semrush",
    name: "Semrush Partner Program",
    category: "SEO & Marketing",
    commissionNote: "Recurring / CPA model (verify current PartnerStack/Impact terms on official page)",
    cookieWindowNote: "Typically 120 days (confirm on official terms)",
    bestFor: "SEO agencies, content sites, B2B software reviewers",
    officialProgramUrl: "https://www.semrush.com/partners/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "All-in-one keyword research, technical site audit, and competitive intelligence suite widely used by digital marketers.",
    pros: ["Strong brand recognition across USA, UK, and Europe", "High average order value for SaaS referrals"],
    considerations: ["Strict brand-bidding PPC rules", "Requires active content quality review during approval"],
  },
  {
    id: "systeme-io",
    name: "Systeme.io Affiliate Program",
    category: "Funnels & Email",
    commissionNote: "Lifetime recurring commission (verify current percentage on official page)",
    cookieWindowNote: "Lead-based lifetime attribution (verify official terms)",
    bestFor: "Creators, eBook funnels, digital product educators",
    officialProgramUrl: "https://systeme.io/affiliate-program",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "All-in-one funnel builder, email autoresponder, and course hosting platform—also powering InfoLinky's Free eBook funnel.",
    pros: ["Accessible free plan eases visitor onboarding", "Built-in affiliate marketplace inside dashboard"],
    considerations: ["Verify minimum payout threshold and supported payout methods (PayPal/Wise)"],
  },
  {
    id: "hostinger",
    name: "Hostinger Affiliate Program",
    category: "Web Hosting",
    commissionNote: "Percentage-based CPA per qualifying hosting plan (verify official page)",
    cookieWindowNote: "Typically 30 days (verify official terms)",
    bestFor: "Website tutorials, WordPress setup guides, small business blogs",
    officialProgramUrl: "https://www.hostinger.com/affiliates",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Budget-friendly shared, cloud, and managed WordPress hosting popular with first-time website owners globally.",
    pros: ["Competitive entry pricing converts well for new creators", "Global data centers across US, Europe, and Asia"],
    considerations: ["Renewal rates are higher than introductory rates—disclose transparently to readers"],
  },
  {
    id: "bluehost",
    name: "Bluehost Affiliate Program",
    category: "Web Hosting",
    commissionNote: "Fixed CPA per qualified signup (verify current Impact terms)",
    cookieWindowNote: "Verify current Impact tracking terms",
    bestFor: "Beginner WordPress guides and US small business tutorials",
    officialProgramUrl: "https://www.bluehost.com/affiliates",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Established WordPress-recommended hosting provider with beginner onboarding and domain bundling.",
    pros: ["Recognized brand name for US beginners", "Managed via Impact partner tracking"],
    considerations: ["Chargeback/refund window applies before commissions finalize"],
  },
  {
    id: "canva",
    name: "Canva Affiliate Program",
    category: "Design & Assets",
    commissionNote: "CPA per Canva Pro referral (verify current Impact/official terms)",
    cookieWindowNote: "30 days (verify official Impact program sheet)",
    bestFor: "Design tutorials, social media managers, template creators",
    officialProgramUrl: "https://www.canva.com/affiliates/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Browser-based graphic design, presentation, and social media publishing suite with broad global adoption.",
    pros: ["Minimal friction for non-designers", "Strong conversion from free to Pro trials"],
    considerations: ["Program acceptance can be selective; high-quality design audience preferred"],
  },
  {
    id: "envato-elements",
    name: "Envato Elements Affiliate Program",
    category: "Design & Assets",
    commissionNote: "Per qualifying annual/monthly subscription referral (verify official page)",
    cookieWindowNote: "Verify current Impact tracking terms",
    bestFor: "Web developers, video editors, WordPress & template reviewers",
    officialProgramUrl: "https://www.envato.com/affiliates/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Unlimited subscription library for WordPress themes, presentation decks, stock video, fonts, and UI kits.",
    pros: ["Broad creative asset library appeals to agencies and freelancers", "Clear Impact dashboard reporting"],
    considerations: ["Only new customer subscriptions typically qualify for bounties"],
  },
  {
    id: "amazon-associates",
    name: "Amazon Associates",
    category: "Affiliate Networks",
    commissionNote: "Category-tiered % (1%–10% depending on product category)",
    cookieWindowNote: "24 hours (standard cart window)",
    bestFor: "Hardware reviews, desk setups, book recommendations",
    officialProgramUrl: "https://affiliate-program.amazon.com/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "World's largest physical & digital retail affiliate network with region-specific storefronts (US, UK, AU, EU).",
    pros: ["High buyer trust and conversion rates", "Earns on qualifying items in same 24h cart"],
    considerations: ["Must make qualifying sales within 180 days to keep account active", "Strict price-display API rules"],
  },
  {
    id: "cj-affiliate",
    name: "CJ Affiliate (Commission Junction)",
    category: "Affiliate Networks",
    commissionNote: "Varies by advertiser (SaaS, travel, finance, retail)",
    cookieWindowNote: "Advertiser-specific (7–90 days)",
    bestFor: "Established publishers seeking enterprise brand partnerships",
    officialProgramUrl: "https://www.cj.com/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Enterprise global affiliate network connecting publishers with thousands of verified software, retail, and finance brands.",
    pros: ["Reliable direct bank/Payoneer international payouts", "Detailed advertiser EPC & conversion metrics"],
    considerations: ["Individual advertisers require separate application approval"],
  },
  {
    id: "impact",
    name: "impact.com Partner Marketplace",
    category: "Affiliate Networks",
    commissionNote: "Varies by SaaS & brand partner",
    cookieWindowNote: "Advertiser-specific",
    bestFor: "SaaS reviewers, AI tool directories, B2B publishers",
    officialProgramUrl: "https://impact.com/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Modern partnership automation platform hosting Canva, Hostinger, Bluehost, Envato, and hundreds of leading SaaS companies.",
    pros: ["Clean unified tracking & transparent payout ledger", "Supports international bank/Payoneer transfers"],
    considerations: ["Each brand sets its own approval criteria and promotional restrictions"],
  },
  {
    id: "shareasale",
    name: "ShareASale (Awin Group)",
    category: "Affiliate Networks",
    commissionNote: "Varies by merchant (WP themes, SaaS, niche ecommerce)",
    cookieWindowNote: "Merchant-specific",
    bestFor: "WordPress bloggers, niche product comparison sites",
    officialProgramUrl: "https://www.shareasale.com/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Long-standing affiliate network home to thousands of independent software, WordPress plugin, and e-commerce merchants.",
    pros: ["Low entry barrier for newer content sites", "Strong selection of WordPress & SaaS merchants"],
    considerations: ["Interface is classic; check merchant reversal rates before promoting"],
  },
  {
    id: "clickbank",
    name: "ClickBank Marketplace",
    category: "Affiliate Networks",
    commissionNote: "Typically 30%–75% on digital courses & software (varies by vendor)",
    cookieWindowNote: "60 days (HopLink default)",
    bestFor: "Digital education & niche info-product promoters (vet vendors carefully)",
    officialProgramUrl: "https://www.clickbank.com/",
    ownerTrackingStatus: "Official URL (Owner Tracking ID Pending)",
    summary:
      "Global digital marketplace connecting product creators with affiliate marketers across education, software, and wellness.",
    pros: ["Instant HopLink generation for most listed offers", "Supports recurring digital subscriptions"],
    considerations: ["Product quality varies—always vet refund rates and vendor claims before recommending"],
  },
];
