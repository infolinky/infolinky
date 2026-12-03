import { useEffect } from "react";
import { SITE_CONFIG } from "../config/siteConfig";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

let analyticsInitialized = false;
let lastTrackedPath: string | null = null;

function sanitizeAnalyticsTitle(path: string, fullTitle: string): string {
  // Never forward user search queries or email/phone-like text to Google Analytics
  if (path === "/search") {
    return "Marketplace Search | InfoLinky";
  }
  return fullTitle.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted]");
}

export function initGoogleIntegrationsOnce(): void {
  if (analyticsInitialized) return;
  analyticsInitialized = true;

  // Fallback Google Search Console verification tag only if index.html does not already include one
  const gsc = SITE_CONFIG.google.searchConsoleVerification;
  if (gsc) {
    const existingMeta = document.querySelector('meta[name="google-site-verification"]');
    if (!existingMeta) {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "google-site-verification");
      meta.setAttribute("content", gsc);
      document.head.appendChild(meta);
    }
  }

  // Fallback GA4 initialization only if index.html does not already include gtag.js
  const ga4Id = SITE_CONFIG.google.ga4MeasurementId;
  if (ga4Id && /^G-[A-Z0-9]{6,20}$/i.test(ga4Id)) {
    const existingScript = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
      document.head.appendChild(script);
    }

    const w = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag !== "function") {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag(...args: unknown[]) {
        w.dataLayer.push(args);
      };
      w.gtag("js", new Date());
      w.gtag("config", ga4Id, { send_page_view: false });
    }
  }
}

export function usePageMeta({ title, description, path }: PageMetaOptions): void {
  useEffect(() => {
    initGoogleIntegrationsOnce();

    const fullTitle = title.includes("InfoLinky") ? title : `${title} | InfoLinky`;
    document.title = fullTitle;

    const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="robots"]', "name", "robots", path === "/404" ? "noindex, nofollow" : "index, follow");
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    const canonicalUrl = `${SITE_CONFIG.websiteUrl.replace(/\/$/, "")}${path === "/" ? "/" : path}`;
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (
      typeof w.gtag === "function" &&
      SITE_CONFIG.google.ga4MeasurementId &&
      path !== lastTrackedPath
    ) {
      lastTrackedPath = path;
      w.gtag("event", "page_view", {
        send_to: SITE_CONFIG.google.ga4MeasurementId,
        page_path: path,
        page_location: canonicalUrl,
        page_title: sanitizeAnalyticsTitle(path, fullTitle),
      });
    }
  }, [title, description, path]);
}
