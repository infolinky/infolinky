import { useMemo, useState } from "react";
import { RotateCcw, ArrowLeftRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { CopyButton, DownloadTextButton, MetricStrip } from "./ToolShared";

/* 22. TEXT CLEANER */
const DEFAULT_CLEANER_SAMPLE =
  "  Check out “InfoLinky” — https://infolinky.github.io/   or email aliraza.kgm@gmail.com 🚀✨!   Extra    spaces   & punctuation...   ";

export function TextCleanerTool() {
  const [input, setInput] = useState(DEFAULT_CLEANER_SAMPLE);
  const [removeHtml, setRemoveHtml] = useState(true);
  const [removeUrls, setRemoveUrls] = useState(true);
  const [removeEmails, setRemoveEmails] = useState(false);
  const [removeEmojis, setRemoveEmojis] = useState(true);
  const [normalizeSmartQuotes, setNormalizeSmartQuotes] = useState(true);
  const [removePunctuation, setRemovePunctuation] = useState(false);
  const [collapseWhitespace, setCollapseWhitespace] = useState(true);
  const [removeEmptyLines, setRemoveEmptyLines] = useState(true);

  const cleaned = useMemo(() => {
    let out = input;

    if (normalizeSmartQuotes) {
      out = out
        .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
        .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
        .replace(/[\u2013\u2014]/g, "-")
        .replace(/\u2026/g, "...");
    }

    if (removeHtml) {
      out = out.replace(/<[^>]*>/g, " ");
    }

    if (removeUrls) {
      out = out.replace(/https?:\/\/[^\s<>"{}|\\^`[\]]+/gi, " ").replace(/\bwww\.[^\s<>"{}|\\^`[\]]+/gi, " ");
    }

    if (removeEmails) {
      out = out.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, " ");
    }

    if (removeEmojis) {
      out = out.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "");
    }

    if (removePunctuation) {
      out = out.replace(/[^\p{L}\p{N}\s]/gu, " ");
    }

    if (collapseWhitespace) {
      out = out
        .split(/\r?\n/)
        .map((line) => line.replace(/[ \t]{2,}/g, " ").trim())
        .join("\n");
    }

    if (removeEmptyLines) {
      out = out
        .split(/\r?\n/)
        .filter((line) => line.trim().length > 0)
        .join("\n");
    }

    return out.trim();
  }, [
    input,
    removeHtml,
    removeUrls,
    removeEmails,
    removeEmojis,
    normalizeSmartQuotes,
    removePunctuation,
    collapseWhitespace,
    removeEmptyLines,
  ]);

  const removedChars = Math.max(0, input.length - cleaned.length);

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "Input Length", value: input.length },
          { label: "Cleaned Length", value: cleaned.length },
          { label: "Characters Removed", value: removedChars },
          { label: "Cleaned Words", value: cleaned ? cleaned.split(/\s+/).filter(Boolean).length : 0 },
        ]}
      />

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
        <p className="text-xs font-semibold text-[#101C35]">Cleanup Rules (Applied Live Locally)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { label: "Strip HTML Tags", val: removeHtml, set: setRemoveHtml },
            { label: "Strip URLs (http/www)", val: removeUrls, set: setRemoveUrls },
            { label: "Strip Email Addresses", val: removeEmails, set: setRemoveEmails },
            { label: "Strip Emojis & Symbols", val: removeEmojis, set: setRemoveEmojis },
            { label: "Normalize Smart Quotes", val: normalizeSmartQuotes, set: setNormalizeSmartQuotes },
            { label: "Remove Punctuation", val: removePunctuation, set: setRemovePunctuation },
            { label: "Collapse Extra Spaces", val: collapseWhitespace, set: setCollapseWhitespace },
            { label: "Remove Blank Lines", val: removeEmptyLines, set: setRemoveEmptyLines },
          ].map((rule) => (
            <label key={rule.label} className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={rule.val}
                onChange={(e) => rule.set(e.target.checked)}
                className="rounded border-slate-300 text-[#FF9900] focus:ring-[#FF9900]"
              />
              <span>{rule.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="cleaner-input" className="text-xs font-semibold text-slate-600">
              Raw Input Text
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInput(DEFAULT_CLEANER_SAMPLE)}
                className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                Sample
              </button>
              <button
                type="button"
                onClick={() => setInput("")}
                className="px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            id="cleaner-input"
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste messy text here..."
            className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="cleaner-output" className="text-xs font-semibold text-slate-600">
              Cleaned Output
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={cleaned} label="Copy Output" />
              <DownloadTextButton filename="cleaned-text.txt" content={cleaned} label="Download .txt" />
            </div>
          </div>
          <textarea
            id="cleaner-output"
            rows={10}
            readOnly
            value={cleaned}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#101C35] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

/* 23. BASE64 ENCODER / DECODER (UTF-8 SAFE) */
function encodeUtf8Base64(str: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(binary);
  return urlSafe ? b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : b64;
}

function decodeUtf8Base64(b64Input: string): string {
  let normalized = b64Input.trim().replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (!normalized) return "";
  while (normalized.length % 4 !== 0) {
    normalized += "=";
  }
  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function Base64Tool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState("InfoLinky Digital Marketplace – Free Browser Tools!");

  const result = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      if (mode === "encode") {
        return { output: encodeUtf8Base64(input, urlSafe), error: "" };
      }
      return { output: decodeUtf8Base64(input), error: "" };
    } catch {
      return {
        output: "",
        error: "Invalid Base64 input or corrupted UTF-8 byte sequence. Verify padding and characters.",
      };
    }
  }, [input, mode, urlSafe]);

  const handleSwap = () => {
    if (!result.output) return;
    setInput(result.output);
    setMode((m) => (m === "encode" ? "decode" : "encode"));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("encode")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === "encode" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Encode to Base64
          </button>
          <button
            type="button"
            onClick={() => setMode("decode")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === "decode" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Decode from Base64
          </button>
          <button
            type="button"
            onClick={handleSwap}
            disabled={!result.output}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#101C35] disabled:opacity-45 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Swap</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          {mode === "encode" && (
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={urlSafe}
                onChange={(e) => setUrlSafe(e.target.checked)}
                className="rounded border-slate-300 text-[#FF9900]"
              />
              <span>URL-Safe (- / _ without =)</span>
            </label>
          )}
          <button
            type="button"
            onClick={() => setInput("")}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {result.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      ) : (
        input && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>UTF-8 safe {mode === "encode" ? "encoding" : "decoding"} succeeded locally</span>
          </div>
        )
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="b64-input" className="block text-xs font-semibold text-slate-600 mb-1.5">
            {mode === "encode" ? "Plain UTF-8 Text" : "Base64 Input"}
          </label>
          <textarea
            id="b64-input"
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter plain text..." : "Paste Base64 string..."}
            className="w-full rounded-xl border border-slate-300 p-3.5 font-mono text-xs text-[#101C35] focus:border-[#2563EB] focus:outline-none"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="b64-output" className="text-xs font-semibold text-slate-600">
              {mode === "encode" ? "Base64 Output" : "Decoded Text"}
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={result.output} />
              <DownloadTextButton
                filename={mode === "encode" ? "encoded-base64.txt" : "decoded-text.txt"}
                content={result.output}
              />
            </div>
          </div>
          <textarea
            id="b64-output"
            rows={10}
            readOnly
            value={result.output}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 font-mono text-xs text-[#101C35] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

/* 24. URL ENCODER / DECODER */
export function UrlEncoderTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [scope, setScope] = useState<"component" | "uri">("component");
  const [input, setInput] = useState("https://infolinky.github.io/search?q=ai writing & free tools&ref=starter guide");

  const result = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      if (mode === "encode") {
        return {
          output: scope === "component" ? encodeURIComponent(input) : encodeURI(input),
          error: "",
        };
      }
      return {
        output: scope === "component" ? decodeURIComponent(input.replace(/\+/g, " ")) : decodeURI(input),
        error: "",
      };
    } catch {
      return {
        output: "",
        error: "Malformed percent-encoding detected (e.g., incomplete % sequence).",
      };
    }
  }, [input, mode, scope]);

  const parsedParams = useMemo(() => {
    const candidate = mode === "decode" && result.output ? result.output : input;
    try {
      const qIndex = candidate.indexOf("?");
      const queryPart = qIndex >= 0 ? candidate.slice(qIndex + 1) : candidate.includes("=") ? candidate : "";
      if (!queryPart) return [];
      const params = new URLSearchParams(queryPart);
      return Array.from(params.entries());
    } catch {
      return [];
    }
  }, [input, mode, result.output]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("encode")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === "encode" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Encode URL
          </button>
          <button
            type="button"
            onClick={() => setMode("decode")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === "decode" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Decode URL
          </button>
          <select
            aria-label="Encoding function"
            value={scope}
            onChange={(e) => setScope(e.target.value as "component" | "uri")}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#101C35]"
          >
            <option value="component">encodeURIComponent (Query Values)</option>
            <option value="uri">encodeURI (Keep : / ? &amp; =)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!result.output}
            onClick={() => {
              if (!result.output) return;
              setInput(result.output);
              setMode((m) => (m === "encode" ? "decode" : "encode"));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#101C35] disabled:opacity-45 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Swap</span>
          </button>
          <button
            type="button"
            onClick={() => setInput("")}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {result.error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="url-enc-input" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Input String / URL
          </label>
          <textarea
            id="url-enc-input"
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-3.5 font-mono text-xs text-[#101C35] focus:border-[#2563EB] focus:outline-none"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="url-enc-output" className="text-xs font-semibold text-slate-600">
              Result
            </label>
            <div className="flex items-center gap-2">
              <CopyButton text={result.output} />
              <DownloadTextButton filename="url-result.txt" content={result.output} />
            </div>
          </div>
          <textarea
            id="url-enc-output"
            rows={8}
            readOnly
            value={result.output}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 font-mono text-xs text-[#101C35] focus:outline-none"
          />
        </div>
      </div>

      {parsedParams.length > 0 && (
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#F8FAFC] px-4 py-2.5 border-b border-slate-200 text-xs font-semibold text-[#101C35]">
            Detected Query Parameters ({parsedParams.length})
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100">
                {parsedParams.map(([k, v], i) => (
                  <tr key={`${k}-${i}`}>
                    <td className="py-2 px-4 font-mono font-semibold text-[#2563EB] w-1/3 whitespace-nowrap">{k}</td>
                    <td className="py-2 px-4 font-mono text-slate-700 break-all">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* 25. AGE CALCULATOR */
function toIsoDateInput(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function AgeCalculatorTool() {
  const todayStr = useMemo(() => toIsoDateInput(new Date()), []);
  const [birthDate, setBirthDate] = useState("1995-06-15");
  const [targetDate, setTargetDate] = useState(todayStr);

  const calc = useMemo(() => {
    if (!birthDate || !targetDate) return { error: "Select both birth date and target date." };
    const [by, bm, bd] = birthDate.split("-").map(Number);
    const [ty, tm, td] = targetDate.split("-").map(Number);
    const dob = new Date(by, bm - 1, bd);
    const target = new Date(ty, tm - 1, td);

    if (Number.isNaN(dob.getTime()) || Number.isNaN(target.getTime())) {
      return { error: "Invalid date selection." };
    }
    if (target.getTime() < dob.getTime()) {
      return { error: "Target date must be on or after your date of birth." };
    }

    let years = ty - by;
    let months = tm - bm;
    let days = td - bd;

    if (days < 0) {
      const prevMonthDays = new Date(ty, tm - 1, 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor((Date.UTC(ty, tm - 1, td) - Date.UTC(by, bm - 1, bd)) / 86_400_000);
    const totalWeeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    const birthWeekday = dob.toLocaleDateString("en-US", { weekday: "long" });

    // Next birthday relative to target date
    let nextBdayYear = ty;
    let nextBday = new Date(nextBdayYear, bm - 1, bd);
    if (nextBday.getTime() <= target.getTime()) {
      nextBdayYear += 1;
      nextBday = new Date(nextBdayYear, bm - 1, bd);
    }
    const daysToNextBday = Math.ceil(
      (Date.UTC(nextBday.getFullYear(), nextBday.getMonth(), nextBday.getDate()) - Date.UTC(ty, tm - 1, td)) /
        86_400_000
    );

    const summary = `Age as of ${targetDate}: ${years} years, ${months} months, ${days} days (${totalDays.toLocaleString()} total days). Born on a ${birthWeekday}. Next birthday in ${daysToNextBday} days.`;

    return {
      error: "",
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingDays,
      totalDays,
      totalHours,
      birthWeekday,
      daysToNextBday,
      summary,
    };
  }, [birthDate, targetDate]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
        <div>
          <label htmlFor="age-dob" className="block text-xs font-semibold text-slate-600 mb-1">
            Date of Birth
          </label>
          <input
            id="age-dob"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-mono"
          />
        </div>
        <div>
          <label htmlFor="age-target" className="block text-xs font-semibold text-slate-600 mb-1">
            Calculate Age As Of
          </label>
          <input
            id="age-target"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-mono"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setBirthDate("1995-06-15");
              setTargetDate(todayStr);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#101C35] hover:border-[#2563EB] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          {"summary" in calc && calc.summary && <CopyButton text={calc.summary} label="Copy Summary" />}
        </div>
      </div>

      {calc.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">{calc.error}</div>
      ) : (
        <>
          <MetricStrip
            items={[
              { label: "Years", value: calc.years ?? 0 },
              { label: "Months", value: calc.months ?? 0 },
              { label: "Days", value: calc.days ?? 0 },
              { label: "Next Birthday", value: `${calc.daysToNextBday ?? 0} days` },
            ]}
          />

          <div className="rounded-xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Total Months Lived</p>
              <p className="font-mono font-bold text-[#101C35] mt-0.5">{calc.totalMonths?.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Weeks</p>
              <p className="font-mono font-bold text-[#101C35] mt-0.5">
                {calc.totalWeeks?.toLocaleString()} wks, {calc.remainingDays} d
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Days / Hours</p>
              <p className="font-mono font-bold text-[#101C35] mt-0.5">
                {calc.totalDays?.toLocaleString()} d ({calc.totalHours?.toLocaleString()} hrs)
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Birth Weekday</p>
              <p className="font-semibold text-[#2563EB] mt-0.5">{calc.birthWeekday}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* 26. BMI CALCULATOR */
export function BmiCalculatorTool() {
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");
  const [heightCm, setHeightCm] = useState("175");
  const [weightKg, setWeightKg] = useState("70");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("9");
  const [weightLbs, setWeightLbs] = useState("154");

  const stats = useMemo(() => {
    let meters = 0;
    let kg = 0;

    if (unitSystem === "metric") {
      meters = (Number(heightCm) || 0) / 100;
      kg = Number(weightKg) || 0;
    } else {
      const totalInches = (Number(feet) || 0) * 12 + (Number(inches) || 0);
      meters = totalInches * 0.0254;
      kg = (Number(weightLbs) || 0) * 0.45359237;
    }

    if (meters <= 0 || kg <= 0) {
      return { valid: false as const };
    }

    const bmi = kg / (meters * meters);
    const minHealthyKg = 18.5 * meters * meters;
    const maxHealthyKg = 24.9 * meters * meters;
    const minHealthyLbs = minHealthyKg / 0.45359237;
    const maxHealthyLbs = maxHealthyKg / 0.45359237;

    let category = "Normal weight";
    let colorClass = "text-[#059669]";
    if (bmi < 18.5) {
      category = "Underweight";
      colorClass = "text-[#2563EB]";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
      colorClass = "text-amber-600";
    } else if (bmi >= 30) {
      category = "Obesity (Class I–III)";
      colorClass = "text-red-600";
    }

    const summary = `BMI: ${bmi.toFixed(1)} (${category}). Healthy WHO range for height: ${minHealthyKg.toFixed(1)}–${maxHealthyKg.toFixed(1)} kg (${minHealthyLbs.toFixed(0)}–${maxHealthyLbs.toFixed(0)} lbs).`;

    return {
      valid: true as const,
      bmi,
      category,
      colorClass,
      minHealthyKg,
      maxHealthyKg,
      minHealthyLbs,
      maxHealthyLbs,
      summary,
    };
  }, [unitSystem, heightCm, weightKg, feet, inches, weightLbs]);

  const handleReset = () => {
    setHeightCm("175");
    setWeightKg("70");
    setFeet("5");
    setInches("9");
    setWeightLbs("154");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUnitSystem("metric")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              unitSystem === "metric" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Metric (cm / kg)
          </button>
          <button
            type="button"
            onClick={() => setUnitSystem("imperial")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              unitSystem === "imperial" ? "bg-[#101C35] text-white border-[#101C35]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            Imperial (ft + in / lbs)
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {unitSystem === "metric" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div>
            <label htmlFor="bmi-cm" className="block text-xs font-semibold text-slate-600 mb-1">
              Height (cm)
            </label>
            <input
              id="bmi-cm"
              type="number"
              min={50}
              max={280}
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
          <div>
            <label htmlFor="bmi-kg" className="block text-xs font-semibold text-slate-600 mb-1">
              Weight (kg)
            </label>
            <input
              id="bmi-kg"
              type="number"
              min={15}
              max={400}
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div>
            <label htmlFor="bmi-ft" className="block text-xs font-semibold text-slate-600 mb-1">
              Height (Feet)
            </label>
            <input
              id="bmi-ft"
              type="number"
              min={1}
              max={8}
              value={feet}
              onChange={(e) => setFeet(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
          <div>
            <label htmlFor="bmi-in" className="block text-xs font-semibold text-slate-600 mb-1">
              Height (Inches)
            </label>
            <input
              id="bmi-in"
              type="number"
              min={0}
              max={11}
              value={inches}
              onChange={(e) => setInches(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
          <div>
            <label htmlFor="bmi-lbs" className="block text-xs font-semibold text-slate-600 mb-1">
              Weight (lbs)
            </label>
            <input
              id="bmi-lbs"
              type="number"
              min={30}
              max={850}
              step="0.5"
              value={weightLbs}
              onChange={(e) => setWeightLbs(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
        </div>
      )}

      {!stats.valid ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          Enter valid positive height and weight values to calculate your BMI.
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">Calculated Body Mass Index (WHO Standard)</p>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-bold font-mono tabular-nums text-[#101C35]">{stats.bmi.toFixed(1)}</span>
                <span className={`text-sm font-bold ${stats.colorClass}`}>{stats.category}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5">
                Healthy Reference Weight for Your Height:{" "}
                <strong className="font-mono text-[#101C35]">
                  {unitSystem === "metric"
                    ? `${stats.minHealthyKg.toFixed(1)} – ${stats.maxHealthyKg.toFixed(1)} kg`
                    : `${stats.minHealthyLbs.toFixed(0)} – ${stats.maxHealthyLbs.toFixed(0)} lbs`}
                </strong>
              </p>
            </div>
            <CopyButton text={stats.summary} label="Copy Result" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
            {[
              { label: "Underweight", range: "< 18.5", active: stats.bmi < 18.5 },
              { label: "Normal", range: "18.5 – 24.9", active: stats.bmi >= 18.5 && stats.bmi < 25 },
              { label: "Overweight", range: "25.0 – 29.9", active: stats.bmi >= 25 && stats.bmi < 30 },
              { label: "Obesity", range: "≥ 30.0", active: stats.bmi >= 30 },
            ].map((band) => (
              <div
                key={band.label}
                className={`rounded-lg border p-2.5 ${
                  band.active ? "border-[#FF9900] bg-[#FFF8EC] font-bold text-[#101C35]" : "border-slate-200 bg-[#F8FAFC] text-slate-600"
                }`}
              >
                <p>{band.label}</p>
                <p className="font-mono mt-0.5">{band.range}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
