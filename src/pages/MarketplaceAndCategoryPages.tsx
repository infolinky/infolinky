import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Tag,
  BookOpen,
  Scale,
  AlertTriangle,
} from "lucide-react";
import { AppLink, useRouter } from "../lib/router";
import { usePageMeta } from "../lib/seo";
import { useMarketplaceStore } from "../lib/marketplaceStore";
import { resolveProductCheckoutAction, validateVerifiedExternalUrl } from "../lib/vendorLinks";
import { SafeImage } from "../components/SafeImage";
import { AdSlot } from "../components/AdSlot";
import { ALL_TOOLS } from "../data/toolsCatalog";
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_PRODUCTS,
  PRODUCT_COMPARISONS,
  DEALS_AND_OFFERS,
  LATEST_ARTICLES,
  MarketplaceProduct,
  ProductCategory,
} from "../data/marketplace";
import { DIGITAL_PRODUCTS } from "../data/editorial";

const PRODUCT_CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "AI Software",
  "Website Builders",
  "Web Hosting",
  "SEO Software",
  "Productivity Software",
  "Graphic Design",
  "Video Editing",
  "Marketing Tools",
  "Business Software",
  "Educational Products",
];

export function ProductCard({ product }: { product: MarketplaceProduct }) {
  const { addToCart, toggleSavedProduct, isProductSaved, getCartItemQty } = useMarketplaceStore();
  const saved = isProductSaved(product.id);
  const inCartQty = getCartItemQty(product.id);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#FF9900] hover:shadow-sm transition-all">
      <div>
        <AppLink to={`/products/${product.slug}`} className="block relative aspect-[16/10] bg-[#F5F6F8] overflow-hidden">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
          />
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-[#101C35]/90 text-white text-[11px] font-semibold">
            {product.category}
          </span>
          {inCartQty > 0 && (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#059669] text-white text-[10px] font-bold">
              In Cart ({inCartQty})
            </span>
          )}
        </AppLink>

        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
            <span className="font-semibold text-[#059669]">{product.productType}</span>
            <span>{product.vendor}</span>
          </div>

          <AppLink to={`/products/${product.slug}`} className="block group">
            <h3 className="text-base font-bold text-[#101C35] group-hover:text-[#2563EB] line-clamp-2">
              {product.name}
            </h3>
          </AppLink>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{product.shortDescription}</p>
          <p className="text-[11px] font-medium text-slate-500 pt-1">{product.pricingInfo}</p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center gap-2">
        <AppLink
          to={`/products/${product.slug}`}
          className="flex-1 text-center py-2 px-3 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-semibold transition-colors"
        >
          View Product Details
        </AppLink>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            justAdded
              ? "bg-[#059669] text-white"
              : "bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35]"
          }`}
        >
          {justAdded ? "Added" : inCartQty > 0 ? `Add (${inCartQty})` : "Add"}
        </button>

        <button
          type="button"
          onClick={() => toggleSavedProduct(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            saved
              ? "border-[#FF9900] bg-[#FFF8EC] text-[#FF9900]"
              : "border-slate-200 text-slate-500 hover:border-[#FF9900] hover:text-[#FF9900]"
          }`}
        >
          <Heart className="w-4 h-4" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/* SOFTWARE & DIGITAL PRODUCT MARKETPLACE */
export function SoftwareMarketplacePage({ path = "/software-marketplace" }: { path?: string }) {
  usePageMeta({
    title: "Software & Digital Product Marketplace – InfoLinky",
    description:
      "Browse vetted AI software, web hosting, website builders, SEO tools, graphic design, video editing, and educational digital products.",
    path,
  });

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MARKETPLACE_PRODUCTS.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#FF9900]">
            10 Product Categories · Transparent Evaluations
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Software &amp; Digital Product Marketplace
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every marketplace card opens an internal InfoLinky Product Detail Page with real strengths, limitations, pricing notices, and official partner links—never misleading ratings.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search software, hosting, SEO..."
            className="w-full rounded-lg bg-white text-[#222222] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]"
          />
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white border border-slate-200">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              selectedCategory === cat ? "bg-[#FF9900] text-[#101C35]" : "text-slate-600 hover:text-[#101C35]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          No marketplace products matched "{query}". Clear your search filter to view all software &amp; digital products.
        </div>
      )}

      <AdSlot placement="directory" label="Marketplace Bottom Placement" />
    </div>
  );
}

