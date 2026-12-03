import { useState, useMemo, useEffect } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { CopyButton, DownloadTextButton } from "./ToolShared";
import { fetchAiHealth, runAiTool } from "../lib/aiClient";

/* 17. UNIT CONVERTER */
type UnitCategory = "Length" | "Weight" | "Temperature" | "Digital Storage" | "Area" | "Speed";

const LINEAR_FACTORS: Record<Exclude<UnitCategory, "Temperature">, Record<string, number>> = {
  Length: {
    "Meters (m)": 1,
    "Kilometers (km)": 1000,
    "Centimeters (cm)": 0.01,
    "Millimeters (mm)": 0.001,
    "Miles (mi)": 1609.344,
    "Yards (yd)": 0.9144,
    "Feet (ft)": 0.3048,
    "Inches (in)": 0.0254,
  },
  Weight: {
    "Kilograms (kg)": 1,
    "Grams (g)": 0.001,
    "Milligrams (mg)": 0.000001,
    "Pounds (lb)": 0.45359237,
    "Ounces (oz)": 0.028349523125,
    "Metric Tons (t)": 1000,
  },
  "Digital Storage": {
    "Bytes (B)": 1,
    "Kilobytes (KB - 1000)": 1000,
    "Kibibytes (KiB - 1024)": 1024,
    "Megabytes (MB)": 1_000_000,
    "Mebibytes (MiB)": 1_048_576,
    "Gigabytes (GB)": 1_000_000_000,
    "Terabytes (TB)": 1_000_000_000_000,
  },
  Area: {
    "Square Meters (m²)": 1,
    "Square Kilometers (km²)": 1_000_000,
    "Hectares (ha)": 10_000,
    "Acres (ac)": 4046.8564224,
    "Square Feet (ft²)": 0.09290304,
  },
  Speed: {
    "Meters/sec (m/s)": 1,
    "Kilometers/hr (km/h)": 1 / 3.6,
    "Miles/hr (mph)": 0.44704,
    "Knots (kn)": 0.514444,
  },
};

