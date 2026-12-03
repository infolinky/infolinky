import { Scale, ExternalLink, ArrowRight, ShieldCheck, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { MarketplaceProduct } from "../data/marketplace";
import { AppLink } from "../lib/router";
import { resolveProductCheckoutAction } from "../lib/vendorLinks";

interface SavedProductComparisonPanelProps {
  title?: string;
  availableProducts: MarketplaceProduct[];
  selectedIds: string[];
  onToggleCompareId: (productId: string) => void;
  onSelectAllUpToFour: () => void;
  onClearSelection: () => void;
}

function VerifiedVendorAction({ product }: { product: MarketplaceProduct }) {
  const action = resolveProductCheckoutAction(product);

  if (action.kind === "internal") {
    return (
      <AppLink
        to={action.to}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101C35] hover:bg-[#192A4D] text-white text-xs font-bold whitespace-nowrap"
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
        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] text-xs font-bold whitespace-nowrap"
      >
        <span>{action.label}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <span
      title={action.reason}
      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-[11px] font-semibold"
    >
      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Link Unavailable</span>
    </span>
  );
}

export function SavedProductComparisonPanel({
  title = "Compare & Revisit Saved Products",
  availableProducts,
  selectedIds,
  onToggleCompareId,
  onSelectAllUpToFour,
  onClearSelection,
}: SavedProductComparisonPanelProps) {
  if (availableProducts.length === 0) return null;

  const comparedProducts =
    selectedIds.length > 0
      ? availableProducts.filter((p) => selectedIds.includes(p.id)).slice(0, 4)
      : availableProducts.slice(0, 4);

  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900]">
            <Scale className="w-4 h-4" aria-hidden="true" />
            <span>Side-by-Side Comparison</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#101C35] mt-0.5">{title}</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Compare pricing models, features, limitations, and verified official vendor destinations before deciding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {availableProducts.length >= 2 && (
            <button
              type="button"
              onClick={onSelectAllUpToFour}
              className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-[#FF9900] text-xs font-semibold text-[#101C35] cursor-pointer"
            >
              Compare Top {Math.min(4, availableProducts.length)}
            </button>
          )}
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearSelection}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
            >
              Reset Selection
            </button>
          )}
        </div>
      </div>

      {/* Product Selector Chips */}
      {availableProducts.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-500">Pick up to 4 to compare:</span>
          {availableProducts.map((p) => {
            const active = comparedProducts.some((c) => c.id === p.id);
            const disabled = !active && selectedIds.length >= 4;
            return (
              <button
                key={p.id}
                type="button"
                disabled={disabled}
                onClick={() => onToggleCompareId(p.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  active
                    ? "bg-[#101C35] border-[#101C35] text-white"
                    : "bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#FF9900]"
                }`}
              >
                {p.vendor}: {p.category}
              </button>
            );
          })}
        </div>
      )}

      {comparedProducts.length < 2 ? (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <p>
            Save or add at least <strong>2 products</strong> to compare them side-by-side. You can still revisit{" "}
            <strong className="text-[#101C35]">{comparedProducts[0]?.name}</strong> anytime.
          </p>
          <div className="flex flex-wrap gap-2 shrink-0">
            {comparedProducts[0] && (
              <AppLink
                to={`/products/${comparedProducts[0].slug}`}
                className="px-3.5 py-2 rounded-lg bg-[#101C35] text-white font-bold"
              >
                Revisit Product Page
              </AppLink>
            )}
            <AppLink
              to="/software-marketplace"
              className="px-3.5 py-2 rounded-lg bg-[#FF9900] text-[#101C35] font-bold"
            >
              Add Another to Compare
            </AppLink>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Side-by-Side Comparison Matrix */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-[#F8FAFC] border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-bold text-slate-500 w-36 align-top">Attribute</th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="py-3 px-4 font-bold text-[#101C35] min-w-[200px] align-top">
                      <AppLink to={`/products/${p.slug}`} className="hover:text-[#2563EB] hover:underline block">
                        {p.name}
                      </AppLink>
                      <span className="text-[11px] font-medium text-slate-500">{p.vendor}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-600 align-top">Category &amp; Type</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 align-top">
                      <span className="font-semibold text-[#101C35] block">{p.category}</span>
                      <span className="text-[11px] text-[#059669]">{p.productType}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-600 align-top">Pricing &amp; Plan</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-slate-700 align-top">
                      {p.pricingInfo}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-600 align-top">Key Highlights</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-slate-700 align-top">
                      <ul className="space-y-1">
                        {p.features.slice(0, 2).map((f, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-600 align-top">Main Limitation</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-slate-600 align-top">
                      {p.limitations[0] || "Verify terms on vendor site."}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-600 align-top">Link Verification</td>
                  {comparedProducts.map((p) => {
                    const action = resolveProductCheckoutAction(p);
                    return (
                      <td key={p.id} className="py-3 px-4 align-top">
                        {action.kind === "internal" ? (
                          <span className="inline-flex items-center gap-1 text-[#059669] font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>InfoLinky Page</span>
                          </span>
                        ) : action.kind === "external" ? (
                          <span className="inline-flex items-center gap-1 text-[#059669] font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{action.hostname}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-800 font-semibold">
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Unavailable</span>
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
                <tr className="bg-[#F8FAFC]">
                  <td className="py-3 px-4 font-semibold text-slate-600 align-middle">Actions</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="py-3 px-4 align-middle">
                      <div className="flex flex-wrap gap-2">
                        <AppLink
                          to={`/products/${p.slug}`}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-[#101C35] text-xs font-semibold whitespace-nowrap"
                        >
                          Revisit Details
                        </AppLink>
                        <VerifiedVendorAction product={p} />
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Stacked Comparison Cards */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {comparedProducts.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3 text-xs">
                <div>
                  <span className="text-[11px] font-semibold text-[#059669]">
                    {p.category} · {p.productType}
                  </span>
                  <AppLink to={`/products/${p.slug}`} className="block text-sm font-bold text-[#101C35] mt-0.5">
                    {p.name}
                  </AppLink>
                </div>
                <div className="space-y-1.5 text-slate-700">
                  <p>
                    <strong className="text-[#101C35]">Pricing:</strong> {p.pricingInfo}
                  </p>
                  <p>
                    <strong className="text-[#101C35]">Top Feature:</strong> {p.features[0]}
                  </p>
                  <p>
                    <strong className="text-[#101C35]">Limitation:</strong>{" "}
                    {p.limitations[0] || "Verify details on official site."}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                  <AppLink
                    to={`/products/${p.slug}`}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-[#101C35] font-semibold"
                  >
                    Revisit Product
                  </AppLink>
                  <VerifiedVendorAction product={p} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
