// Free, keyless Exchange Rate client for InfoLinky
// Uses Frankfurter API (ECB 30 currencies + native range history) and
// ExchangeRate-API Open Access (166+ ISO currencies including PKR, AED, SAR)
// plus jsDelivr Currency-API daily snapshots for non-ECB historical charts.
// Zero API keys, zero paid tiers, 100% browser & GitHub Pages compatible.

export interface CurrencyMeta {
  code: string;
  name: string;
  symbol: string;
  countryHint: string;
  isPopular?: boolean;
}

export interface ExchangeRatesSnapshot {
  providerName: string;
  providerUrl: string;
  isEcbPairSupported: boolean;
  rateDate: string; // e.g. "2026-11-25"
  publishedUtc: string; // exact timestamp string from API
  fetchedAtIso: string; // local fetch timestamp
  fromCache: boolean;
  ratesFromUsd: Record<string, number>;
  ecbBaseDate?: string;
  ecbRatesFromEur?: Record<string, number>;
}

export interface HistoricalPoint {
  date: string;
  rate: number;
}

export interface HistoricalSeriesResult {
  points: HistoricalPoint[];
  sourceLabel: string;
  note: string;
  supported: boolean;
}

export const POPULAR_CURRENCY_CODES = [
  "USD",
  "PKR",
  "EUR",
  "GBP",
  "AED",
  "SAR",
  "INR",
  "CAD",
  "AUD",
  "JPY",
  "CNY",
] as const;

const COUNTRY_AND_SYMBOL_OVERRIDES: Record<string, { country: string; symbol?: string; name?: string }> = {
  USD: { country: "United States", symbol: "$", name: "US Dollar" },
  PKR: { country: "Pakistan", symbol: "₨", name: "Pakistani Rupee" },
  EUR: { country: "Eurozone (European Union)", symbol: "€", name: "Euro" },
  GBP: { country: "United Kingdom", symbol: "£", name: "British Pound Sterling" },
  AED: { country: "United Arab Emirates", symbol: "د.إ", name: "UAE Dirham" },
  SAR: { country: "Saudi Arabia", symbol: "﷼", name: "Saudi Riyal" },
  INR: { country: "India", symbol: "₹", name: "Indian Rupee" },
  CAD: { country: "Canada", symbol: "CA$", name: "Canadian Dollar" },
  AUD: { country: "Australia", symbol: "A$", name: "Australian Dollar" },
  JPY: { country: "Japan", symbol: "¥", name: "Japanese Yen" },
  CNY: { country: "China", symbol: "CN¥", name: "Chinese Yuan Renminbi" },
  CHF: { country: "Switzerland", symbol: "CHF", name: "Swiss Franc" },
  SGD: { country: "Singapore", symbol: "S$", name: "Singapore Dollar" },
  NZD: { country: "New Zealand", symbol: "NZ$", name: "New Zealand Dollar" },
  TRY: { country: "Turkey", symbol: "₺", name: "Turkish Lira" },
  MYR: { country: "Malaysia", symbol: "RM", name: "Malaysian Ringgit" },
  IDR: { country: "Indonesia", symbol: "Rp", name: "Indonesian Rupiah" },
  BDT: { country: "Bangladesh", symbol: "৳", name: "Bangladeshi Taka" },
  EGP: { country: "Egypt", symbol: "E£", name: "Egyptian Pound" },
  QAR: { country: "Qatar", symbol: "ر.ق", name: "Qatari Riyal" },
  KWD: { country: "Kuwait", symbol: "د.ك", name: "Kuwaiti Dinar" },
  OMR: { country: "Oman", symbol: "ر.ع.", name: "Omani Rial" },
  BHD: { country: "Bahrain", symbol: ".د.ب", name: "Bahraini Dinar" },
  ZAR: { country: "South Africa", symbol: "R", name: "South African Rand" },
  BRL: { country: "Brazil", symbol: "R$", name: "Brazilian Real" },
  MXN: { country: "Mexico", symbol: "MX$", name: "Mexican Peso" },
  KRW: { country: "South Korea", symbol: "₩", name: "South Korean Won" },
  HKD: { country: "Hong Kong", symbol: "HK$", name: "Hong Kong Dollar" },
  SEK: { country: "Sweden", symbol: "kr", name: "Swedish Krona" },
  NOK: { country: "Norway", symbol: "kr", name: "Norwegian Krone" },
  DKK: { country: "Denmark", symbol: "kr", name: "Danish Krone" },
  PLN: { country: "Poland", symbol: "zł", name: "Polish Złoty" },
  THB: { country: "Thailand", symbol: "฿", name: "Thai Baht" },
  PHP: { country: "Philippines", symbol: "₱", name: "Philippine Peso" },
  VND: { country: "Vietnam", symbol: "₫", name: "Vietnamese Đồng" },
  NGN: { country: "Nigeria", symbol: "₦", name: "Nigerian Naira" },
  KES: { country: "Kenya", symbol: "KSh", name: "Kenyan Shilling" },
  AFN: { country: "Afghanistan", symbol: "؋", name: "Afghan Afghani" },
  LKR: { country: "Sri Lanka", symbol: "Rs", name: "Sri Lankan Rupee" },
  NPR: { country: "Nepal", symbol: "₨", name: "Nepalese Rupee" },
  ILS: { country: "Israel", symbol: "₪", name: "Israeli New Shekel" },
  RUB: { country: "Russia", symbol: "₽", name: "Russian Ruble" },
};