export function UnitConverterTool() {
  const [category, setCategory] = useState<UnitCategory>("Length");
  const [valueStr, setValueStr] = useState("10");
  const [fromUnit, setFromUnit] = useState("Kilometers (km)");
  const [toUnit, setToUnit] = useState("Miles (mi)");

  const unitOptions = useMemo(() => {
    if (category === "Temperature") return ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"];
    return Object.keys(LINEAR_FACTORS[category]);
  }, [category]);

  const handleCategoryChange = (next: UnitCategory) => {
    setCategory(next);
    const opts = next === "Temperature" ? ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"] : Object.keys(LINEAR_FACTORS[next]);
    setFromUnit(opts[0]);
    setToUnit(opts[1] || opts[0]);
  };

  const converted = useMemo(() => {
    const val = Number(valueStr);
    if (Number.isNaN(val)) return "Invalid number";

    if (category === "Temperature") {
      let celsius = val;
      if (fromUnit.includes("Fahrenheit")) celsius = (val - 32) * (5 / 9);
      if (fromUnit.includes("Kelvin")) celsius = val - 273.15;

      let out = celsius;
      if (toUnit.includes("Fahrenheit")) out = celsius * (9 / 5) + 32;
      if (toUnit.includes("Kelvin")) out = celsius + 273.15;
      return Number(out.toFixed(6)).toString();
    }

    const table = LINEAR_FACTORS[category];
    const base = val * (table[fromUnit] || 1);
    const out = base / (table[toUnit] || 1);
    return Number(out.toFixed(6)).toString();
  }, [category, valueStr, fromUnit, toUnit]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(["Length", "Weight", "Temperature", "Digital Storage", "Area", "Speed"] as UnitCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
              category === cat ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white text-[#101C35] border-slate-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Value</label>
          <input
            type="number"
            value={valueStr}
            onChange={(e) => setValueStr(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">From</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500">Converted Result</p>
          <p className="text-2xl font-bold text-[#101C35] font-mono tabular-nums mt-0.5">
            {converted} <span className="text-sm font-normal text-slate-500">{toUnit}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setValueStr("10")}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
          >
            Reset
          </button>
          <CopyButton text={converted} />
        </div>
      </div>
    </div>
  );
}

/* 18. PERCENTAGE CALCULATOR */
export function PercentageCalculatorTool() {
  const [p1, setP1] = useState("15");
  const [v1, setV1] = useState("240");

  const [part, setPart] = useState("45");
  const [whole, setWhole] = useState("180");

  const [fromVal, setFromVal] = useState("120");
  const [toVal, setToVal] = useState("168");

  const [cost, setCost] = useState("40");
  const [sell, setSell] = useState("100");

  const r1 = ((Number(p1) || 0) / 100) * (Number(v1) || 0);
  const r2 = Number(whole) ? ((Number(part) || 0) / Number(whole)) * 100 : 0;
  const r3 = Number(fromVal) ? (((Number(toVal) || 0) - Number(fromVal)) / Math.abs(Number(fromVal))) * 100 : 0;
  const margin = Number(sell) ? (((Number(sell) || 0) - (Number(cost) || 0)) / Number(sell)) * 100 : 0;
  const markup = Number(cost) ? (((Number(sell) || 0) - (Number(cost) || 0)) / Number(cost)) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#101C35]">1. What is X% of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <input type="number" value={p1} onChange={(e) => setP1(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
          <span>% of</span>
          <input type="number" value={v1} onChange={(e) => setV1(e.target.value)} className="w-28 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="font-mono tabular-nums text-lg font-bold text-[#2563EB]">{r1.toFixed(2)}</span>
          <CopyButton text={r1.toFixed(2)} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#101C35]">2. X is what % of Y?</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <input type="number" value={part} onChange={(e) => setPart(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
          <span>out of</span>
          <input type="number" value={whole} onChange={(e) => setWhole(e.target.value)} className="w-28 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="font-mono tabular-nums text-lg font-bold text-[#2563EB]">{r2.toFixed(2)}%</span>
          <CopyButton text={`${r2.toFixed(2)}%`} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#101C35]">3. Percentage Increase / Decrease</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span>From</span>
          <input type="number" value={fromVal} onChange={(e) => setFromVal(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
          <span>to</span>
          <input type="number" value={toVal} onChange={(e) => setToVal(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className={`font-mono tabular-nums text-lg font-bold ${r3 >= 0 ? "text-[#059669]" : "text-red-600"}`}>
            {r3 >= 0 ? "+" : ""}
            {r3.toFixed(2)}%
          </span>
          <CopyButton text={`${r3.toFixed(2)}%`} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#101C35]">4. Business Margin & Markup</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span>Cost</span>
          <input type="number" value={cost} onChange={(e) => setCost(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
          <span>Sell</span>
          <input type="number" value={sell} onChange={(e) => setSell(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-1.5 font-mono" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-mono tabular-nums">
          <span>Margin: <strong className="text-[#101C35] text-sm">{margin.toFixed(1)}%</strong></span>
          <span>Markup: <strong className="text-[#2563EB] text-sm">{markup.toFixed(1)}%</strong></span>
        </div>
      </div>
    </div>
  );
}

/* 19. BUSINESS NAME GENERATOR */
const NAME_BANKS: Record<string, { prefixes: string[]; suffixes: string[]; descriptors: string[] }> = {
  "Modern Tech": {
    prefixes: ["Nova", "Verge", "Sync", "Pulse", "Strata", "Kinetix", "Clarity", "Vector"],
    suffixes: ["ly", "ify", "stack", "flow", "base", "grid", "forge", "hub"],
    descriptors: ["Labs", "Systems", "Cloud", "Works"],
  },
  Editorial: {
    prefixes: ["Press", "Folio", "Beacon", "Ledger", "Atlas", "North", "Brief", "Anchor"],
    suffixes: ["line", "mark", "desk", "post", "craft", "wise", "leaf", "bridge"],
    descriptors: ["Media", "Journal", "Group", "Studio"],
  },
  Consulting: {
    prefixes: ["Summit", "Apex", "Meridian", "Harbor", "Crest", "Bespoke", "Keystone", "Vantage"],
    suffixes: ["point", "scale", "path", "crest", "align", "core", "link", "scope"],
    descriptors: ["Partners", "Advisory", "Associates", "Solutions"],
  },
};

export function BusinessNameGeneratorTool() {
  const [seed, setSeed] = useState("link");
  const [style, setStyle] = useState<"Modern Tech" | "Editorial" | "Consulting">("Modern Tech");
  const [salt, setSalt] = useState(0);

  const generated = useMemo(() => {
    const cleanSeed = seed.trim().replace(/[^a-zA-Z0-9]/g, "") || "Brand";
    const capSeed = cleanSeed.charAt(0).toUpperCase() + cleanSeed.slice(1).toLowerCase();
    const bank = NAME_BANKS[style];

    const list: Array<{ name: string; domainHint: string }> = [];
    for (let i = 0; i < 12; i++) {
      const p = bank.prefixes[(i + salt) % bank.prefixes.length];
      const s = bank.suffixes[(i * 3 + salt) % bank.suffixes.length];
      const d = bank.descriptors[(i + salt) % bank.descriptors.length];

      let name = "";
      if (i % 3 === 0) name = `${capSeed}${s}`;
      else if (i % 3 === 1) name = `${p}${capSeed}`;
      else name = `${p} ${capSeed} ${d}`;

      const domainSlug = name.toLowerCase().replace(/\s+/g, "");
      list.push({ name, domainHint: `${domainSlug}.com / ${domainSlug}.io` });
    }
    return list;
  }, [seed, style, salt]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Core Keyword / Niche</label>
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="e.g. cloud, craft, metric"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Brand Style</label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value as "Modern Tech" | "Editorial" | "Consulting")}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="Modern Tech">Modern Tech / SaaS</option>
            <option value="Editorial">Editorial / Publishing</option>
            <option value="Consulting">Consulting / Agency</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => setSalt((s) => s + 1)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Shuffle Combinations</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {generated.map((item) => (
          <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold text-[#101C35] truncate">{item.name}</p>
              <p className="text-xs text-slate-500 font-mono truncate">{item.domainHint}</p>
            </div>
            <CopyButton text={item.name} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 20. META TITLE & DESCRIPTION HELPER */
export function MetaTagHelperTool() {
  const [title, setTitle] = useState("InfoLinky – Digital Marketplace, Free Browser Tools & AI Utilities");
  const [description, setDescription] = useState(
    "Explore 27 free browser-native tools, server-backed AI assistants, curated software reviews, and digital resources on InfoLinky."
  );
  const [url, setUrl] = useState("https://infolinky.github.io/");

  const titleOk = title.length >= 30 && title.length <= 60;
  const descOk = description.length >= 120 && description.length <= 160;

  const htmlSnippet = `<title>${title}</title>\n<meta name="description" content="${description}" />\n<link rel="canonical" href="${url}" />\n<meta property="og:type" content="website" />\n<meta property="og:title" content="${title}" />\n<meta property="og:description" content="${description}" />\n<meta property="og:url" content="${url}" />\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${title}" />\n<meta name="twitter:description" content="${description}" />`;

  return (
    <div className="space-y-5">
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <label htmlFor="meta-title" className="text-[#101C35]">Meta Title (Recommended: 30–60 chars)</label>
            <span className={`font-mono tabular-nums ${titleOk ? "text-[#059669]" : "text-amber-600"}`}>
              {title.length} chars
            </span>
          </div>
          <input
            id="meta-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <label htmlFor="meta-desc" className="text-[#101C35]">Meta Description (Recommended: 120–160 chars)</label>
            <span className={`font-mono tabular-nums ${descOk ? "text-[#059669]" : "text-amber-600"}`}>
              {description.length} chars
            </span>
          </div>
          <textarea
            id="meta-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <label htmlFor="meta-url" className="block text-xs font-semibold text-[#101C35] mb-1">Canonical URL</label>
          <input
            id="meta-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono"
          />
        </div>
      </div>

      {/* SERP Preview */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-medium text-slate-400 mb-3">Search Engine Snippet Preview</p>
        <div className="max-w-xl space-y-1">
          <p className="text-xs text-slate-600 truncate">{url}</p>
          <p className="text-lg font-medium text-[#1a0dab] leading-snug line-clamp-1">{title || "Page Title"}</p>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{description || "Meta description preview..."}</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-[#101C35]">Generated HTML Meta & OpenGraph Tags</h3>
          <CopyButton text={htmlSnippet} label="Copy HTML" />
        </div>
        <pre className="overflow-x-auto text-xs font-mono text-slate-700 leading-relaxed">{htmlSnippet}</pre>
      </div>
    </div>
  );
}

/* 21. BLOG TOPIC & KEYWORD IDEA GENERATOR */
interface TopicIdea {
  intent: "Informational" | "How-To" | "Comparison" | "Checklist";
  title: string;
  keyword: string;
}

export function BlogKeywordGeneratorTool() {
  const [niche, setNiche] = useState("AI productivity tools");
  const [audience, setAudience] = useState("freelance writers");
  const [aiAvailable, setAiAvailable] = useState(false);
  const [aiIdeas, setAiIdeas] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    fetchAiHealth().then((h) => setAiAvailable(h.aiConfigured));
  }, []);

  const ideas: TopicIdea[] = useMemo(() => {
    const t = niche.trim() || "digital marketing";
    const a = audience.trim() || "small businesses";
    const year = new Date().getFullYear();

    return [
      { intent: "Informational", title: `What Are ${t}? A Practical Overview for ${a}`, keyword: `${t} guide for ${a}` },
      { intent: "How-To", title: `How ${a} Can Build a Daily Workflow Around ${t}`, keyword: `how to use ${t} for ${a}` },
      { intent: "Comparison", title: `Free vs. Paid ${t}: Which Tier Actually Pays Off in ${year}?`, keyword: `free vs paid ${t}` },
      { intent: "Checklist", title: `The Pre-Launch Checklist for Choosing ${t}`, keyword: `${t} evaluation checklist` },
      { intent: "Informational", title: `7 Common Mistakes ${a} Make When Adopting ${t}`, keyword: `${t} mistakes ${a}` },
      { intent: "Comparison", title: `Browser-Native vs. Cloud ${t}: Privacy, Speed & Cost Breakdown`, keyword: `local vs cloud ${t}` },
      { intent: "How-To", title: `Step-by-Step Guide to Measuring ROI From ${t}`, keyword: `measure roi ${t}` },
      { intent: "Checklist", title: `Security & Data Privacy Questions to Ask Before Buying ${t}`, keyword: `${t} security checklist` },
      { intent: "Informational", title: `Essential ${t} Stack for Lean Solo Founders in ${year}`, keyword: `best ${t} stack solo founders` },
      { intent: "How-To", title: `How to Automate Repetitive Tasks Using ${t}`, keyword: `automate workflow ${t}` },
    ];
  }, [niche, audience]);

  const csvContent = [
    "Intent,Title,Target Long-Tail Keyword",
    ...ideas.map((i) => `"${i.intent}","${i.title.replace(/"/g, '""')}","${i.keyword.replace(/"/g, '""')}"`),
  ].join("\n");

  const runAiExpansion = async () => {
    setAiError("");
    setAiLoading(true);
    try {
      const res = await runAiTool({
        toolId: "blog-ideas-ai",
        prompt: `Topic/Niche: ${niche}\nTarget Audience: ${audience}\nGenerate 8 fresh, non-generic article ideas with search intent and brief 2-bullet outlines.`,
      });
      setAiIdeas(res.output);
    } catch (e: unknown) {
      setAiError(e instanceof Error ? e.message : "AI expansion failed.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Core Topic / Niche</label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Target Audience</label>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">Generated {ideas.length} structured title & long-tail angles locally</p>
        <div className="flex items-center gap-2">
          <DownloadTextButton filename="blog-keyword-ideas.csv" content={csvContent} label="Export CSV" mime="text/csv" />
          <button
            type="button"
            disabled={!aiAvailable || aiLoading}
            onClick={runAiExpansion}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{aiLoading ? "Generating..." : aiAvailable ? "AI Deep Expansion" : "AI Mode (Backend Off)"}</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs text-slate-600">
            <tr>
              <th className="py-2.5 px-4 font-semibold">Intent</th>
              <th className="py-2.5 px-4 font-semibold">Article Title</th>
              <th className="py-2.5 px-4 font-semibold">Long-Tail Keyword</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ideas.map((idea, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="py-2.5 px-4 text-xs font-medium text-slate-500 whitespace-nowrap">{idea.intent}</td>
                <td className="py-2.5 px-4 font-medium text-[#101C35]">{idea.title}</td>
                <td className="py-2.5 px-4 font-mono text-xs text-[#2563EB]">{idea.keyword}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {aiError && <p className="text-xs text-red-600">{aiError}</p>}
      {aiIdeas && (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#101C35]">AI Keyword & Outline Expansion</h3>
            <CopyButton text={aiIdeas} />
          </div>
          <pre className="whitespace-pre-wrap text-sm text-slate-800 font-sans leading-relaxed">{aiIdeas}</pre>
        </div>
      )}
    </div>
  );
}
