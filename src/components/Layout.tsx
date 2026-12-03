import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronRight,
  BookOpen,
  Wrench,
  Sparkles,
  Package,
  LayoutGrid,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { AppLink, useRouter } from "../lib/router";
import { useMarketplaceStore } from "../lib/marketplaceStore";
import { SITE_CONFIG } from "../config/siteConfig";
import { ALL_TOOLS, AI_TOOLS, BROWSER_TOOLS } from "../data/toolsCatalog";
import { MARKETPLACE_CATEGORIES, MARKETPLACE_PRODUCTS, LATEST_ARTICLES } from "../data/marketplace";

const SECONDARY_NAV = [
  { label: "Home", to: "/" },
  { label: "AI Tools", to: "/ai-tools" },
  { label: "Free Tools", to: "/free-tools" },
  { label: "Currency Converter", to: "/tools/currency-converter" },
  { label: "Software Marketplace", to: "/software-marketplace" },
  { label: "Categories", to: "/categories" },
  { label: "Reviews & Comparisons", to: "/comparisons" },
  { label: "Digital Resources", to: "/resources" },
  { label: "Online Earning", to: "/online-earning" },
  { label: "Learning Center", to: "/learning-center" },
  { label: "eBook", to: "/free-ebook" },
  { label: "Deals & Offers", to: "/deals" },
  { label: "Contact", to: "/contact" },
];

type SearchSuggestion = {
  id: string;
  label: string;
  sublabel: string;
  type: "AI Tool" | "Free Tool" | "Product" | "Category" | "Article";
  to: string;
};

