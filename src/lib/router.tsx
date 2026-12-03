import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

interface RouterContextValue {
  path: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: "/",
  search: "",
  navigate: () => {},
});

export function sanitizeRoutePath(raw: string): string {
  const trimmed = raw.trim().replace(/\\/g, "/");
  // Block external protocols or protocol-relative redirects (e.g. //evil.com, javascript:, http:)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) || trimmed.startsWith("//")) {
    return "/";
  }
  const clean = ("/" + trimmed.replace(/^\/+/, "")).replace(/\/{2,}/g, "/");
  if (!/^\/[a-zA-Z0-9\-_\/.%]*$/.test(clean)) {
    return "/";
  }
  return clean === "/" ? "/" : clean.replace(/\/+$/, "");
}

function normalizeLocation(): { path: string; search: string } {
  const params = new URLSearchParams(window.location.search);
  const redirectedPath = params.get("p");
  if (redirectedPath !== null) {
    const clean = sanitizeRoutePath(redirectedPath);
    const rawQ = params.get("q");
    const safeQ = rawQ && rawQ.length <= 512 && !/^[a-zA-Z]+:/.test(rawQ) ? "?" + rawQ : "";
    window.history.replaceState(null, "", clean + safeQ);
    return {
      path: clean,
      search: safeQ,
    };
  }

  return {
    path: sanitizeRoutePath(window.location.pathname),
    search: window.location.search || "",
  };
}

function buildFullHref(to: string): string {
  const [rawPath, rawQuery] = to.split("?");
  const cleanTo = sanitizeRoutePath(rawPath);
  const suffix = rawQuery ? `?${rawQuery}` : "";
  return `${cleanTo}${suffix}`;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState<{ path: string; search: string }>(() => normalizeLocation());

  useEffect(() => {
    const onPopState = () => {
      setLoc(normalizeLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, rawQuery] = to.split("?");
    const cleanTo = sanitizeRoutePath(rawPath);
    const searchStr = rawQuery ? `?${rawQuery}` : "";
    const fullHref = buildFullHref(`${cleanTo}${searchStr}`);
    window.history.pushState(null, "", fullHref);
    setLoc({ path: cleanTo, search: searchStr });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <RouterContext.Provider value={{ path: loc.path, search: loc.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const href = buildFullHref(to);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