const CACHE_KEY = "infolinky_fx_rates_cache_v1";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes responsible caching
const HISTORY_CACHE_KEY = "infolinky_fx_history_cache_v1";

const popularSet = new Set<string>(POPULAR_CURRENCY_CODES);

let currencyDisplayNames: Intl.DisplayNames | null = null;
try {
  currencyDisplayNames = new Intl.DisplayNames(["en"], { type: "currency" });
} catch {
  currencyDisplayNames = null;
}

export function resolveCurrencyMeta(code: string): CurrencyMeta {
  const upper = code.toUpperCase();
  const override = COUNTRY_AND_SYMBOL_OVERRIDES[upper];

  let intlName = "";
  try {
    intlName = currencyDisplayNames?.of(upper) || "";
  } catch {
    intlName = "";
  }

  let symbol = override?.symbol || upper;
  if (!override?.symbol) {
    try {
      const parts = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: upper,
        currencyDisplay: "narrowSymbol",
      }).formatToParts(1);
      const symPart = parts.find((p) => p.type === "currency")?.value;
      if (symPart) symbol = symPart;
    } catch {
      symbol = upper;
    }
  }

  const name = override?.name || (intlName && intlName !== upper ? intlName : `${upper} Currency`);
  // Derive searchable country/region hint from name if not overridden
  const derivedCountry =
    override?.country ||
    (name.includes(" ") ? name.split(" ").slice(0, -1).join(" ") : upper);

  return {
    code: upper,
    name,
    symbol,
    countryHint: derivedCountry,
    isPopular: popularSet.has(upper),
  };
}

export function buildCurrencyList(codes: string[]): CurrencyMeta[] {
  const popularIndex = new Map<string, number>(
    POPULAR_CURRENCY_CODES.map((c, idx) => [c, idx])
  );

  return codes
    .map((c) => resolveCurrencyMeta(c))
    .sort((a, b) => {
      const pa = popularIndex.get(a.code);
      const pb = popularIndex.get(b.code);
      if (pa !== undefined && pb !== undefined) return pa - pb;
      if (pa !== undefined) return -1;
      if (pb !== undefined) return 1;
      return a.code.localeCompare(b.code);
    });
}

function readCachedSnapshot(): ExchangeRatesSnapshot | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: ExchangeRatesSnapshot };
    if (!parsed?.savedAt || !parsed?.data?.ratesFromUsd) return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return { ...parsed.data, fromCache: true };
  } catch {
    return null;
  }
}

