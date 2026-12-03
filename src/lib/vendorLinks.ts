import type { MarketplaceProduct } from "../data/marketplace";
import { sanitizeRoutePath } from "./router";

/**
 * Explicit allowlist of verified official vendor & authorized InfoLinky/partner hostnames.
 * Any external link outside this verified list or using non-HTTPS protocols is blocked safely.
 */
const VERIFIED_VENDOR_ROOT_DOMAINS = [
  "systeme.io",
  "semrush.com",
  "hostinger.com",
  "bluehost.com",
  "canva.com",
  "envato.com",
  "amazon.com",
  "cj.com",
  "impact.com",
  "shareasale.com",
  "clickbank.com",
] as const;

export type VerifiedLinkResult =
  | {
      status: "verified";
      url: string;
      hostname: string;
    }
  | {
      status: "unavailable" | "unverified";
      reason: string;
      hostname?: string;
    };

export type ProductCheckoutResolution =
  | {
      kind: "internal";
      status: "verified";
      to: string;
      label: string;
    }
  | {
      kind: "external";
      status: "verified";
      url: string;
      hostname: string;
      isAffiliate: boolean;
      label: string;
    }
  | {
      kind: "blocked";
      status: "unavailable" | "unverified";
      reason: string;
    };

function isAllowedHostname(hostname: string, pathname: string): boolean {
  const host = hostname.toLowerCase();

  // Allow InfoLinky's GitHub user website deployment under https://infolinky.github.io/
  if (host === "infolinky.github.io") {
    return pathname.startsWith("/");
  }

  return VERIFIED_VENDOR_ROOT_DOMAINS.some(
    (domain) => host === domain || host.endsWith(`.${domain}`)
  );
}

/**
 * Validates any external vendor or affiliate URL before rendering an outbound link.
 */
export function validateVerifiedExternalUrl(rawUrl?: string | null): VerifiedLinkResult {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) {
    return {
      status: "unavailable",
      reason: "Vendor checkout link is currently unavailable.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      status: "unavailable",
      reason: "Vendor checkout URL is malformed or has changed.",
    };
  }

  if (parsed.protocol !== "https:") {
    return {
      status: "unverified",
      hostname: parsed.hostname,
      reason: "Blocked non-HTTPS vendor link for security.",
    };
  }

  if (!isAllowedHostname(parsed.hostname, parsed.pathname)) {
    return {
      status: "unverified",
      hostname: parsed.hostname,
      reason: `Unverified external domain (${parsed.hostname}) was blocked. Visit InfoLinky's product page for details.`,
    };
  }

  return {
    status: "verified",
    url: parsed.toString(),
    hostname: parsed.hostname.toLowerCase(),
  };
}

/**
 * Resolves the primary checkout / access target for a marketplace product safely.
 */
export function resolveProductCheckoutAction(product: MarketplaceProduct): ProductCheckoutResolution {
  if (product.internalDownloadSlug) {
    const safeInternal = sanitizeRoutePath(product.internalDownloadSlug);
    if (safeInternal && safeInternal !== "/") {
      return {
        kind: "internal",
        status: "verified",
        to: safeInternal,
        label: "Open InfoLinky Page",
      };
    }
  }

  const check = validateVerifiedExternalUrl(product.officialUrl);
  if (check.status !== "verified") {
    return {
      kind: "blocked",
      status: check.status,
      reason: check.reason,
    };
  }

  const isAffiliate = product.productType === "Affiliate Partner";
  return {
    kind: "external",
    status: "verified",
    url: check.url,
    hostname: check.hostname,
    isAffiliate,
    label: isAffiliate ? "Official Vendor Site" : "Open Official Site",
  };
}