export function Layout({ children }: { children: React.ReactNode }) {
  const { path, search, navigate } = useRouter();
  const { totalCartCount, totalWishlistCount } = useMarketplaceStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchScope, setSearchScope] = useState("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [path, search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const suggestions = useMemo<SearchSuggestion[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matches: SearchSuggestion[] = [];

    if (searchScope === "all" || searchScope === "tools") {
      for (const t of ALL_TOOLS) {
        if (
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        ) {
          matches.push({
            id: `tool-${t.slug}`,
            label: t.name,
            sublabel: `${t.category} · ${t.modeLabel}`,
            type: t.executionMode === "server-ai" || t.executionMode === "paid-api-required" ? "AI Tool" : "Free Tool",
            to: `/tools/${t.slug}`,
          });
        }
      }
    }

    if (searchScope === "all" || searchScope === "products") {
      for (const p of MARKETPLACE_PRODUCTS) {
        if (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
        ) {
          matches.push({
            id: `prod-${p.slug}`,
            label: p.name,
            sublabel: `${p.category} · ${p.vendor}`,
            type: "Product",
            to: `/products/${p.slug}`,
          });
        }
      }
    }

    if (searchScope === "all" || searchScope === "categories") {
      for (const c of MARKETPLACE_CATEGORIES) {
        if (c.name.toLowerCase().includes(q) || c.shortDescription.toLowerCase().includes(q)) {
          matches.push({
            id: `cat-${c.slug}`,
            label: c.name,
            sublabel: c.subcategories.slice(0, 3).join(" · "),
            type: "Category",
            to: `/categories/${c.slug}`,
          });
        }
      }
    }

    if (searchScope === "all" || searchScope === "guides") {
      for (const a of LATEST_ARTICLES) {
        if (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)) {
          matches.push({
            id: `art-${a.slug}`,
            label: a.title,
            sublabel: `${a.category} · ${a.readTime}`,
            type: "Article",
            to: a.route,
          });
        }
      }
    }

    return matches.slice(0, 8);
  }, [searchQuery, searchScope]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDropdownOpen(false);
    const q = searchQuery.trim();
    navigate(`/search?q=${encodeURIComponent(q)}&scope=${encodeURIComponent(searchScope)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#222222]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FF9900] focus:text-[#101C35] focus:font-bold focus:rounded-md"
      >
        Skip to main content
      </a>

      {/* Amazon-Inspired 2-Row Marketplace Header */}
      <header className="sticky top-0 z-40 bg-[#101C35] text-white shadow-sm">
        {/* Row 1: Brand Logo + Prominent Marketplace Search + Account / Wishlist / Cart */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 lg:gap-5">
          {/* Original InfoLinky Geometric Mark & Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close marketplace menu" : "Open marketplace menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <AppLink
              to="/"
              className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9900]"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="32" height="32" rx="8" fill="#FF9900" />
                <path
                  d="M9 11.5C9 10.1193 10.1193 9 11.5 9H15V12.5H12.5V19.5H15V23H11.5C10.1193 23 9 21.8807 9 20.5V11.5Z"
                  fill="#101C35"
                />
                <path
                  d="M17 9H20.5C21.8807 9 23 10.1193 23 11.5V20.5C23 21.8807 21.8807 23 20.5 23H17V19.5H19.5V12.5H17V9Z"
                  fill="#101C35"
                />
                <rect x="13.5" y="14.5" width="5" height="3" rx="1.5" fill="#101C35" />
              </svg>
              <div className="leading-tight">
                <span className="text-xl font-bold tracking-tight text-white block">
                  Info<span className="text-[#FF9900]">Linky</span>
                </span>
                <span className="hidden sm:block text-[10px] font-medium text-slate-300 tracking-wide">
                  DIGITAL MARKETPLACE
                </span>
              </div>
            </AppLink>
          </div>

          {/* Account, Wishlist, Shopping Cart (Right side on mobile & desktop) */}
          <div className="flex items-center gap-2 sm:gap-3 lg:order-3 shrink-0">
            <AppLink
              to="/login"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs"
            >
              <User className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
              <div className="leading-tight text-left">
                <span className="block text-[10px] text-slate-300">Account</span>
                <span className="font-semibold text-white">Login / Register</span>
              </div>
            </AppLink>

            <AppLink
              to="/wishlist"
              className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs"
              aria-label={`Wishlist (${totalWishlistCount} saved items)`}
            >
              <Heart className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
              <span className="hidden md:inline font-semibold">Wishlist</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF9900] text-[#101C35] font-mono text-[11px] font-bold">
                {totalWishlistCount}
              </span>
            </AppLink>

            <AppLink
              to="/cart"
              className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs"
              aria-label={`Shopping Cart (${totalCartCount} items)`}
            >
              <ShoppingCart className="w-5 h-5 text-[#FF9900]" aria-hidden="true" />
              <span className="hidden md:inline font-semibold">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF9900] text-[#101C35] font-mono text-[11px] font-bold">
                {totalCartCount}
              </span>
            </AppLink>
          </div>

          {/* Prominent Amazon-Style Search Bar */}
          <div ref={searchBoxRef} className="relative w-full lg:flex-1 lg:order-2">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-stretch rounded-lg overflow-hidden bg-white border-2 border-transparent focus-within:border-[#FF9900] shadow-sm"
            >
              <label htmlFor="marketplace-scope" className="sr-only">
                Search Category
              </label>
              <select
                id="marketplace-scope"
                value={searchScope}
                onChange={(e) => setSearchScope(e.target.value)}
                className="hidden sm:block bg-[#F5F6F8] text-[#222222] text-xs font-semibold px-3 border-r border-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="all">All Marketplace</option>
                <option value="tools">Tools ({ALL_TOOLS.length})</option>
                <option value="products">Software &amp; Products</option>
                <option value="categories">Categories</option>
                <option value="guides">Guides &amp; Articles</option>
              </select>

              <label htmlFor="marketplace-search-input" className="sr-only">
                Search InfoLinky tools, software, and guides
              </label>
              <input
                id="marketplace-search-input"
                type="search"
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setDropdownOpen(false);
                }}
                placeholder="Search AI tools, free utilities, software, eBooks, categories..."
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-slate-400 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Search marketplace"
                className="px-4 sm:px-5 bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] font-bold flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            </form>

            {/* Live Instant Search Suggestions */}
            {dropdownOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-xl border border-slate-200 bg-white text-[#222222] shadow-xl overflow-hidden">
                {suggestions.length === 0 ? (
                  <div className="p-4 text-xs text-slate-500 flex items-center justify-between">
                    <span>No instant match for "{searchQuery}". Press Enter to run full marketplace search.</span>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      Search All
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                    {suggestions.map((item) => (
                      <li key={item.id}>
                        <AppLink
                          to={item.to}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#F5F6F8] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {item.type === "AI Tool" ? (
                              <Sparkles className="w-4 h-4 text-[#FF9900] shrink-0" aria-hidden="true" />
                            ) : item.type === "Free Tool" ? (
                              <Wrench className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                            ) : item.type === "Product" ? (
                              <Package className="w-4 h-4 text-[#101C35] shrink-0" aria-hidden="true" />
                            ) : item.type === "Category" ? (
                              <LayoutGrid className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                            ) : (
                              <FileText className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                            )}
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#101C35] truncate">{item.label}</p>
                              <p className="text-xs text-slate-500 truncate">{item.sublabel}</p>
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F5F6F8] text-[#101C35] whitespace-nowrap shrink-0">
                            {item.type}
                          </span>
                        </AppLink>
                      </li>
                    ))}
                    <li className="bg-[#F5F6F8]">
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full px-4 py-2.5 text-xs font-bold text-[#101C35] hover:text-[#FF9900] flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>View all marketplace results for "{searchQuery}"</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Row 2: Secondary Marketplace Navigation Bar */}
        <nav
          aria-label="Marketplace Navigation"
          className="hidden lg:block bg-[#192A4D] border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5">
              {SECONDARY_NAV.map((item) => {
                const active =
                  path === item.to ||
                  (item.to === "/free-tools" && path === "/productivity-tools") ||
                  (item.to === "/software-marketplace" && path === "/marketplace") ||
                  (item.to !== "/" && path.startsWith(item.to + "/"));
                return (
                  <AppLink
                    key={item.to}
                    to={item.to}
                    className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#FF9900] text-[#101C35]"
                        : "text-slate-100 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </AppLink>
                );
              })}
            </div>
            <AppLink
              to="/free-ebook"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900] hover:text-white py-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Get Free eBook</span>
            </AppLink>
          </div>
        </nav>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Marketplace Navigation"
            className="lg:hidden border-t border-white/15 bg-[#101C35] text-white px-4 py-5 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/15">
              <AppLink
                to="/login"
                className="flex-1 text-center py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
              >
                Login
              </AppLink>
              <AppLink
                to="/register"
                className="flex-1 text-center py-2 rounded-lg bg-[#FF9900] text-[#101C35] text-xs font-bold"
              >
                Register
              </AppLink>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900] mb-2">
                  Marketplace &amp; Tools
                </p>
                <ul className="space-y-1 text-sm">
                  <li><AppLink to="/" className="block py-1.5 hover:text-[#FF9900]">Home</AppLink></li>
                  <li><AppLink to="/ai-tools" className="block py-1.5 hover:text-[#FF9900]">AI Tools ({AI_TOOLS.length})</AppLink></li>
                  <li><AppLink to="/free-tools" className="block py-1.5 hover:text-[#FF9900]">Free Tools ({BROWSER_TOOLS.length})</AppLink></li>
                  <li><AppLink to="/tools/currency-converter" className="block py-1.5 hover:text-[#FF9900]">Currency Converter</AppLink></li>
                  <li><AppLink to="/software-marketplace" className="block py-1.5 hover:text-[#FF9900]">Software Marketplace</AppLink></li>
                  <li><AppLink to="/categories" className="block py-1.5 hover:text-[#FF9900]">All {MARKETPLACE_CATEGORIES.length} Categories</AppLink></li>
                  <li><AppLink to="/deals" className="block py-1.5 hover:text-[#FF9900]">Deals &amp; Offers</AppLink></li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900] mb-2">
                  Guides &amp; Growth
                </p>
                <ul className="space-y-1 text-sm">
                  <li><AppLink to="/comparisons" className="block py-1.5 hover:text-[#FF9900]">Reviews &amp; Comparisons</AppLink></li>
                  <li><AppLink to="/resources" className="block py-1.5 hover:text-[#FF9900]">Digital Resources</AppLink></li>
                  <li><AppLink to="/online-earning" className="block py-1.5 hover:text-[#FF9900]">Online Earning</AppLink></li>
                  <li><AppLink to="/learning-center" className="block py-1.5 hover:text-[#FF9900]">Learning Center</AppLink></li>
                  <li><AppLink to="/free-ebook" className="block py-1.5 hover:text-[#FF9900]">Free eBook</AppLink></li>
                  <li><AppLink to="/affiliate-programs" className="block py-1.5 hover:text-[#FF9900]">Affiliate Programs</AppLink></li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF9900] mb-2">
                  Account &amp; Business
                </p>
                <ul className="space-y-1 text-sm">
                  <li><AppLink to="/cart" className="block py-1.5 hover:text-[#FF9900]">Shopping Cart ({totalCartCount})</AppLink></li>
                  <li><AppLink to="/wishlist" className="block py-1.5 hover:text-[#FF9900]">Wishlist ({totalWishlistCount})</AppLink></li>
                  <li><AppLink to="/dashboard" className="block py-1.5 hover:text-[#FF9900]">Local Workspace</AppLink></li>
                  <li><AppLink to="/advertise" className="block py-1.5 hover:text-[#FF9900]">Advertise With Us</AppLink></li>
                  <li><AppLink to="/pricing" className="block py-1.5 hover:text-[#FF9900]">Membership &amp; Pricing</AppLink></li>
                  <li><AppLink to="/contact" className="block py-1.5 hover:text-[#FF9900]">Contact</AppLink></li>
                </ul>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Back to top strip */}
      <div className="bg-[#192A4D] text-white text-center border-t border-white/10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-full py-3 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
        >
          Back to top
        </button>
      </div>

      {/* Professional Marketplace Footer */}
      <footer className="bg-[#101C35] text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-4">
              <AppLink to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white">
                <span>
                  Info<span className="text-[#FF9900]">Linky</span>
                </span>
              </AppLink>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Digital marketplace for {BROWSER_TOOLS.length} free browser utilities, 8 standard server AI tools plus 1 billing-enabled AI Image Generator (via a separately hosted Node.js backend), vetted software products, and educational resources built by {SITE_CONFIG.ownerName}.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-[#FF9900] hover:underline">
                  {SITE_CONFIG.contactEmail}
                </a>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <AppLink to="/free-ebook" className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:underline">
                  <span>Free eBook Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF9900] mb-3">Marketplace</h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><AppLink to="/software-marketplace" className="hover:text-white">Software Marketplace</AppLink></li>
                <li><AppLink to="/categories" className="hover:text-white">{MARKETPLACE_CATEGORIES.length} Main Categories</AppLink></li>
                <li><AppLink to="/ai-tools" className="hover:text-white">AI Tools ({AI_TOOLS.length})</AppLink></li>
                <li><AppLink to="/free-tools" className="hover:text-white">Free Tools ({BROWSER_TOOLS.length})</AppLink></li>
                <li><AppLink to="/tools/currency-converter" className="hover:text-white">Currency Converter</AppLink></li>
                <li><AppLink to="/deals" className="hover:text-white">Deals &amp; Offers</AppLink></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF9900] mb-3">Guides &amp; Growth</h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><AppLink to="/reviews" className="hover:text-white">Software Reviews</AppLink></li>
                <li><AppLink to="/comparisons" className="hover:text-white">Product Comparisons</AppLink></li>
                <li><AppLink to="/learning-center" className="hover:text-white">Learning Center</AppLink></li>
                <li><AppLink to="/online-earning" className="hover:text-white">Online Earning</AppLink></li>
                <li><AppLink to="/build-a-website" className="hover:text-white">Build a Website</AppLink></li>
                <li><AppLink to="/resources" className="hover:text-white">Digital Resources</AppLink></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF9900] mb-3">Account &amp; Partners</h2>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><AppLink to="/cart" className="hover:text-white">Shopping Cart ({totalCartCount})</AppLink></li>
                <li><AppLink to="/wishlist" className="hover:text-white">Wishlist ({totalWishlistCount})</AppLink></li>
                <li><AppLink to="/affiliate-programs" className="hover:text-white">Affiliate Programs</AppLink></li>
                <li><AppLink to="/advertise" className="hover:text-white">Advertise With Us</AppLink></li>
                <li><AppLink to="/contact" className="hover:text-white">Contact InfoLinky</AppLink></li>
                <li><AppLink to="/admin" className="hover:text-white">Owner Console</AppLink></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} InfoLinky ({SITE_CONFIG.ownerName}). Static frontend hosted via GitHub Pages (<code className="text-slate-300">infolinky.github.io</code>) with an optional Node.js/Express backend for server-side AI routes.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppLink to="/about" className="hover:text-white">About</AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/affiliate-disclosure" className="hover:text-white">Affiliate Disclosure</AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/privacy-policy" className="hover:text-white">Privacy Policy</AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/cookie-policy" className="hover:text-white">Cookie Policy</AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/terms" className="hover:text-white">Terms</AppLink>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
