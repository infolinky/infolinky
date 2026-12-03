import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "../config/siteConfig";
import { AppLink } from "../lib/router";

interface AdSlotProps {
  placement: "home" | "sidebar" | "article" | "directory";
  label?: string;
}

export function AdSlot({ placement, label }: AdSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const clientId = SITE_CONFIG.google.adsenseClientId;

  const slotMap: Record<AdSlotProps["placement"], string> = {
    home: SITE_CONFIG.google.adsenseSlots.home,
    directory: SITE_CONFIG.google.adsenseSlots.home,
    sidebar: SITE_CONFIG.google.adsenseSlots.sidebar,
    article: SITE_CONFIG.google.adsenseSlots.article,
  };

  const slotId = slotMap[placement];
  const isConfigured = Boolean(clientId && slotId && clientId.startsWith("ca-pub-"));

  useEffect(() => {
    if (!isConfigured) return;
    if (!document.querySelector('script[data-adsense-loader="true"]')) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.dataset.adsenseLoader = "true";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
      document.head.appendChild(script);
    }
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      // Ignore AdSense push timing errors when blocked by adblockers
    }
  }, [clientId, isConfigured]);

  if (isConfigured) {
    return (
      <div className="my-6 w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-2 text-center">
        <p className="text-[11px] text-slate-400 mb-1">Advertisement</p>
        <ins
          ref={insRef}
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <aside
      aria-label="Sponsorship and advertising placement"
      className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div>
        <p className="text-xs font-medium text-slate-500">
          {label || `Reserved Placement · ${placement === "sidebar" ? "300×250 Sidebar Slot" : "Responsive Banner Slot"}`}
        </p>
        <p className="text-sm text-[#101C35] mt-0.5">
          Google AdSense approval is currently pending. Direct advertising placements are available after manual review.
        </p>
      </div>
      <AppLink
        to="/advertise"
        className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold text-[#101C35] bg-white border border-slate-300 rounded-lg hover:border-[#2563EB] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
      >
        Book Placement
      </AppLink>
    </aside>
  );
}
