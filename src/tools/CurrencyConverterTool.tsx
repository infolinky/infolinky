import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftRight,
  RefreshCw,
  Search,
  ChevronDown,
  AlertCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Info,
  ShieldAlert,
} from "lucide-react";
import {
  CurrencyMeta,
  ExchangeRatesSnapshot,
  HistoricalSeriesResult,
  POPULAR_CURRENCY_CODES,
  buildCurrencyList,
  computePairRate,
  fetchExchangeRates,
  fetchHistoricalSeries,
} from "../lib/currencyApi";
import { CopyButton, MetricStrip } from "./ToolShared";

function formatMoneyValue(val: number): string {
  if (!Number.isFinite(val)) return "0.00";
  const abs = Math.abs(val);
  const maxFrac = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  return val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxFrac,
  });
}

function formatUnitRate(val: number): string {
  if (!Number.isFinite(val)) return "—";
  if (val >= 10) return val.toFixed(4);
  if (val >= 0.1) return val.toFixed(5);
  return val.toFixed(6);
}

interface SearchableCurrencySelectProps {
  id: string;
  label: string;
  value: string;
  currencies: CurrencyMeta[];
  onChange: (code: string) => void;
}

function SearchableCurrencySelect({
  id,
  label,
  value,
  currencies,
  onChange,
}: SearchableCurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedMeta = useMemo(
    () => currencies.find((c) => c.code === value) || currencies[0],
    [currencies, value]
  );

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => searchInputRef.current?.focus(), 20);
    } else {
      setSearchTerm("");
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return currencies;
    return currencies.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.countryHint.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
  }, [currencies, searchTerm]);

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-600 mb-1.5">
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-left hover:border-[#FF9900] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center justify-center min-w-[44px] px-2 py-1 rounded-md bg-[#101C35] text-[#FF9900] font-mono text-xs font-bold shrink-0">
            {selectedMeta?.code || value}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#101C35] truncate">
              {selectedMeta?.name || value}
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              {selectedMeta?.countryHint} · Symbol: {selectedMeta?.symbol}
            </p>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden"
        >
          <div className="p-2.5 border-b border-slate-100 bg-[#F8FAFC]">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                }}
                placeholder="Search country, code (PKR, USD), or symbol..."
                className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs text-[#101C35] focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <li className="px-4 py-4 text-xs text-slate-500 text-center">
                No currencies match "{searchTerm}".
              </li>
            ) : (
              filtered.map((c) => {
                const isSelected = c.code === value;
                return (
                  <li key={c.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(c.code);
                        setOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#FFF8EC] text-[#101C35]"
                          : "hover:bg-[#F5F6F8] text-[#222222]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono font-bold text-[#101C35] w-10 shrink-0">
                          {c.code}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#101C35] truncate">{c.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{c.countryHint}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {c.isPopular && !searchTerm && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#059669] text-[10px] font-semibold">
                            Popular
                          </span>
                        )}
                        <span className="font-mono text-xs font-semibold text-slate-600 min-w-[28px] text-right">
                          {c.symbol}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/* Interactive Responsive SVG Historical Rate Chart */
function HistoricalRateChart({
  fromCode,
  toCode,
  data,
}: {
  fromCode: string;
  toCode: string;
  data: HistoricalSeriesResult;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const pts = data.points;

  if (!data.supported || pts.length < 2) {
    return (
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-xs text-slate-600 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#101C35]">{data.sourceLabel}</p>
          <p className="mt-1">{data.note}</p>
        </div>
      </div>
    );
  }

  const values = pts.map((p) => p.rate);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const firstVal = values[0];
  const lastVal = values[values.length - 1];
  const pctChange = firstVal > 0 ? ((lastVal - firstVal) / firstVal) * 100 : 0;
  const span = maxVal - minVal || Math.max(lastVal * 0.01, 0.0001);
  const padMin = minVal - span * 0.12;
  const padMax = maxVal + span * 0.12;
  const padSpan = padMax - padMin || 1;

  const width = 640;
  const height = 210;
  const leftPad = 14;
  const rightPad = 14;
  const topPad = 18;
  const bottomPad = 24;
  const plotW = width - leftPad - rightPad;
  const plotH = height - topPad - bottomPad;

  const coords = pts.map((p, idx) => {
    const x =
      pts.length === 1
        ? leftPad + plotW / 2
        : leftPad + (idx / (pts.length - 1)) * plotW;
    const y = topPad + (1 - (p.rate - padMin) / padSpan) * plotH;
    return { x, y, date: p.date, rate: p.rate };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    topPad + plotH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(topPad + plotH).toFixed(1)} Z`;

  const activePoint = hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono font-bold text-[#101C35]">
            {activePoint.date}: 1 {fromCode} = {formatUnitRate(activePoint.rate)} {toCode}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-mono font-bold ${
              pctChange >= 0 ? "text-[#059669]" : "text-red-600"
            }`}
          >
            {pctChange >= 0 ? (
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {pctChange >= 0 ? "+" : ""}
              {pctChange.toFixed(2)}%
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-600">
          <span>Low: {formatUnitRate(minVal)}</span>
          <span>High: {formatUnitRate(maxVal)}</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Historical ${fromCode} to ${toCode} exchange rate chart`}
          className="w-full h-48 overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="fxAreaGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal reference gridlines */}
          {[0.2, 0.5, 0.8].map((pct) => {
            const y = topPad + pct * plotH;
            return (
              <line
                key={pct}
                x1={leftPad}
                x2={width - rightPad}
                y1={y}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

          <path d={areaPath} fill="url(#fxAreaGrad)" />
          <path d={linePath} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" />

          {coords.map((c, idx) => {
            const isHovered = hoverIdx === idx || (hoverIdx === null && idx === coords.length - 1);
            return (
              <g key={c.date}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isHovered ? 5 : 3}
                  fill={isHovered ? "#FF9900" : "#2563EB"}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <rect
                  x={c.x - Math.max(12, plotW / (coords.length * 2))}
                  y={topPad}
                  width={Math.max(24, plotW / coords.length)}
                  height={plotH}
                  fill="transparent"
                  onMouseEnter={() => setHoverIdx(idx)}
                />
              </g>
            );
          })}

          {/* First and last date labels */}
          <text
            x={leftPad}
            y={height - 4}
            fontSize="10"
            fill="#64748B"
            fontFamily="monospace"
          >
            {pts[0].date}
          </text>
          <text
            x={width - rightPad}
            y={height - 4}
            fontSize="10"
            fill="#64748B"
            textAnchor="end"
            fontFamily="monospace"
          >
            {pts[pts.length - 1].date}
          </text>
        </svg>
        <p className="mt-2 text-[11px] text-slate-500 flex items-center justify-between flex-wrap gap-2">
          <span>Source: {data.sourceLabel}</span>
          <span>{data.note}</span>
        </p>
      </div>
    </div>
  );
}

export function CurrencyConverterTool() {
  const [amountStr, setAmountStr] = useState("100");
  const [fromCode, setFromCode] = useState("USD");
  const [toCode, setToCode] = useState("PKR");
  const [snapshot, setSnapshot] = useState<ExchangeRatesSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [historyRange, setHistoryRange] = useState<"1D" | "7D" | "30D">("7D");
  const [historyData, setHistoryData] = useState<HistoricalSeriesResult | null>(null);
  const [historyLoading, setHistoryLoading] = useState(false);

  const loadRates = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchExchangeRates({ forceRefresh });
      setSnapshot(data);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load exchange rates right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRates(false);
  }, [loadRates]);

  useEffect(() => {
    let cancelled = false;
    if (!snapshot) return;
    setHistoryLoading(true);
    fetchHistoricalSeries(fromCode, toCode, historyRange, snapshot)
      .then((res) => {
        if (!cancelled) setHistoryData(res);
      })
      .catch(() => {
        if (!cancelled) {
          setHistoryData({
            supported: false,
            points: [],
            sourceLabel: "Historical Series Unavailable",
            note: "Could not retrieve historical rates for this pair right now. Try refreshing.",
          });
        }
      })
      .finally(() => {
        if (!cancelled) setHistoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fromCode, toCode, historyRange, snapshot]);

  const currencies = useMemo(() => {
    if (!snapshot) {
      return buildCurrencyList([...POPULAR_CURRENCY_CODES]);
    }
    return buildCurrencyList(Object.keys(snapshot.ratesFromUsd));
  }, [snapshot]);

  const parsedAmount = useMemo(() => {
    const n = Number(amountStr);
    if (!Number.isFinite(n) || n < 0) return 0;
    return n;
  }, [amountStr]);

  const conversion = useMemo(() => {
    if (!snapshot) return null;
    const pair = computePairRate(snapshot, fromCode, toCode);
    if (!pair) return null;
    const convertedAmount = parsedAmount * pair.rate;
    const inverseRate = pair.rate > 0 ? 1 / pair.rate : 0;
    return {
      convertedAmount,
      unitRate: pair.rate,
      inverseRate,
      sourceTag: pair.sourceTag,
      rateDate: pair.rateDate,
    };
  }, [snapshot, fromCode, toCode, parsedAmount]);

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const quickTableRows = useMemo(() => {
    if (!snapshot) return [];
    return POPULAR_CURRENCY_CODES.filter((c) => c !== fromCode).map((code) => {
      const pair = computePairRate(snapshot, fromCode, code);
      const meta = currencies.find((m) => m.code === code);
      return {
        code,
        name: meta?.name || code,
        symbol: meta?.symbol || code,
        unit: pair?.rate ?? 0,
        converted: (pair?.rate ?? 0) * parsedAmount,
      };
    });
  }, [snapshot, fromCode, parsedAmount, currencies]);

  const lastFetchedDisplay = useMemo(() => {
    if (!snapshot?.fetchedAtIso) return "—";
    try {
      return new Date(snapshot.fetchedAtIso).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return snapshot.fetchedAtIso;
    }
  }, [snapshot]);

  const copySummary = conversion
    ? `${formatMoneyValue(parsedAmount)} ${fromCode} = ${formatMoneyValue(
        conversion.convertedAmount
      )} ${toCode} (Rate Date: ${conversion.rateDate}, 1 ${fromCode} = ${formatUnitRate(
        conversion.unitRate
      )} ${toCode})`
    : "";

  return (
    <div className="space-y-6">
      {/* Top Status & Refresh Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
        <div className="space-y-0.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-bold text-[#059669]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Daily Reference Rates</span>
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-semibold text-[#101C35]">
              {currencies.length} Currencies Available
            </span>
            {snapshot?.fromCache && (
              <span className="px-2 py-0.5 rounded bg-slate-200/80 text-slate-700 text-[10px] font-semibold">
                Cached (30m TTL)
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-600">
            Rate Date: <strong className="font-mono text-[#101C35]">{conversion?.rateDate || snapshot?.rateDate || "Loading..."}</strong>
            {" · "}
            API Published: <span className="font-mono">{snapshot?.publishedUtc || "—"}</span>
            {" · "}
            Synced: <span className="font-mono">{lastFetchedDisplay}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadRates(true)}
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#FF9900] text-xs font-bold text-[#101C35] disabled:opacity-55 cursor-pointer self-start sm:self-auto shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>{loading ? "Refreshing..." : "Refresh Rates"}</span>
        </button>
      </div>

      {/* Error Notice with Retry Option */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">Exchange Rate Fetch Error</p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void loadRates(true)}
            className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer self-start shrink-0"
          >
            Retry Fetch
          </button>
        </div>
      )}

      {/* Main Converter Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5 shadow-xs">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label htmlFor="fx-amount-input" className="text-xs font-semibold text-slate-600">
              Amount to Convert
            </label>
            <div className="flex flex-wrap gap-1.5">
              {["1", "100", "500", "1000", "10000"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmountStr(preset)}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold border cursor-pointer ${
                    amountStr === preset
                      ? "bg-[#101C35] text-white border-[#101C35]"
                      : "bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-[#FF9900]"
                  }`}
                >
                  {Number(preset).toLocaleString()}
                </button>
              ))}
            </div>
          </div>
          <input
            id="fx-amount-input"
            type="number"
            min="0"
            step="any"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            placeholder="Enter amount (e.g. 100)"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-xl font-bold font-mono text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        {/* Currency Selectors + Swap Button */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 items-end">
          <SearchableCurrencySelect
            id="fx-from-currency"
            label="From Currency"
            value={fromCode}
            currencies={currencies}
            onChange={setFromCode}
          />

          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap currencies"
            title="Swap From and To currencies"
            className="inline-flex items-center justify-center gap-1.5 h-12 px-4 rounded-xl bg-[#FF9900] hover:bg-[#E68A00] text-[#101C35] font-bold text-xs cursor-pointer transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            <span className="md:hidden">Swap Currencies</span>
          </button>

          <SearchableCurrencySelect
            id="fx-to-currency"
            label="To Currency"
            value={toCode}
            currencies={currencies}
            onChange={setToCode}
          />
        </div>

        {/* Popular Currencies Quick Chips */}
        <div className="pt-1">
          <p className="text-[11px] font-semibold text-slate-500 mb-2">
            Quick Pair Presets (Popular Currencies):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[
              ["USD", "PKR"],
              ["EUR", "USD"],
              ["GBP", "PKR"],
              ["AED", "PKR"],
              ["SAR", "PKR"],
              ["USD", "INR"],
              ["CAD", "USD"],
              ["AUD", "USD"],
              ["USD", "JPY"],
              ["USD", "CNY"],
            ].map(([f, t]) => {
              const active = fromCode === f && toCode === t;
              return (
                <button
                  key={`${f}-${t}`}
                  type="button"
                  onClick={() => {
                    setFromCode(f);
                    setToCode(t);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border cursor-pointer transition-colors ${
                    active
                      ? "bg-[#FF9900] border-[#FF9900] text-[#101C35]"
                      : "bg-[#F8FAFC] border-slate-200 text-[#101C35] hover:border-[#FF9900]"
                  }`}
                >
                  {f} → {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Conversion Output */}
        <div className="rounded-xl border border-slate-200 bg-[#101C35] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-300 font-mono">
              {formatMoneyValue(parsedAmount)} {fromCode} =
            </p>
            <p className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#FF9900]">
              {loading && !conversion
                ? "Loading..."
                : conversion
                ? `${formatMoneyValue(conversion.convertedAmount)} ${toCode}`
                : "Rate Unavailable"}
            </p>
            {conversion && (
              <div className="pt-1 text-xs text-slate-300 space-y-0.5 font-mono">
                <p>
                  1 {fromCode} = {formatUnitRate(conversion.unitRate)} {toCode}
                  {" · "}
                  1 {toCode} = {formatUnitRate(conversion.inverseRate)} {fromCode}
                </p>
                <p className="text-[11px] font-sans text-slate-400">
                  Source: {conversion.sourceTag}
                </p>
              </div>
            )}
          </div>

          {copySummary && (
            <div className="self-start sm:self-center">
              <CopyButton text={copySummary} label="Copy Conversion" />
            </div>
          )}
        </div>
      </div>

      {/* Key Metrics */}
      {conversion && (
        <MetricStrip
          items={[
            { label: `1 ${fromCode} Rate`, value: `${formatUnitRate(conversion.unitRate)} ${toCode}` },
            { label: `1 ${toCode} Inverse`, value: `${formatUnitRate(conversion.inverseRate)} ${fromCode}` },
            { label: "Reference Date", value: conversion.rateDate },
            { label: "Supported Currencies", value: currencies.length },
          ]}
        />
      )}

      {/* Historical Chart Section (1D / 7D / 30D) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#101C35]">
              Historical Exchange Rate Trend ({fromCode} / {toCode})
            </h2>
            <p className="text-xs text-slate-500">
              Daily reference snapshots (not second-by-second live market ticks)
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F8FAFC] border border-slate-200 self-start">
            {(["1D", "7D", "30D"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setHistoryRange(r)}
                className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                  historyRange === r
                    ? "bg-[#101C35] text-white"
                    : "text-slate-600 hover:text-[#101C35]"
                }`}
              >
                {r === "1D" ? "1 Day" : r === "7D" ? "7 Days" : "30 Days"}
              </button>
            ))}
          </div>
        </div>

        {historyLoading ? (
          <div className="h-48 rounded-xl border border-slate-200 bg-[#F8FAFC] flex items-center justify-center text-xs text-slate-500">
            Loading {historyRange} reference history for {fromCode}/{toCode}...
          </div>
        ) : historyData ? (
          <HistoricalRateChart fromCode={fromCode} toCode={toCode} data={historyData} />
        ) : null}
      </div>

      {/* Multi-Currency Popular Reference Table */}
      {quickTableRows.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#101C35]">
              {formatMoneyValue(parsedAmount)} {fromCode} Across Major Global Currencies
            </h2>
            <span className="text-[11px] text-slate-500">Click any row to set target currency</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500 bg-white">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Currency</th>
                  <th className="py-2.5 px-4 font-semibold">1 {fromCode} Rate</th>
                  <th className="py-2.5 px-4 font-semibold text-right">
                    Converted ({formatMoneyValue(parsedAmount)} {fromCode})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quickTableRows.map((row) => (
                  <tr
                    key={row.code}
                    onClick={() => setToCode(row.code)}
                    className={`cursor-pointer transition-colors ${
                      row.code === toCode ? "bg-[#FFF8EC]" : "hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <td className="py-2.5 px-4">
                      <span className="font-mono font-bold text-[#101C35]">{row.code}</span>
                      <span className="text-slate-600 ml-2">{row.name}</span>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-600 tabular-nums">
                      {formatUnitRate(row.unit)}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-bold text-[#101C35] text-right tabular-nums">
                      {row.symbol} {formatMoneyValue(row.converted)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Indicative Rate & Fee Disclaimer */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-bold">Indicative Daily Reference Rates Disclaimer</p>
          <p className="mt-1">
            Exchange rates displayed on InfoLinky come from free public reference feeds (Frankfurter ECB daily reference rates and ExchangeRate-API Open Access daily snapshots) and are cached responsibly for informational purposes only. They are not second-by-second live market execution quotes. Banks, payment processors, credit cards, and money-transfer services typically apply their own buy/sell spreads and transfer fees.
          </p>
        </div>
      </div>
    </div>
  );
}
