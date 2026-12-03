import React, { createContext, useContext, useEffect, useState } from "react";

export interface CartItem {
  productId: string;
  quantity: number;
  addedAt: string;
}

interface MarketplaceStoreValue {
  cart: CartItem[];
  savedProductIds: string[];
  savedToolSlugs: string[];
  storageError: string;
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleSavedProduct: (productId: string) => void;
  toggleSavedTool: (toolSlug: string) => void;
  clearWishlist: () => void;
  isProductSaved: (productId: string) => boolean;
  isToolSaved: (toolSlug: string) => boolean;
  getCartItemQty: (productId: string) => number;
  totalCartCount: number;
  totalWishlistCount: number;
}

const MarketplaceStoreContext = createContext<MarketplaceStoreValue | null>(null);

const CART_KEY = "infolinky_cart_v1";
const SAVED_PRODUCTS_KEY = "infolinky_saved_products_v1";
const SAVED_TOOLS_KEY = "infolinky_saved_tools_v1";
const MAX_ITEM_QTY = 99;

function sanitizeCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, CartItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const rec = entry as Record<string, unknown>;
    const productId = typeof rec.productId === "string" ? rec.productId.trim() : "";
    if (!productId || productId.length > 100) continue;
    const rawQty = typeof rec.quantity === "number" ? Math.floor(rec.quantity) : 1;
    if (!Number.isFinite(rawQty) || rawQty <= 0) continue;
    const addedAt =
      typeof rec.addedAt === "string" && rec.addedAt.length > 0
        ? rec.addedAt
        : new Date().toISOString();

    const prev = merged.get(productId);
    if (prev) {
      merged.set(productId, {
        productId,
        quantity: Math.min(MAX_ITEM_QTY, prev.quantity + rawQty),
        addedAt: prev.addedAt,
      });
    } else {
      merged.set(productId, {
        productId,
        quantity: Math.min(MAX_ITEM_QTY, rawQty),
        addedAt,
      });
    }
  }

  return Array.from(merged.values());
}

function sanitizeStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (trimmed && trimmed.length <= 120) {
      seen.add(trimmed);
    }
  }
  return Array.from(seen);
}

function safeReadJson<T>(key: string, sanitize: (raw: unknown) => T, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return sanitize(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

export function MarketplaceStoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    typeof window !== "undefined" ? safeReadJson(CART_KEY, sanitizeCart, []) : []
  );
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() =>
    typeof window !== "undefined" ? safeReadJson(SAVED_PRODUCTS_KEY, sanitizeStringArray, []) : []
  );
  const [savedToolSlugs, setSavedToolSlugs] = useState<string[]>(() =>
    typeof window !== "undefined" ? safeReadJson(SAVED_TOOLS_KEY, sanitizeStringArray, []) : []
  );
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      setStorageError("");
    } catch {
      setStorageError(
        "Browser storage is restricted or full. Cart changes may only remain active during this tab session."
      );
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_PRODUCTS_KEY, JSON.stringify(savedProductIds));
    } catch {
      setStorageError(
        "Browser storage is restricted or full. Wishlist changes may only remain active during this tab session."
      );
    }
  }, [savedProductIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_TOOLS_KEY, JSON.stringify(savedToolSlugs));
    } catch {
      // Handled via storageError state above
    }
  }, [savedToolSlugs]);

  // Keep cart & wishlist synchronized across multiple tabs in the same browser
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CART_KEY) {
        setCart(safeReadJson(CART_KEY, sanitizeCart, []));
      } else if (e.key === SAVED_PRODUCTS_KEY) {
        setSavedProductIds(safeReadJson(SAVED_PRODUCTS_KEY, sanitizeStringArray, []));
      } else if (e.key === SAVED_TOOLS_KEY) {
        setSavedToolSlugs(safeReadJson(SAVED_TOOLS_KEY, sanitizeStringArray, []));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addToCart = (productId: string) => {
    const cleanId = productId.trim();
    if (!cleanId) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === cleanId);
      if (existing) {
        return prev.map((i) =>
          i.productId === cleanId
            ? { ...i, quantity: Math.min(MAX_ITEM_QTY, i.quantity + 1) }
            : i
        );
      }
      return [...prev, { productId: cleanId, quantity: 1, addedAt: new Date().toISOString() }];
    });
  };

  const updateCartQty = (productId: string, qty: number) => {
    const cleanQty = Math.floor(qty);
    if (!Number.isFinite(cleanQty) || cleanQty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    const capped = Math.min(MAX_ITEM_QTY, cleanQty);
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: capped } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleSavedProduct = (productId: string) => {
    const cleanId = productId.trim();
    if (!cleanId) return;
    setSavedProductIds((prev) =>
      prev.includes(cleanId) ? prev.filter((id) => id !== cleanId) : [...prev, cleanId]
    );
  };

  const toggleSavedTool = (toolSlug: string) => {
    const cleanSlug = toolSlug.trim();
    if (!cleanSlug) return;
    setSavedToolSlugs((prev) =>
      prev.includes(cleanSlug) ? prev.filter((s) => s !== cleanSlug) : [...prev, cleanSlug]
    );
  };

  const clearWishlist = () => {
    setSavedProductIds([]);
    setSavedToolSlugs([]);
  };

  const isProductSaved = (productId: string) => savedProductIds.includes(productId);
  const isToolSaved = (toolSlug: string) => savedToolSlugs.includes(toolSlug);
  const getCartItemQty = (productId: string) =>
    cart.find((item) => item.productId === productId)?.quantity ?? 0;

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalWishlistCount = savedProductIds.length + savedToolSlugs.length;

  return (
    <MarketplaceStoreContext.Provider
      value={{
        cart,
        savedProductIds,
        savedToolSlugs,
        storageError,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleSavedProduct,
        toggleSavedTool,
        clearWishlist,
        isProductSaved,
        isToolSaved,
        getCartItemQty,
        totalCartCount,
        totalWishlistCount,
      }}
    >
      {children}
    </MarketplaceStoreContext.Provider>
  );
}

export function useMarketplaceStore(): MarketplaceStoreValue {
  const ctx = useContext(MarketplaceStoreContext);
  if (!ctx) {
    throw new Error("useMarketplaceStore must be used inside MarketplaceStoreProvider");
  }
  return ctx;
}
