import React, { useMemo, useState } from "react";
import {
  ShoppingCart,
  Heart,
  Trash2,
  Plus,
  Minus,
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Lock,
  Wrench,
  LayoutDashboard,
  AlertTriangle,
  HardDrive,
  Scale,
} from "lucide-react";
import { AppLink } from "../lib/router";
import { usePageMeta } from "../lib/seo";
import { useMarketplaceStore } from "../lib/marketplaceStore";
import { MARKETPLACE_PRODUCTS, MarketplaceProduct } from "../data/marketplace";
import { ALL_TOOLS, BROWSER_TOOLS } from "../data/toolsCatalog";
import { SafeImage } from "../components/SafeImage";
import { resolveProductCheckoutAction } from "../lib/vendorLinks";
import { SavedProductComparisonPanel } from "../components/SavedProductComparisonPanel";

function ProductCheckoutButton({ product }: { product: MarketplaceProduct }) {
  const action = resolveProductCheckoutAction(product);

  if (action.kind === "internal") {
    return (
      <AppLink
        to={action.to}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-bold whitespace-nowrap"
      >
        <span>{action.label}</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </AppLink>
    );
  }

  if (action.kind === "external") {
    return (
      <a
        href={action.url}
        target="_blank"
        rel={action.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
        title={`Verified official destination: ${action.hostname}`}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-xs font-bold whitespace-nowrap"
      >
        <span>{action.label}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <span
      role="status"
      title={action.reason}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold"
    >
      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Vendor Link Unavailable</span>
    </span>
  );
}

/* SHOPPING CART PAGE */
export function CartPage() {
  usePageMeta({
    title: "Marketplace Cart – InfoLinky",
    description:
      "Review your saved software items and digital products stored locally in your browser with verified official vendor checkout links.",
    path: "/cart",
  });

  const {
    cart,
    savedProductIds,
    totalCartCount,
    totalWishlistCount,
    storageError,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleSavedProduct,
    isProductSaved,
  } = useMarketplaceStore();

  const [confirmClearCart, setConfirmClearCart] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [includeWishlistInCompare, setIncludeWishlistInCompare] = useState(false);

  const { detailedItems, unavailableEntries } = useMemo(() => {
    const matched: Array<{ entry: (typeof cart)[number]; product: MarketplaceProduct }> = [];
    const missing: Array<(typeof cart)[number]> = [];

    for (const entry of cart) {
      const product = MARKETPLACE_PRODUCTS.find((p) => p.id === entry.productId);
      if (product) {
        matched.push({ entry, product });
      } else {
        missing.push(entry);
      }
    }

    return { detailedItems: matched, unavailableEntries: missing };
  }, [cart]);

  const activeCartProducts = useMemo(
    () => detailedItems.map((item) => item.product),
    [detailedItems]
  );

  const extraWishlistProducts = useMemo(
    () =>
      MARKETPLACE_PRODUCTS.filter(
        (p) =>
          savedProductIds.includes(p.id) &&
          !activeCartProducts.some((c) => c.id === p.id)
      ),
    [savedProductIds, activeCartProducts]
  );

  const comparableCartProducts = useMemo(
    () =>
      includeWishlistInCompare
        ? [...activeCartProducts, ...extraWishlistProducts]
        : activeCartProducts,
    [includeWishlistInCompare, activeCartProducts, extraWishlistProducts]
  );

  const activeCartUnits = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.entry.quantity, 0),
    [detailedItems]
  );

  const toggleCompareId = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 4) return prev;
      return [...prev, productId];
    });
  };

  const handleConfirmClearCart = () => {
    clearCart();
    setCompareIds([]);
    setConfirmClearCart(false);
  };

  const clearUnavailableCartItems = () => {
    for (const entry of unavailableEntries) {
      removeFromCart(entry.productId);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Header + Total Saved Count + Clear Cart Confirmation Trigger */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">
              Marketplace Shopping Cart
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#101C35] text-[#FF9900] text-xs font-mono font-bold">
              <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {totalCartCount} Saved {totalCartCount === 1 ? "Item" : "Items"}
              </span>
            </span>
          </div>
          <p className="text-sm text-slate-600">
            Compare saved software and digital resources in this browser, revisit product reviews, or continue via verified official vendor links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <AppLink
            to="/wishlist"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#FF9900] text-xs font-semibold text-[#101C35]"
          >
            <Heart className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
            <span>Wishlist ({totalWishlistCount})</span>
          </AppLink>

          {cart.length > 0 && !confirmClearCart && (
            <button
              type="button"
              onClick={() => setConfirmClearCart(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:text-red-600 hover:border-red-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Cart</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Accessible Confirmation Dialog for Clear Cart */}
      {confirmClearCart && (
        <div
          role="alertdialog"
          aria-labelledby="clear-cart-confirm-title"
          className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="text-xs text-red-950">
            <p id="clear-cart-confirm-title" className="font-bold">
              Clear all {totalCartCount} saved {totalCartCount === 1 ? "item" : "items"} from your browser cart?
            </p>
            <p className="mt-0.5 text-red-800">
              This removes all cart quantities saved in your local browser storage. Items in your Wishlist remain saved separately.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleConfirmClearCart}
              className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
            >
              Yes, Clear Cart
            </button>
            <button
              type="button"
              onClick={() => setConfirmClearCart(false)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#101C35] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Storage Error Fallback (if browser restricts localStorage) */}
      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900 flex items-start gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{storageError}</span>
        </div>
      )}

      {/* Unavailable / Changed Catalog Items Notice */}
      {unavailableEntries.length > 0 && (
        <div
          role="status"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">
                {unavailableEntries.length} saved cart {unavailableEntries.length === 1 ? "entry is" : "entries are"} no longer available
              </p>
              <p className="mt-0.5">
                Catalog IDs ({unavailableEntries.map((u) => u.productId).join(", ")}) may have changed or been discontinued. Remove outdated entries to keep your cart accurate.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={clearUnavailableCartItems}
            className="px-3.5 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold cursor-pointer self-start sm:self-auto shrink-0"
          >
            Remove Unavailable Items
          </button>
        </div>
      )}

      {/* Transparent Storage & Checkout Policy Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-bold">Browser-Only Cart &amp; Verified Checkout Notice</p>
          <p>
            InfoLinky saves your cart locally in your browser using <code className="font-mono">localStorage</code> and <strong>never collects payment card details or creates fake order confirmations</strong>. Clearing your browser data/site storage, browsing in Private/Incognito mode, or switching browsers/devices may remove locally saved cart items. External purchases occur strictly on verified official vendor or authorized partner HTTPS websites.
          </p>
        </div>
      </div>

      {detailedItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-4">
          <ShoppingCart className="w-10 h-10 text-slate-300 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#101C35]">Your marketplace cart is empty</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Browse our Software &amp; Digital Product Marketplace to add tools, hosting plans, or starter resource bundles for side-by-side comparison.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <AppLink
              to="/software-marketplace"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold"
            >
              <span>Explore Software Marketplace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
            {totalWishlistCount > 0 && (
              <AppLink
                to="/wishlist"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#FF9900] text-[#101C35] text-sm font-bold"
              >
                <Heart className="w-4 h-4 text-[#FF9900]" aria-hidden="true" />
                <span>View Wishlist ({totalWishlistCount})</span>
              </AppLink>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Cart Item List */}
          <div className="lg:col-span-8 space-y-4">
            {detailedItems.map(({ entry, product }) => {
              const saved = isProductSaved(product.id);
              const compared = compareIds.includes(product.id);
              const checkoutAction = resolveProductCheckoutAction(product);

              return (
                <article
                  key={product.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <AppLink
                        to={`/products/${product.slug}`}
                        className="w-24 h-20 rounded-lg overflow-hidden bg-[#F5F6F8] shrink-0 border border-slate-200"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </AppLink>
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="font-semibold text-[#059669]">{product.category}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">{product.vendor}</span>
                        </div>
                        <AppLink
                          to={`/products/${product.slug}`}
                          className="block text-base font-bold text-[#101C35] hover:text-[#2563EB]"
                        >
                          {product.name}
                        </AppLink>
                        <p className="text-xs text-slate-600">{product.pricingInfo}</p>
                        {checkoutAction.kind === "external" && (
                          <p className="inline-flex items-center gap-1 text-[11px] text-[#059669] font-medium">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              Verified checkout target: <code className="font-mono">{checkoutAction.hostname}</code>
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Compare Checkbox */}
                    {detailedItems.length > 1 && (
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C35] cursor-pointer self-start shrink-0 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 hover:border-[#FF9900]">
                        <input
                          type="checkbox"
                          checked={compared}
                          disabled={!compared && compareIds.length >= 4}
                          onChange={() => toggleCompareId(product.id)}
                          className="accent-[#101C35] cursor-pointer"
                        />
                        <span>Compare</span>
                      </label>
                    )}
                  </div>

                  {/* Responsive Action Row */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => updateCartQty(product.id, entry.quantity - 1)}
                          className="px-2.5 py-1.5 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          aria-label={`Quantity of ${product.name}`}
                          className="px-3 py-1.5 text-xs font-mono font-bold text-[#101C35] tabular-nums"
                        >
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => updateCartQty(product.id, entry.quantity + 1)}
                          className="px-2.5 py-1.5 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <AppLink
                        to={`/products/${product.slug}`}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#2563EB] text-xs font-semibold text-[#101C35]"
                      >
                        Revisit Product
                      </AppLink>

                      <button
                        type="button"
                        onClick={() => toggleSavedProduct(product.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                          saved
                            ? "border-[#FF9900] bg-[#FFF8EC] text-[#101C35]"
                            : "border-slate-200 bg-white text-slate-600 hover:border-[#FF9900]"
                        }`}
                      >
                        <Heart
                          className="w-3.5 h-3.5 text-[#FF9900]"
                          fill={saved ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                        <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 ml-auto">
                      <ProductCheckoutButton product={product} />

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-300 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Responsive Cart Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <h2 className="text-base font-bold text-[#101C35]">Saved Cart Summary</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Browser-local product shortlist &amp; vendor handoff
                </p>
              </div>

              <dl className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Total Saved Cart Items</dt>
                  <dd className="font-mono font-bold text-sm text-[#101C35]">{activeCartUnits}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Unique Products</dt>
                  <dd className="font-mono font-bold text-[#101C35]">{detailedItems.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Wishlist Items Saved</dt>
                  <dd className="font-mono font-bold text-[#101C35]">{totalWishlistCount}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-600">Checkout Handling</dt>
                  <dd className="font-semibold text-[#059669]">Official Vendor HTTPS</dd>
                </div>
              </dl>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5 text-[11px] text-slate-600 space-y-1.5">
                <p className="font-bold text-[#101C35] flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Local Browser Persistence</span>
                </p>
                <p>
                  Items remain saved in this browser across reloads. Clearing browser cache/site data or switching browsers/devices may remove saved items.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <AppLink
                  to="/software-marketplace"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-bold"
                >
                  <span>Browse More Software</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/comparisons"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#FF9900] text-[#101C35] text-xs font-semibold"
                >
                  <Scale className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
                  <span>Editorial Comparison Tables</span>
                </AppLink>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Side-by-Side Comparison of Cart Items */}
      {comparableCartProducts.length > 0 && (
        <div className="space-y-3">
          {extraWishlistProducts.length > 0 && (
            <div className="flex items-center justify-between flex-wrap gap-2 px-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#101C35] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeWishlistInCompare}
                  onChange={(e) => setIncludeWishlistInCompare(e.target.checked)}
                  className="accent-[#101C35] cursor-pointer"
                />
                <span>
                  Include {extraWishlistProducts.length} additional saved Wishlist{" "}
                  {extraWishlistProducts.length === 1 ? "product" : "products"} in comparison
                </span>
              </label>
            </div>
          )}
          <SavedProductComparisonPanel
            title="Compare Saved Cart Products"
            availableProducts={comparableCartProducts}
            selectedIds={compareIds}
            onToggleCompareId={toggleCompareId}
            onSelectAllUpToFour={() =>
              setCompareIds(comparableCartProducts.slice(0, 4).map((p) => p.id))
            }
            onClearSelection={() => setCompareIds([])}
          />
        </div>
      )}
    </div>
  );
}

/* WISHLIST PAGE */
export function WishlistPage() {
  usePageMeta({
    title: "Saved Wishlist – InfoLinky Marketplace",
    description:
      "Revisit, compare, and move saved InfoLinky utilities and marketplace products stored locally in your browser.",
    path: "/wishlist",
  });

  const {
    savedProductIds,
    savedToolSlugs,
    totalWishlistCount,
    totalCartCount,
    storageError,
    toggleSavedProduct,
    toggleSavedTool,
    clearWishlist,
    addToCart,
    getCartItemQty,
  } = useMarketplaceStore();

  const [confirmClearWishlist, setConfirmClearWishlist] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [justAddedProductId, setJustAddedProductId] = useState<string | null>(null);

  const handleAddFromWishlist = (productId: string) => {
    addToCart(productId);
    setJustAddedProductId(productId);
    window.setTimeout(() => {
      setJustAddedProductId((curr) => (curr === productId ? null : curr));
    }, 1500);
  };

  const { savedProducts, missingProductIds } = useMemo(() => {
    const matched: MarketplaceProduct[] = [];
    const missing: string[] = [];
    for (const id of savedProductIds) {
      const found = MARKETPLACE_PRODUCTS.find((p) => p.id === id);
      if (found) matched.push(found);
      else missing.push(id);
    }
    return { savedProducts: matched, missingProductIds: missing };
  }, [savedProductIds]);

  const { savedTools, missingToolSlugs } = useMemo(() => {
    const matched: Array<(typeof ALL_TOOLS)[number]> = [];
    const missing: string[] = [];
    for (const slug of savedToolSlugs) {
      const found = ALL_TOOLS.find((t) => t.slug === slug);
      if (found) matched.push(found);
      else missing.push(slug);
    }
    return { savedTools: matched, missingToolSlugs: missing };
  }, [savedToolSlugs]);

  const toggleCompareId = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 4) return prev;
      return [...prev, productId];
    });
  };

  const handleConfirmRemoveAll = () => {
    clearWishlist();
    setCompareIds([]);
    setConfirmClearWishlist(false);
  };

  const cleanUnavailableWishlist = () => {
    for (const id of missingProductIds) toggleSavedProduct(id);
    for (const slug of missingToolSlugs) toggleSavedTool(slug);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Header + Remove All Wishlist Confirmation Trigger */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">Your Saved Wishlist</h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#101C35] text-[#FF9900] text-xs font-mono font-bold">
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {totalWishlistCount} Saved {totalWishlistCount === 1 ? "Item" : "Items"}
              </span>
            </span>
          </div>
          <p className="text-sm text-slate-600">
            Revisit saved utilities and marketplace software, compare options side-by-side, or add products directly to your cart.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <AppLink
            to="/cart"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#FF9900] text-xs font-semibold text-[#101C35]"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-[#FF9900]" aria-hidden="true" />
            <span>Cart ({totalCartCount})</span>
          </AppLink>

          {totalWishlistCount > 0 && !confirmClearWishlist && (
            <button
              type="button"
              onClick={() => setConfirmClearWishlist(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:text-red-600 hover:border-red-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Remove All Wishlist</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Accessible Confirmation Dialog for Remove All Wishlist */}
      {confirmClearWishlist && (
        <div
          role="alertdialog"
          aria-labelledby="clear-wishlist-confirm-title"
          className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="text-xs text-red-950">
            <p id="clear-wishlist-confirm-title" className="font-bold">
              Remove all {totalWishlistCount} saved tools and products from your wishlist?
            </p>
            <p className="mt-0.5 text-red-800">
              This clears all saved wishlist bookmarks stored in this browser. Items currently in your shopping cart will not be removed.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleConfirmRemoveAll}
              className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
            >
              Yes, Remove All
            </button>
            <button
              type="button"
              onClick={() => setConfirmClearWishlist(false)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#101C35] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {storageError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900 flex items-start gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{storageError}</span>
        </div>
      )}

      {(missingProductIds.length > 0 || missingToolSlugs.length > 0) && (
        <div
          role="status"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Some saved items are no longer listed in the catalog</p>
              <p className="mt-0.5">
                Unavailable identifiers ({[...missingProductIds, ...missingToolSlugs].join(", ")}) were safely skipped.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={cleanUnavailableWishlist}
            className="px-3.5 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold cursor-pointer shrink-0 self-start sm:self-auto"
          >
            Clean Up Unavailable
          </button>
        </div>
      )}

      {/* Browser-Local Persistence Explanation */}
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
        <HardDrive className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-[#101C35]">Local Browser Storage Notice:</strong> Wishlist items are saved locally in this browser via <code className="font-mono">localStorage</code>. Clearing browser data/site cache, using Incognito/Private windows, or changing browsers/devices may remove locally saved wishlist and cart items. InfoLinky never collects payment cards or creates fake orders.
        </p>
      </div>

      {savedProducts.length === 0 && savedTools.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-4">
          <Heart className="w-10 h-10 text-slate-300 mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#101C35]">No saved items yet</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Click the heart icon on any InfoLinky tool or marketplace product to bookmark, compare, and revisit it later.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <AppLink
              to="/free-tools"
              className="px-5 py-2.5 rounded-lg bg-[#101C35] text-white text-sm font-bold"
            >
              Browse {BROWSER_TOOLS.length} Free Tools
            </AppLink>
            <AppLink
              to="/software-marketplace"
              className="px-5 py-2.5 rounded-lg bg-[#FF9900] text-[#101C35] text-sm font-bold"
            >
              Browse Software Marketplace
            </AppLink>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {savedTools.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-[#101C35]">
                Saved Utilities &amp; AI Tools ({savedTools.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedTools.map((tool) => (
                  <div
                    key={tool.slug}
                    className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-[#059669]">
                        {tool.category} · {tool.modeLabel}
                      </span>
                      <h3 className="text-base font-bold text-[#101C35] mt-1">{tool.name}</h3>
                      <p className="text-xs text-slate-600 mt-1">{tool.shortDescription}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <AppLink
                        to={`/tools/${tool.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                      >
                        <span>Revisit Tool</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </AppLink>
                      <button
                        type="button"
                        onClick={() => toggleSavedTool(tool.slug)}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedProducts.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-[#101C35]">
                  Saved Software &amp; Products ({savedProducts.length})
                </h2>
                <span className="text-xs text-slate-500">
                  Check items to compare side-by-side below
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedProducts.map((p) => {
                  const inCartQty = getCartItemQty(p.id);
                  const compared = compareIds.includes(p.id);

                  return (
                    <article
                      key={p.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <AppLink
                          to={`/products/${p.slug}`}
                          className="block relative aspect-[16/10] bg-[#F5F6F8]"
                        >
                          <SafeImage
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                          {inCartQty > 0 && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#059669] text-white text-[10px] font-bold">
                              In Cart ({inCartQty})
                            </span>
                          )}
                        </AppLink>
                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-[#2563EB]">
                              {p.category}
                            </span>
                            {savedProducts.length > 1 && (
                              <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#101C35] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={compared}
                                  disabled={!compared && compareIds.length >= 4}
                                  onChange={() => toggleCompareId(p.id)}
                                  className="accent-[#101C35] cursor-pointer"
                                />
                                <span>Compare</span>
                              </label>
                            )}
                          </div>
                          <AppLink
                            to={`/products/${p.slug}`}
                            className="block text-base font-bold text-[#101C35] hover:text-[#2563EB] hover:underline"
                          >
                            {p.name}
                          </AppLink>
                          <p className="text-xs text-slate-600 line-clamp-2">{p.shortDescription}</p>
                          <p className="text-[11px] font-medium text-slate-500 pt-0.5">
                            {p.pricingInfo}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-3 border-t border-slate-100 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAddFromWishlist(p.id)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                              justAddedProductId === p.id
                                ? "bg-[#059669] text-white"
                                : "bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35]"
                            }`}
                          >
                            <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {justAddedProductId === p.id
                                ? "Added to Cart"
                                : inCartQty > 0
                                ? "Add Another to Cart"
                                : "Add to Cart"}
                            </span>
                          </button>

                          <AppLink
                            to={`/products/${p.slug}`}
                            className="px-3 py-2 rounded-lg border border-slate-300 hover:border-[#2563EB] text-xs font-semibold text-[#101C35] whitespace-nowrap"
                          >
                            Revisit
                          </AppLink>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <ProductCheckoutButton product={p} />
                          <button
                            type="button"
                            onClick={() => toggleSavedProduct(p.id)}
                            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Side-by-Side Comparison of Saved Wishlist Products */}
          {savedProducts.length > 0 && (
            <SavedProductComparisonPanel
              title="Compare Saved Wishlist Products"
              availableProducts={savedProducts}
              selectedIds={compareIds}
              onToggleCompareId={toggleCompareId}
              onSelectAllUpToFour={() =>
                setCompareIds(savedProducts.slice(0, 4).map((p) => p.id))
              }
              onClearSelection={() => setCompareIds([])}
            />
          )}
        </div>
      )}
    </div>
  );
}

/* LOGIN, REGISTER & LOCAL WORKSPACE PAGES (ACCOUNTS TEMPORARILY DISABLED) */
export function LoginPage() {
  usePageMeta({
    title: "Login Coming Soon – InfoLinky",
    description:
      "Account registration and login are coming soon. You can use all free InfoLinky tools without creating an account.",
    path: "/login",
  });

  return (
    <div className="max-w-lg mx-auto px-4 py-12 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#FF9900]">Account Portal</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">Login Coming Soon</h1>
        </div>

        <div
          role="status"
          className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-5 flex items-start gap-3 text-sm text-[#101C35] leading-relaxed"
        >
          <Lock className="w-5 h-5 shrink-0 mt-0.5 text-[#2563EB]" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold">
              Account registration and login are coming soon. You can use all free InfoLinky tools without creating an account.
            </p>
            <p className="text-xs text-slate-600">
              Sign-in is temporarily disabled because no external authentication service or hosted user database is connected. No passwords or login credentials are requested, collected, or stored.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-[#101C35]">What works right now with zero login:</p>
          <p>
            All {BROWSER_TOOLS.length} free browser utilities, Currency Converter, Software Marketplace, Wishlist, and Cart saved locally in your browser.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <AppLink
            to="/free-tools"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold transition-colors"
          >
            <Wrench className="w-4 h-4" aria-hidden="true" />
            <span>Back to Free Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
          <AppLink
            to="/software-marketplace"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 hover:border-[#2563EB] text-[#101C35] text-sm font-semibold transition-colors"
          >
            <span>Marketplace</span>
          </AppLink>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <AppLink to="/register" className="font-semibold text-[#2563EB] hover:underline">
            Registration Status
          </AppLink>
          <AppLink to="/" className="font-semibold text-slate-600 hover:text-[#101C35]">
            Return to Homepage →
          </AppLink>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  usePageMeta({
    title: "Registration & Login Coming Soon – InfoLinky",
    description:
      "Account registration and login are coming soon. You can use all free InfoLinky tools without creating an account.",
    path: "/register",
  });

  return (
    <div className="max-w-lg mx-auto px-4 py-12 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#FF9900]">Account Portal</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#101C35]">Registration &amp; Login Coming Soon</h1>
        </div>

        <div
          role="status"
          className="rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-5 flex items-start gap-3 text-sm text-[#101C35] leading-relaxed"
        >
          <Lock className="w-5 h-5 shrink-0 mt-0.5 text-[#2563EB]" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold">
              Account registration and login are coming soon. You can use all free InfoLinky tools without creating an account.
            </p>
            <p className="text-xs text-slate-600">
              Account sign-up is temporarily disabled while no authentication service or hosted database is connected. InfoLinky does not request, store, or transmit passwords or account credentials.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-[#101C35]">Immediate Open Access:</p>
          <p>
            Run all {BROWSER_TOOLS.length} browser utilities locally with zero signup, and save products or tools anytime in your browser Wishlist and Cart.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <AppLink
            to="/free-tools"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-sm font-bold transition-colors"
          >
            <Wrench className="w-4 h-4" aria-hidden="true" />
            <span>Back to Free Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
          <AppLink
            to="/wishlist"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 hover:border-[#2563EB] text-[#101C35] text-sm font-semibold transition-colors"
          >
            <span>Open Wishlist</span>
          </AppLink>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <AppLink to="/login" className="font-semibold text-[#2563EB] hover:underline">
            Login Status
          </AppLink>
          <AppLink to="/" className="font-semibold text-slate-600 hover:text-[#101C35]">
            Return to Homepage →
          </AppLink>
        </div>
      </div>
    </div>
  );
}

export function UserDashboardPage() {
  usePageMeta({
    title: "Local Saved Workspace – InfoLinky",
    description:
      "Account registration and login are coming soon. Inspect locally saved wishlist tools and cart items stored in your browser.",
    path: "/dashboard",
  });

  const { totalCartCount, totalWishlistCount } = useMarketplaceStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900]">
            <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
            <span>Browser-Local Saved Workspace</span>
          </div>
          <h1 className="text-3xl font-bold mt-1">Saved Tools &amp; Cart Overview</h1>
        </div>
        <AppLink
          to="/free-tools"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-xs font-bold self-start"
        >
          <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Free Tools</span>
        </AppLink>
      </div>

      <div
        role="status"
        className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-[#101C35] leading-relaxed"
      >
        <strong>Account Status:</strong> Account registration and login are coming soon. You can use all free InfoLinky tools without creating an account. Authenticated member dashboards are temporarily disabled because no authentication service or hosted database is connected; your Wishlist and Cart totals below reflect local browser storage (<code className="font-mono">localStorage</code>).
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <AppLink
          to="/free-tools"
          className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#FF9900]"
        >
          <p className="text-xs text-slate-500">Free Browser Utilities</p>
          <p className="text-3xl font-bold font-mono text-[#101C35] mt-1">{BROWSER_TOOLS.length}</p>
          <span className="text-xs font-semibold text-[#2563EB] mt-2 inline-block">
            Open Free Tools →
          </span>
        </AppLink>
        <AppLink
          to="/wishlist"
          className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#FF9900]"
        >
          <p className="text-xs text-slate-500">Saved Wishlist Items (Local)</p>
          <p className="text-3xl font-bold font-mono text-[#101C35] mt-1">{totalWishlistCount}</p>
          <span className="text-xs font-semibold text-[#2563EB] mt-2 inline-block">
            View Wishlist →
          </span>
        </AppLink>
        <AppLink
          to="/cart"
          className="rounded-xl border border-slate-200 bg-white p-6 hover:border-[#FF9900]"
        >
          <p className="text-xs text-slate-500">Cart Items (Local)</p>
          <p className="text-3xl font-bold font-mono text-[#101C35] mt-1">{totalCartCount}</p>
          <span className="text-xs font-semibold text-[#2563EB] mt-2 inline-block">
            Open Cart →
          </span>
        </AppLink>
      </div>
    </div>
  );
}