function writeCachedSnapshot(snapshot: ExchangeRatesSnapshot): void {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), data: snapshot })
    );
  } catch {
    // Ignore storage quota restrictions
  }
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchExchangeRates(options?: {
  forceRefresh?: boolean;
}): Promise<ExchangeRatesSnapshot> {
  if (!options?.forceRefresh) {
    const cached = readCachedSnapshot();
    if (cached) return cached;
  }

  // Query both Frankfurter (ECB 30-currency daily reference) and ExchangeRate-API Open Access (166 currencies)
  const [frankfurterRes, erApiRes] = await Promise.allSettled([
    fetchJsonWithTimeout<{
      amount: number;
      base: string;
      date: string;
      rates: Record<string, number>;
    }>("https://api.frankfurter.dev/v1/latest?base=EUR"),
    fetchJsonWithTimeout<{
      result: string;
      time_last_update_utc: string;
      base_code: string;
      rates: Record<string, number>;
    }>("https://open.er-api.com/v6/latest/USD"),
  ]);

  const ecbData = frankfurterRes.status === "fulfilled" ? frankfurterRes.value : null;
  const erData =
    erApiRes.status === "fulfilled" && erApiRes.value?.result === "success"
      ? erApiRes.value
      : null;

  if (!erData && !ecbData) {
    throw new Error(
      "Could not reach free exchange-rate providers (Frankfurter / ExchangeRate-API). Please check your connection and retry."
    );
  }

  // Build USD-normalized rate table prioritizing 166+ coverage while keeping ECB table intact
  let ratesFromUsd: Record<string, number> = {};
  let rateDate = new Date().toISOString().slice(0, 10);
  let publishedUtc = "";
  let providerName = "Frankfurter API (ECB Reference)";
  let providerUrl = "https://api.frankfurter.dev/";

  if (erData) {
    ratesFromUsd = { ...erData.rates, USD: 1 };
    publishedUtc = erData.time_last_update_utc;
    const parsed = new Date(erData.time_last_update_utc);
    if (!Number.isNaN(parsed.getTime())) {
      rateDate = parsed.toISOString().slice(0, 10);
    }
    providerName = ecbData
      ? "Frankfurter (ECB) + ExchangeRate-API Open (166 Currencies)"
      : "ExchangeRate-API Open Access";
    providerUrl = ecbData ? "https://api.frankfurter.dev/" : "https://open.er-api.com/";
  } else if (ecbData) {
    const eurToUsd = ecbData.rates.USD || 1;
    ratesFromUsd = { USD: 1, EUR: 1 / eurToUsd };
    for (const [code, perEur] of Object.entries(ecbData.rates)) {
      ratesFromUsd[code] = perEur / eurToUsd;
    }
    rateDate = ecbData.date;
    publishedUtc = `${ecbData.date} (ECB Daily Reference ~16:00 CET)`;
  }

  const ecbRatesFromEur = ecbData
    ? { EUR: 1, ...ecbData.rates }
    : undefined;

  const snapshot: ExchangeRatesSnapshot = {
    providerName,
    providerUrl,
    isEcbPairSupported: Boolean(ecbData),
    rateDate,
    publishedUtc: publishedUtc || rateDate,
    fetchedAtIso: new Date().toISOString(),
    fromCache: false,
    ratesFromUsd,
    ecbBaseDate: ecbData?.date,
    ecbRatesFromEur,
  };

  writeCachedSnapshot(snapshot);
  return snapshot;
}

export function computePairRate(
  snapshot: ExchangeRatesSnapshot,
  fromCode: string,
  toCode: string
): { rate: number; sourceTag: string; rateDate: string } | null {
  const from = fromCode.toUpperCase();
  const to = toCode.toUpperCase();
  if (from === to) {
    return {
      rate: 1,
      sourceTag: "1:1 Identity Rate",
      rateDate: snapshot.rateDate,
    };
  }

  // Prefer Frankfurter ECB reference rate directly when both currencies are in ECB's 30-currency table
  if (
    snapshot.ecbRatesFromEur &&
    snapshot.ecbRatesFromEur[from] &&
    snapshot.ecbRatesFromEur[to]
  ) {
    const rate = snapshot.ecbRatesFromEur[to] / snapshot.ecbRatesFromEur[from];
    return {
      rate,
      sourceTag: "Frankfurter API (ECB Official Daily Reference)",
      rateDate: snapshot.ecbBaseDate || snapshot.rateDate,
    };
  }

  const rFrom = snapshot.ratesFromUsd[from];
  const rTo = snapshot.ratesFromUsd[to];
  if (!rFrom || !rTo) return null;

  return {
    rate: rTo / rFrom,
    sourceTag: "ExchangeRate-API Open Access (Daily Reference)",
    rateDate: snapshot.rateDate,
  };
}