/* INTERNAL PRODUCT DETAIL PAGE */
export function ProductDetailPage({ slug }: { slug: string }) {
  const product = MARKETPLACE_PRODUCTS.find((p) => p.slug === slug);
  const { addToCart, toggleSavedProduct, isProductSaved, getCartItemQty } = useMarketplaceStore();
  const [addedBanner, setAddedBanner] = useState(false);

  usePageMeta({
    title: product ? `${product.name} – InfoLinky Marketplace` : "Product Not Found",
    description: product ? product.shortDescription : "Product not found in InfoLinky marketplace.",
    path: `/products/${slug}`,
  });

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#101C35]">Product Not Found</h1>
        <p className="text-sm text-slate-600">The product "{slug}" was not found in the marketplace catalog.</p>
        <AppLink
          to="/software-marketplace"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF9900] text-[#101C35] text-sm font-bold"
        >
          Return to Software Marketplace
        </AppLink>
      </div>
    );
  }

  const saved = isProductSaved(product.id);
  const inCartQty = getCartItemQty(product.id);
  const checkoutResolution = resolveProductCheckoutAction(product);
  const affiliateCheck = product.affiliateUrl ? validateVerifiedExternalUrl(product.affiliateUrl) : null;
  const related = MARKETPLACE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product.id);
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <AppLink to="/" className="hover:text-[#101C35]">Home</AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <AppLink to="/software-marketplace" className="hover:text-[#101C35]">Software Marketplace</AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <AppLink to={`/categories/${product.marketplaceCategorySlug}`} className="hover:text-[#101C35]">
          {product.category}
        </AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[#101C35] font-semibold">{product.name}</span>
      </nav>

      {/* Main Amazon-style Product Split Hero */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-[#F5F6F8]">
            <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-[#101C35]">Editorial Transparency Notice</p>
            <p>{product.ratingInfo}</p>
            <p className="text-amber-700 font-medium">{product.affiliateStatusNote}</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded bg-[#101C35] text-white font-semibold">{product.category}</span>
              <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-[#059669] font-semibold">
                {product.productType}
              </span>
              <span className="text-slate-500">Vendor: <strong className="text-[#101C35]">{product.vendor}</strong></span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">{product.name}</h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{product.overview}</p>
          </div>

          <div className="rounded-xl bg-[#F5F6F8] border border-slate-200 p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-500">Pricing &amp; Availability</p>
            <p className="text-sm font-bold text-[#101C35]">{product.pricingInfo}</p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>
                {addedBanner
                  ? `Added (${inCartQty} in Cart)`
                  : inCartQty > 0
                  ? `In Cart (${inCartQty}) · Add More`
                  : "Add to Cart"}
              </span>
            </button>

            {inCartQty > 0 && (
              <AppLink
                to="/cart"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-emerald-300 bg-emerald-50 text-[#059669] text-sm font-bold hover:bg-emerald-100"
              >
                <span>Open Cart</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            )}

            <button
              type="button"
              onClick={() => toggleSavedProduct(product.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                saved
                  ? "border-[#FF9900] bg-[#FFF8EC] text-[#101C35]"
                  : "border-slate-300 bg-white text-[#101C35] hover:border-[#FF9900]"
              }`}
            >
              <Heart className="w-4 h-4 text-[#FF9900]" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
              <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
            </button>

            {checkoutResolution.kind === "internal" ? (
              <AppLink
                to={checkoutResolution.to}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-sm font-semibold"
              >
                <span>Open InfoLinky Access Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            ) : checkoutResolution.kind === "external" ? (
              <a
                href={checkoutResolution.url}
                target="_blank"
                rel={checkoutResolution.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-sm font-semibold"
              >
                <span>Official Website</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span
                role="status"
                title={checkoutResolution.reason}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Vendor Link Unavailable</span>
              </span>
            )}
          </div>

          {affiliateCheck && affiliateCheck.status === "verified" && !product.internalDownloadSlug && (
            <div className="pt-1">
              <a
                href={affiliateCheck.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
              >
                <span>Official Partner / Affiliate Portal ({affiliateCheck.hostname})</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Features, Benefits & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-slate-200 p-4 space-y-2">
              <h2 className="text-sm font-bold text-[#059669]">Key Features &amp; Benefits</h2>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {[...product.features, ...product.benefits].map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-2">
              <h2 className="text-sm font-bold text-[#101C35]">Important Limitations</h2>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {product.limitations.map((lim, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Review & Comparison Box */}
          <div className="rounded-xl border border-slate-200 bg-[#F5F6F8] p-4 space-y-2 text-sm">
            <p>
              <strong className="text-[#101C35]">Editorial Review Verdict:</strong>{" "}
              <span className="text-slate-700">{product.reviewSummary}</span>
            </p>
            <p className="text-xs text-slate-600">
              <strong className="text-[#101C35]">Comparison Note:</strong> {product.comparisonNote}{" "}
              <AppLink to="/comparisons" className="text-[#2563EB] font-semibold hover:underline">
                View full comparison tables →
              </AppLink>
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#101C35]">More in the Software Marketplace</h2>
          <AppLink to="/software-marketplace" className="text-xs font-bold text-[#2563EB] hover:underline">
            Browse All Products →
          </AppLink>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ALL 14 MARKETPLACE CATEGORIES INDEX */
export function CategoriesIndexPage() {
  usePageMeta({
    title: "Marketplace Categories – 14 Hubs Across AI, Tools & Business",
    description:
      "Explore all 14 main marketplace categories and subcategories across AI, Productivity, Writing, SEO, Image/PDF, Developer Tools, Hosting, and Education.",
    path: "/categories",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wide text-[#FF9900] mb-1">Complete Storefront Index</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101C35]">14 Marketplace Categories</h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">
          Every category opens its dedicated hub page listing matching free browser utilities, AI tools, curated software products, and subcategories.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MARKETPLACE_CATEGORIES.map((cat) => {
          const toolCount = ALL_TOOLS.filter((t) => t.marketplaceCategorySlug === cat.slug).length;
          const prodCount = MARKETPLACE_PRODUCTS.filter((p) => p.marketplaceCategorySlug === cat.slug).length;
          return (
            <AppLink
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#FF9900] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] bg-[#F5F6F8] overflow-hidden">
                  <SafeImage src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-5 space-y-2.5">
                  <h2 className="text-lg font-bold text-[#101C35] group-hover:text-[#2563EB]">{cat.name}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{cat.shortDescription}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.subcategories.map((sub) => (
                      <span key={sub} className="text-[11px] px-2 py-0.5 rounded bg-[#F5F6F8] text-slate-700 font-medium">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#101C35]">
                <span className="text-slate-500">
                  {toolCount} tools · {prodCount} products
                </span>
                <span className="inline-flex items-center gap-1 text-[#FF9900] group-hover:translate-x-0.5 transition-transform">
                  Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </AppLink>
          );
        })}
      </div>
    </div>
  );
}

/* INDIVIDUAL CATEGORY PAGE */
export function CategoryDetailPage({ slug }: { slug: string }) {
  const category = MARKETPLACE_CATEGORIES.find((c) => c.slug === slug);

  usePageMeta({
    title: category ? `${category.name} – InfoLinky Category` : "Category Not Found",
    description: category ? category.shortDescription : "Marketplace category page on InfoLinky.",
    path: `/categories/${slug}`,
  });

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#101C35]">Category Not Found</h1>
        <AppLink to="/categories" className="inline-flex px-5 py-2.5 rounded-lg bg-[#FF9900] text-[#101C35] text-sm font-bold">
          View All 14 Categories
        </AppLink>
      </div>
    );
  }

  const tools = ALL_TOOLS.filter((t) => t.marketplaceCategorySlug === category.slug);
  const products = MARKETPLACE_PRODUCTS.filter((p) => p.marketplaceCategorySlug === category.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <AppLink to="/" className="hover:text-[#101C35]">Home</AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <AppLink to="/categories" className="hover:text-[#101C35]">Categories</AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[#101C35] font-semibold">{category.name}</span>
      </nav>

      <div className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wide text-[#FF9900]">Marketplace Category Hub</p>
          <h1 className="text-3xl sm:text-4xl font-bold">{category.name}</h1>
          <p className="text-sm text-slate-300 max-w-2xl">{category.shortDescription}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {category.subcategories.map((sub) => (
              <span key={sub} className="text-xs px-2.5 py-1 rounded bg-white/10 text-white font-medium">
                {sub}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="rounded-xl overflow-hidden aspect-[16/10] border border-white/15">
            <SafeImage src={category.image} alt={category.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {tools.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#101C35]">Interactive Tools in {category.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((t) => (
              <AppLink
                key={t.slug}
                to={`/tools/${t.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-[#FF9900] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#059669]">{t.modeLabel}</span>
                  <h3 className="text-base font-bold text-[#101C35] mt-1">{t.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{t.shortDescription}</p>
                </div>
                <span className="mt-4 text-xs font-bold text-[#2563EB] inline-flex items-center gap-1">
                  Open Tool <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#101C35]">Software &amp; Digital Products in {category.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-700">
          Looking for dedicated guides or related tools in <strong className="text-[#101C35]">{category.name}</strong>?
        </p>
        <div className="flex flex-wrap gap-2">
          <AppLink
            to={category.primaryRoute}
            className="px-4 py-2 rounded-lg bg-[#FF9900] text-[#101C35] text-xs font-bold"
          >
            Open Dedicated Section
          </AppLink>
          <AppLink
            to="/categories"
            className="px-4 py-2 rounded-lg border border-slate-300 text-[#101C35] text-xs font-semibold"
          >
            All Categories
          </AppLink>
        </div>
      </div>
    </div>
  );
}

/* COMPARISONS PAGE */
export function ComparisonsPage() {
  usePageMeta({
    title: "Reviews & Product Comparisons – InfoLinky",
    description:
      "Side-by-side comparisons of Systeme.io vs WordPress, Canva vs Envato Elements, and GitHub Pages vs Shared Hosting.",
    path: "/comparisons",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900] mb-1">
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Side-by-Side Decision Matrices</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#101C35]">Reviews &amp; Product Comparisons</h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Honest technical comparisons showing real workflow fit, trade-offs, and transparent cost structures.
          </p>
        </div>
        <AppLink
          to="/reviews"
          className="px-4 py-2.5 rounded-lg bg-[#101C35] text-white text-xs font-bold whitespace-nowrap self-start"
        >
          Read Full Software Reviews →
        </AppLink>
      </div>

      <div className="space-y-8">
        {PRODUCT_COMPARISONS.map((comp) => (
          <section key={comp.id} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <span className="text-xs font-semibold text-[#2563EB]">{comp.category}</span>
              <h2 className="text-2xl font-bold text-[#101C35] mt-1">{comp.title}</h2>
              <p className="text-sm text-slate-600 mt-1">{comp.summary}</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F5F6F8] border-b border-slate-200 text-xs text-[#101C35]">
                  <tr>
                    <th className="py-3 px-4 font-bold">Criterion</th>
                    <th className="py-3 px-4 font-bold">{comp.leftName}</th>
                    <th className="py-3 px-4 font-bold">{comp.rightName}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comp.rows.map((r) => (
                    <tr key={r.criterion}>
                      <td className="py-3 px-4 font-semibold text-[#101C35]">{r.criterion}</td>
                      <td className="py-3 px-4 text-slate-700">{r.left}</td>
                      <td className="py-3 px-4 text-slate-700">{r.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-[#101C35] bg-[#FFF8EC] border border-[#FF9900]/40 rounded-lg px-4 py-3">
              <strong>Editorial Verdict:</strong> {comp.verdict}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

/* DEALS & OFFERS PAGE */
export function DealsOffersPage() {
  usePageMeta({
    title: "Deals, Free Tiers & Special Offers – InfoLinky",
    description:
      "Verified forever-free tiers, official partner free plans, and complimentary InfoLinky digital downloads.",
    path: "/deals",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900]">
            <Tag className="w-4 h-4" aria-hidden="true" />
            <span>Verified Free Plans &amp; Official Offers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold">Deals &amp; Special Offers</h1>
          <p className="text-sm text-slate-300">
            No fabricated discount coupons or artificial countdown timers. Every offer below links either to InfoLinky's $0 resources or official vendor free starter tiers.
          </p>
        </div>
        <div className="w-full lg:w-64 rounded-xl overflow-hidden border border-white/15 aspect-[16/10]">
          <SafeImage src={SITE_CONFIG_IMAGE_FALLBACK()} alt="InfoLinky deals and software bundles" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEALS_AND_OFFERS.map((deal) => (
          <article key={deal.id} className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold px-2.5 py-0.5 rounded bg-[#FFF8EC] text-[#101C35] border border-[#FF9900]/40">
                  {deal.offerType}
                </span>
                <span className="text-slate-500">{deal.partner}</span>
              </div>
              <h2 className="text-xl font-bold text-[#101C35]">{deal.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{deal.description}</p>
              <p className="text-xs text-slate-500 pt-1">{deal.disclosureNote}</p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <AppLink
                to={deal.internalLink}
                className="px-4 py-2 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-bold"
              >
                Open InfoLinky Page
              </AppLink>
              {deal.externalUrl && (() => {
                const dealUrl = validateVerifiedExternalUrl(deal.externalUrl);
                if (dealUrl.status !== "verified") {
                  return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-xs font-semibold text-amber-900">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Vendor Link Unavailable</span>
                    </span>
                  );
                }
                return (
                  <a
                    href={dealUrl.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:border-[#FF9900] text-xs font-semibold text-[#101C35]"
                  >
                    <span>Official Partner Offer</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })()}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SITE_CONFIG_IMAGE_FALLBACK() {
  return MARKETPLACE_PRODUCTS.find((p) => p.slug === "infolinky-productivity-bundle")?.image || "";
}

/* LEARNING CENTER */
export function LearningCenterPage() {
  usePageMeta({
    title: "Learning Center – Website, AI & Online Earning Tutorials",
    description:
      "Practical tutorials on pairing GitHub Pages with Gemini AI, ethical affiliate publishing, client-side browser workflows, and technical SEO.",
    path: "/learning-center",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] mb-1">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Step-by-Step Digital Playbooks</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#101C35]">InfoLinky Learning Center</h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Structured tutorials covering static web engineering, browser tool workflows, SEO foundations, and practical online business education.
          </p>
        </div>
        <AppLink
          to="/free-ebook"
          className="px-5 py-2.5 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-xs font-bold whitespace-nowrap self-start"
        >
          Get Free Starter eBook
        </AppLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LATEST_ARTICLES.map((art) => (
          <article key={art.slug} className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] bg-[#F5F6F8] overflow-hidden">
                <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 space-y-3">
                <p className="text-xs font-semibold text-[#2563EB]">
                  {art.category} · <span className="text-slate-500">{art.readTime}</span>
                </p>
                <h2 className="text-xl font-bold text-[#101C35]">{art.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{art.excerpt}</p>
                <ul className="space-y-1 pt-2 text-xs text-slate-700">
                  {art.keyPoints.map((kp) => (
                    <li key={kp} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-100">
              <AppLink to={art.route} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101C35] hover:text-[#FF9900]">
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </AppLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* FULL MARKETPLACE SEARCH PAGE (/search) */
export function SiteSearchPage() {
  const { search } = useRouter();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const initialQ = params.get("q") || "";
  const initialScope = params.get("scope") || "all";

  const [query, setQuery] = useState(initialQ);
  const [scope, setScope] = useState(initialScope);

  useEffect(() => {
    setQuery(params.get("q") || "");
    setScope(params.get("scope") || "all");
  }, [params]);

  usePageMeta({
    title: query ? `Search Results for "${query}" – InfoLinky` : "Marketplace Search – InfoLinky",
    description: "Search across all AI tools, free browser tools, marketplace software, categories, and articles.",
    path: "/search",
  });

  const q = query.trim().toLowerCase();

  const matchingTools = useMemo(() => {
    if (scope !== "all" && scope !== "tools") return [];
    return ALL_TOOLS.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [q, scope]);

  const matchingProducts = useMemo(() => {
    if (scope !== "all" && scope !== "products") return [];
    return MARKETPLACE_PRODUCTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q)
    );
  }, [q, scope]);

  const matchingCategories = useMemo(() => {
    if (scope !== "all" && scope !== "categories") return [];
    return MARKETPLACE_CATEGORIES.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [q, scope]);

  const matchingGuides = useMemo(() => {
    if (scope !== "all" && scope !== "guides") return { articles: [], resources: [] };
    const articles = LATEST_ARTICLES.filter(
      (a) => !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );
    const resources = DIGITAL_PRODUCTS.filter(
      (d) => !q || d.title.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );
    return { articles, resources };
  }, [q, scope]);

  const totalResults =
    matchingTools.length +
    matchingProducts.length +
    matchingCategories.length +
    matchingGuides.articles.length +
    matchingGuides.resources.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">
              {q ? `Marketplace Search: "${query}"` : "Search Entire InfoLinky Marketplace"}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Found <strong className="text-[#101C35]">{totalResults}</strong> matching results across tools, products, categories, resources, and guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All" },
              { id: "tools", label: "Tools" },
              { id: "products", label: "Software & Products" },
              { id: "categories", label: "Categories" },
              { id: "guides", label: "Guides & Resources" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  scope === s.id ? "bg-[#101C35] text-white" : "bg-[#F5F6F8] text-slate-700"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Refine search query..."
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm"
        />
      </div>

      {matchingTools.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">Tools &amp; AI Assistants ({matchingTools.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchingTools.map((t) => (
              <AppLink
                key={t.slug}
                to={`/tools/${t.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#FF9900] transition-colors"
              >
                <span className="text-[11px] font-semibold text-[#059669]">{t.modeLabel}</span>
                <h3 className="text-base font-bold text-[#101C35] mt-1">{t.name}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{t.shortDescription}</p>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {matchingProducts.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">Software &amp; Digital Products ({matchingProducts.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {matchingCategories.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">Categories ({matchingCategories.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {matchingCategories.map((c) => (
              <AppLink
                key={c.slug}
                to={`/categories/${c.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#FF9900]"
              >
                <h3 className="text-sm font-bold text-[#101C35]">{c.name}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{c.shortDescription}</p>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {(matchingGuides.articles.length > 0 || matchingGuides.resources.length > 0) && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#101C35]">Articles &amp; Digital Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchingGuides.articles.map((a) => (
              <AppLink key={a.slug} to={a.route} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#FF9900]">
                <span className="text-[11px] font-semibold text-[#2563EB]">{a.category}</span>
                <h3 className="text-base font-bold text-[#101C35] mt-1">{a.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{a.excerpt}</p>
              </AppLink>
            ))}
            {matchingGuides.resources.map((r) => (
              <AppLink key={r.id} to="/resources" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#FF9900]">
                <span className="text-[11px] font-semibold text-[#059669]">{r.category}</span>
                <h3 className="text-base font-bold text-[#101C35] mt-1">{r.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{r.description}</p>
              </AppLink>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
