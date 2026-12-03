import { useState, useMemo, useEffect } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import QRCode from "qrcode";
import { RefreshCw, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { CopyButton, DownloadTextButton, MetricStrip, triggerTextDownload } from "./ToolShared";

/* 7. JSON FORMATTER & VALIDATOR */
export function JsonFormatterTool() {
  const [input, setInput] = useState(
    '{"platform":"InfoLinky","hosting":"GitHub Pages + Optional Express AI Backend","toolsCount":27,"features":["Browser Utilities","Server Gemini AI","Affiliate Marketplace"]}'
  );
  const [indent, setIndent] = useState<number>(2);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const sortKeysDeep = (val: unknown): unknown => {
    if (Array.isArray(val)) return val.map(sortKeysDeep);
    if (val !== null && typeof val === "object") {
      const obj = val as Record<string, unknown>;
      return Object.keys(obj)
        .sort()
        .reduce<Record<string, unknown>>((acc, k) => {
          acc[k] = sortKeysDeep(obj[k]);
          return acc;
        }, {});
    }
    return val;
  };

  const runAction = (mode: "format" | "minify" | "sort") => {
    setError("");
    try {
      const parsed: unknown = JSON.parse(input);
      if (mode === "minify") {
        setOutput(JSON.stringify(parsed));
      } else if (mode === "sort") {
        setOutput(JSON.stringify(sortKeysDeep(parsed), null, indent));
      } else {
        setOutput(JSON.stringify(parsed, null, indent));
      }
    } catch (e: unknown) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Invalid JSON syntax.");
    }
  };

  useEffect(() => {
    runAction("format");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => runAction("format")}
            className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            Validate & Format
          </button>
          <button
            type="button"
            onClick={() => runAction("minify")}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-xs font-semibold text-[#101C35] cursor-pointer"
          >
            Minify
          </button>
          <button
            type="button"
            onClick={() => runAction("sort")}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-xs font-semibold text-[#101C35] cursor-pointer"
          >
            Sort Keys A–Z
          </button>
        </div>

        <label className="text-xs font-medium text-slate-600 flex items-center gap-2">
          <span>Indent:</span>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="rounded-md border border-slate-300 px-2 py-1 text-xs text-[#101C35]"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
        </label>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs">{error}</span>
        </div>
      ) : (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
          <span>Valid JSON syntax</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Raw JSON Input</label>
          <textarea
            rows={12}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-3.5 font-mono text-xs text-[#101C35] focus:border-[#2563EB] focus:outline-none"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-600">Formatted Output</label>
            <div className="flex items-center gap-2">
              <CopyButton text={output} />
              <DownloadTextButton filename="formatted.json" content={output} mime="application/json" />
            </div>
          </div>
          <textarea
            rows={12}
            readOnly
            value={output}
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 font-mono text-xs text-[#101C35] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

/* 8. MARKDOWN EDITOR & PREVIEW */
export function MarkdownEditorTool() {
  const [markdown, setMarkdown] = useState(
    `# InfoLinky Launch Brief\n\nWrite clean **Markdown** on the left and inspect sanitized HTML on the right.\n\n## Core Workflow\n- Browser utilities execute locally with zero server round-trips.\n- AI tools run securely through the backend API.\n\n\`\`\`json\n{\n  "status": "ready",\n  "license": "MIT"\n}\n\`\`\``
  );

  const safeHtml = useMemo(() => {
    const raw = marked.parse(markdown, { async: false }) as string;
    return DOMPurify.sanitize(raw, {
      FORBID_TAGS: ["style", "form", "input", "textarea", "select", "iframe", "object", "embed", "svg"],
      FORBID_ATTR: ["style", "onerror", "onload", "onclick"],
      ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto):|[^a-z]|[a-z+.-]+(?:[^a-z+.-:]|$))/i,
    });
  }, [markdown]);

  const insertSnippet = (snippet: string) => {
    setMarkdown((prev) => `${prev}\n${snippet}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "H2 Heading", snippet: "## Section Heading" },
            { label: "Bold", snippet: "**important phrase**" },
            { label: "Bullet List", snippet: "- List item one\n- List item two" },
            { label: "Link", snippet: "[InfoLinky](https://infolinky.github.io/)" },
            { label: "Code Block", snippet: "```\ncode here\n```" },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => insertSnippet(b.snippet)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-xs font-semibold text-[#101C35] cursor-pointer"
            >
              + {b.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CopyButton text={safeHtml} label="Copy HTML" />
          <DownloadTextButton filename="document.md" content={markdown} label="Export .md" mime="text/markdown" />
          <DownloadTextButton filename="document.html" content={safeHtml} label="Export .html" mime="text/html" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea
          rows={14}
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          aria-label="Markdown editor input"
          className="w-full rounded-xl border border-slate-300 p-4 font-mono text-xs leading-relaxed text-[#101C35] focus:border-[#2563EB] focus:outline-none"
        />
        <div
          aria-label="Rendered HTML preview"
          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 overflow-y-auto max-h-[380px] text-sm text-[#101C35] space-y-3 [&_h1]:text-xl [&_h1]:font-bold [&_h2]:text-lg [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_pre]:bg-slate-900 [&_pre]:text-slate-100 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:text-xs [&_a]:text-[#2563EB] [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: safeHtml }}
        />
      </div>
    </div>
  );
}

/* 9. CRYPTOGRAPHIC PASSWORD GENERATOR */
export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(true);
  const [passwords, setPasswords] = useState<string[]>([]);

  const generateBatch = () => {
    let pool = "";
    const upper = excludeAmbiguous ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = excludeAmbiguous ? "abcdefghijkmnopqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz";
    const nums = excludeAmbiguous ? "23456789" : "0123456789";
    const syms = "!@#$%^&*-_=+?~";

    if (useUpper) pool += upper;
    if (useLower) pool += lower;
    if (useNumbers) pool += nums;
    if (useSymbols) pool += syms;
    if (!pool) pool = lower + nums;

    const list: string[] = [];
    for (let b = 0; b < 4; b++) {
      const arr = new Uint32Array(length);
      window.crypto.getRandomValues(arr);
      let pw = "";
      for (let i = 0; i < length; i++) {
        pw += pool[arr[i] % pool.length];
      }
      list.push(pw);
    }
    setPasswords(list);
  };

  useEffect(() => {
    generateBatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]);

  const poolSize = useMemo(() => {
    const upperLen = excludeAmbiguous ? 24 : 26;
    const lowerLen = excludeAmbiguous ? 25 : 26;
    const numsLen = excludeAmbiguous ? 8 : 10;
    const symsLen = 14;
    const active =
      (useUpper ? upperLen : 0) +
      (useLower ? lowerLen : 0) +
      (useNumbers ? numsLen : 0) +
      (useSymbols ? symsLen : 0);
    return active || lowerLen + numsLen;
  }, [useUpper, useLower, useNumbers, useSymbols, excludeAmbiguous]);
  const entropyBits = Math.round(length * Math.log2(poolSize));
  const strengthLabel = entropyBits >= 90 ? "Very Strong" : entropyBits >= 64 ? "Strong" : "Moderate";

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "Length", value: `${length} chars` },
          { label: "Estimated Entropy", value: `${entropyBits} bits` },
          { label: "Strength Rating", value: strengthLabel },
          { label: "Random Source", value: "Web Crypto API" },
        ]}
      />

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label htmlFor="pw-length" className="text-sm font-semibold text-[#101C35]">
            Password Length: <span className="font-mono text-[#2563EB]">{length}</span>
          </label>
          <input
            id="pw-length"
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="flex-1 max-w-md accent-[#2563EB]"
          />
          <button
            type="button"
            onClick={generateBatch}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Regenerate</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          {[
            { label: "Uppercase (A-Z)", val: useUpper, set: setUseUpper },
            { label: "Lowercase (a-z)", val: useLower, set: setUseLower },
            { label: "Numbers (0-9)", val: useNumbers, set: setUseNumbers },
            { label: "Symbols (!@#$)", val: useSymbols, set: setUseSymbols },
            { label: "Exclude Ambiguous (0/O, 1/l)", val: excludeAmbiguous, set: setExcludeAmbiguous },
          ].map((opt) => (
            <label key={opt.label} className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={opt.val}
                onChange={(e) => opt.set(e.target.checked)}
                className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {passwords.map((pw, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <code className="font-mono text-sm text-[#101C35] break-all">{pw}</code>
            <CopyButton text={pw} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 10. QR CODE GENERATOR */
export function QrCodeGeneratorTool() {
  const [mode, setMode] = useState<"url" | "wifi" | "email">("url");
  const [content, setContent] = useState("https://infolinky.github.io/");
  const [wifiSsid, setWifiSsid] = useState("StudioGuest");
  const [wifiPass, setWifiPass] = useState("");
  const [emailAddr, setEmailAddr] = useState("aliraza.kgm@gmail.com");
  const [fgColor, setFgColor] = useState("#101C35");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [pngUrl, setPngUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [error, setError] = useState("");

  const payload = useMemo(() => {
    if (mode === "wifi") return `WIFI:T:WPA;S:${wifiSsid};P:${wifiPass};;`;
    if (mode === "email") return `mailto:${emailAddr}`;
    return content;
  }, [mode, content, wifiSsid, wifiPass, emailAddr]);

  useEffect(() => {
    let cancelled = false;
    if (!payload.trim()) {
      setPngUrl("");
      setSvgMarkup("");
      return;
    }
    setError("");
    Promise.all([
      QRCode.toDataURL(payload, {
        width: 320,
        margin: 2,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: bgColor },
      }),
      QRCode.toString(payload, {
        type: "svg",
        margin: 2,
        errorCorrectionLevel: ecLevel,
        color: { dark: fgColor, light: bgColor },
      }),
    ])
      .then(([dataUrl, svg]) => {
        if (!cancelled) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Could not generate QR code.");
      });

    return () => {
      cancelled = true;
    };
  }, [payload, fgColor, bgColor, ecLevel]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(["url", "wifi", "email"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                mode === m
                  ? "bg-[#2563EB] text-white border-[#2563EB]"
                  : "bg-white text-[#101C35] border-slate-300 hover:border-[#2563EB]"
              }`}
            >
              {m === "url" ? "URL / Text" : m === "wifi" ? "Wi-Fi Network" : "Email Address"}
            </button>
          ))}
        </div>

        {mode === "url" && (
          <div>
            <label htmlFor="qr-text" className="block text-xs font-semibold text-slate-600 mb-1">
              Website URL or Plain Text
            </label>
            <input
              id="qr-text"
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#101C35]"
            />
          </div>
        )}

        {mode === "wifi" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Network Name (SSID)</label>
              <input
                type="text"
                value={wifiSsid}
                onChange={(e) => setWifiSsid(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">WPA Password</label>
              <input
                type="text"
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        )}

        {mode === "email" && (
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Recipient Email</label>
            <input
              type="email"
              value={emailAddr}
              onChange={(e) => setEmailAddr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Foreground Color</label>
            <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-10 w-full rounded border border-slate-300 cursor-pointer" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Background Color</label>
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-10 w-full rounded border border-slate-300 cursor-pointer" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Error Correction</label>
            <select
              value={ecLevel}
              onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")}
              className="w-full h-10 rounded-lg border border-slate-300 px-3 text-sm bg-white"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </div>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col items-center justify-center gap-4">
        {pngUrl ? (
          <img src={pngUrl} alt="Generated scannable QR code" className="w-56 h-56 rounded-lg border border-slate-200 bg-white p-2" />
        ) : (
          <div className="w-56 h-56 rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-500">
            Enter data to generate QR
          </div>
        )}
        <div className="flex items-center gap-2">
          <a
            href={pngUrl || "#"}
            download="infolinky-qrcode.png"
            aria-disabled={!pngUrl}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold ${
              !pngUrl ? "pointer-events-none opacity-45" : "hover:bg-[#1D4ED8]"
            }`}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>PNG</span>
          </a>
          <button
            type="button"
            disabled={!svgMarkup}
            onClick={() => triggerTextDownload("infolinky-qrcode.svg", svgMarkup, "image/svg+xml")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-[#101C35] text-xs font-semibold disabled:opacity-45 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