function formatYmd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function readHistoryCache(cacheId: string): HistoricalSeriesResult | null {
  try {
    const raw = window.localStorage.getItem(HISTORY_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<
      string,
      { savedAt: number; data: HistoricalSeriesResult }
    >;
    const entry = map[cacheId];
    if (!entry || Date.now() - entry.savedAt > CACHE_TTL_MS) return null;
    return entry.data;
  } catch {
    return null;
  }
}

function writeHistoryCache(cacheId: string, data: HistoricalSeriesResult): void {
  try {
    const raw = window.localStorage.getItem(HISTORY_CACHE_KEY);
    const map = raw
      ? (JSON.parse(raw) as Record<string, { savedAt: number; data: HistoricalSeriesResult }>)
      : {};
    const keys = Object.keys(map);
    if (keys.length > 25) {
      delete map[keys[0]];
    }
    map[cacheId] = { savedAt: Date.now(), data };
    window.localStorage.setItem(HISTORY_CACHE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchHistoricalSeries(
  fromCode: string,
  toCode: string,
  range: "1D" | "7D" | "30D",
  snapshot: ExchangeRatesSnapshot | null
): Promise<HistoricalSeriesResult> {
  const from = fromCode.toUpperCase();
  const to = toCode.toUpperCase();

  if (from === to) {
    return {
      supported: false,
      points: [],
      sourceLabel: "Same Currency Selected",
      note: "Select two different currencies to inspect historical rate movements.",
    };
  }

  const cacheId = `${from}_${to}_${range}`;
  const cached = readHistoryCache(cacheId);
  if (cached) return cached;

  const isEcbSupported = Boolean(
    snapshot?.ecbRatesFromEur?.[from] && snapshot?.ecbRatesFromEur?.[to]
  );

  // Use Frankfurter native range endpoint whenever both currencies are ECB currencies
  if (isEcbSupported) {
    const end = new Date();
    const start = new Date();
    const lookbackDays = range === "1D" ? 5 : range === "7D" ? 10 : 32;
    start.setUTCDate(end.getUTCDate() - lookbackDays);

    const url = `https://api.frankfurter.dev/v1/${formatYmd(start)}..${formatYmd(end)}?base=${encodeURIComponent(
      from
    )}&symbols=${encodeURIComponent(to)}`;

    const res = await fetchJsonWithTimeout<{
      rates?: Record<string, Record<string, number>>;
    }>(url, 8000);

    const entries = Object.entries(res.rates || {})
      .map(([date, obj]) => ({ date, rate: obj[to] }))
      .filter((p) => typeof p.rate === "number" && Number.isFinite(p.rate))
      .sort((a, b) => a.date.localeCompare(b.date));

    const trimmed = range === "1D" ? entries.slice(-2) : range === "7D" ? entries.slice(-7) : entries;

    if (trimmed.length < 2) {
      return {
        supported: false,
        points: [],
        sourceLabel: "Frankfurter API (ECB)",
        note: "Not enough historical business-day data points returned for this timeframe.",
      };
    }

    const result: HistoricalSeriesResult = {
      supported: true,
      points: trimmed,
      sourceLabel: "Frankfurter API (Official ECB Daily Reference Series)",
      note:
        range === "1D"
          ? "Comparing the 2 most recent ECB daily reference dates (free ECB data updates once per business day, not intraday ticks)."
          : `Showing ${trimmed.length} official ECB daily reference data points.`,
    };
    writeHistoryCache(cacheId, result);
    return result;
  }

  // Fallback to free keyless Currency-API CDN daily snapshots for non-ECB currencies (PKR, AED, SAR, etc.)
  const lowerFrom = from.toLowerCase();
  const lowerTo = to.toLowerCase();

  const offsets =
    range === "1D"
      ? [1, 0]
      : range === "7D"
      ? [6, 5, 4, 3, 2, 1, 0]
      : [29, 25, 22, 18, 15, 11, 8, 5, 2, 0];

  const targetDates = offsets.map((daysAgo) => {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - daysAgo);
    return daysAgo === 0 ? "latest" : formatYmd(d);
  });

  const settled = await Promise.allSettled(
    targetDates.map(async (tag) => {
      const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${tag}/v1/currencies/${encodeURIComponent(
        lowerFrom
      )}.json`;
      const payload = await fetchJsonWithTimeout<Record<string, unknown>>(url, 7000);
      const dateStr = typeof payload.date === "string" ? payload.date : tag;
      const rateMap = payload[lowerFrom] as Record<string, number> | undefined;
      const val = rateMap?.[lowerTo];
      if (typeof val !== "number" || !Number.isFinite(val)) {
        throw new Error("Missing rate");
      }
      return { date: dateStr, rate: val };
    })
  );

  const dedup = new Map<string, number>();
  for (const r of settled) {
    if (r.status === "fulfilled") {
      dedup.set(r.value.date, r.value.rate);
    }
  }

  const points = Array.from(dedup.entries())
    .map(([date, rate]) => ({ date, rate }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (points.length < 2) {
    return {
      supported: false,
      points: [],
      sourceLabel: "Daily Historical Snapshots",
      note: "Historical comparison data is temporarily unavailable for this currency pair.",
    };
  }

  const result: HistoricalSeriesResult = {
    supported: true,
    points,
    sourceLabel: "Currency-API Daily Snapshots (jsDelivr Free Open Data)",
    note:
      range === "1D"
        ? "Comparing yesterday's and today's daily reference snapshots (intraday ticks are not provided by free daily APIs)."
        : `Showing ${points.length} daily reference snapshots across the selected ${range} window.`,
  };
  writeHistoryCache(cacheId, result);
  return result;
}
