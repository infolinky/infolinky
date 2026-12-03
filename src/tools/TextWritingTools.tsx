import { useState, useMemo, useEffect } from "react";
import { Play, Pause, Square, RotateCcw, Sparkles, AlertCircle } from "lucide-react";
import { CopyButton, DownloadTextButton, MetricStrip } from "./ToolShared";
import { fetchAiHealth, runAiTool } from "../lib/aiClient";

/* 1. WORD COUNTER */
export function WordCounterTool() {
  const [text, setText] = useState(
    "InfoLinky helps creators, freelancers, and digital teams ship higher-quality content faster. Paste any article or draft here to inspect exact word count, sentence structure, and keyword density."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0) : [];
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0) : [];
    const cleanWords = words.map((w) => w.toLowerCase().replace(/[^a-z0-9'-]/g, "")).filter((w) => w.length > 2);
    const uniqueWords = new Set(cleanWords);

    const freq = new Map<string, number>();
    const stopWords = new Set(["the", "and", "for", "are", "but", "not", "you", "all", "can", "had", "her", "was", "one", "our", "out", "has", "his", "that", "this", "with", "from", "they", "have", "will"]);
    cleanWords.forEach((w) => {
      if (!stopWords.has(w)) freq.set(w, (freq.get(w) || 0) + 1);
    });
    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const avgWordLen = words.length > 0 ? (words.join("").length / words.length).toFixed(1) : "0.0";
    const readMinutes = Math.max(words.length > 0 ? 1 : 0, Math.ceil(words.length / 220));

    return {
      wordCount: words.length,
      charCount: text.length,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      uniqueCount: uniqueWords.size,
      avgWordLen,
      readMinutes,
      topKeywords,
    };
  }, [text]);

  const reportText = `Word Count Report\nWords: ${stats.wordCount}\nCharacters: ${stats.charCount}\nSentences: ${stats.sentenceCount}\nParagraphs: ${stats.paragraphCount}\nUnique Words: ${stats.uniqueCount}\nEstimated Read Time: ${stats.readMinutes} min`;

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "Words", value: stats.wordCount },
          { label: "Sentences", value: stats.sentenceCount },
          { label: "Paragraphs", value: stats.paragraphCount },
          { label: "Unique Words", value: stats.uniqueCount },
        ]}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="word-counter-input" className="text-sm font-semibold text-[#101C35]">
            Your Text
          </label>
          <div className="flex items-center gap-2">
            <CopyButton text={text} label="Copy Text" />
            <DownloadTextButton filename="word-count-report.txt" content={reportText} label="Export Report" />
            <button
              type="button"
              onClick={() => setText("")}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="word-counter-input"
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your content here..."
          className="w-full rounded-xl border border-slate-300 p-4 text-sm leading-relaxed text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-[#101C35] mb-2">Additional Metrics</h3>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Total Characters</dt>
              <dd className="font-mono tabular-nums font-medium">{stats.charCount}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Average Word Length</dt>
              <dd className="font-mono tabular-nums font-medium">{stats.avgWordLen} chars</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Estimated Reading Time (220 WPM)</dt>
              <dd className="font-mono tabular-nums font-medium">{stats.readMinutes} min</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-[#101C35] mb-2">Top Recurring Terms</h3>
          {stats.topKeywords.length === 0 ? (
            <p className="text-sm text-slate-500">Add a few sentences to analyze keyword frequency.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2 text-sm">
              {stats.topKeywords.map(([word, count]) => (
                <div key={word} className="flex items-center justify-between border-b border-slate-100 pb-1">
                  <span className="text-slate-700 truncate">{word}</span>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#2563EB]">{count}×</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 2. CHARACTER COUNTER */
export function CharacterCounterTool() {
  const [text, setText] = useState("Build faster with InfoLinky: 27 browser utilities, verified software reviews, and server-secured AI tools.");

  const withSpaces = text.length;
  const withoutSpaces = text.replace(/\s/g, "").length;
  const bytes = new TextEncoder().encode(text).length;
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0;

  const limits = [
    { name: "SEO Meta Title", max: 60 },
    { name: "SEO Meta Description", max: 160 },
    { name: "X / Twitter Post", max: 280 },
    { name: "LinkedIn Summary Preview", max: 300 },
  ];

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "With Spaces", value: withSpaces },
          { label: "Without Spaces", value: withoutSpaces },
          { label: "UTF-8 Bytes", value: bytes },
          { label: "Lines", value: lines },
        ]}
      />

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="char-counter-input" className="text-sm font-semibold text-[#101C35]">
            Input Copy
          </label>
          <div className="flex items-center gap-2">
            <CopyButton text={text} />
            <button
              type="button"
              onClick={() => setText("")}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="char-counter-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type headlines, meta descriptions, or social copy..."
          className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
      </div>

      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <h3 className="text-sm font-semibold text-[#101C35]">Platform & SEO Limit Check</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {limits.map((lim) => {
            const pct = Math.min(100, Math.round((withSpaces / lim.max) * 100));
            const over = withSpaces > lim.max;
            return (
              <div key={lim.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700">{lim.name}</span>
                  <span className={`font-mono tabular-nums font-semibold ${over ? "text-red-600" : "text-[#059669]"}`}>
                    {withSpaces} / {lim.max} {over ? "(Over)" : "(OK)"}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full transition-all ${over ? "bg-red-500" : "bg-[#2563EB]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 3. TEXT CASE CONVERTER */
export function TextCaseConverterTool() {
  const [text, setText] = useState("build a modern digital business platform with clean typography");

  const smallWords = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "per", "the", "to", "vs"]);

  const convert = (mode: string) => {
    if (!text) return;
    switch (mode) {
      case "upper":
        setText(text.toUpperCase());
        break;
      case "lower":
        setText(text.toLowerCase());
        break;
      case "sentence":
        setText(
          text
            .toLowerCase()
            .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase())
        );
        break;
      case "title": {
        const words = text.toLowerCase().split(/\s+/);
        setText(
          words
            .map((w, idx) =>
              idx === 0 || idx === words.length - 1 || !smallWords.has(w)
                ? w.charAt(0).toUpperCase() + w.slice(1)
                : w
            )
            .join(" ")
        );
        break;
      }
      case "camel": {
        const parts = text.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
        setText(parts.map((p, i) => (i === 0 ? p : p.charAt(0).toUpperCase() + p.slice(1))).join(""));
        break;
      }
      case "pascal": {
        const parts = text.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
        setText(parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(""));
        break;
      }
      case "snake":
        setText(text.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join("_"));
        break;
      case "kebab":
        setText(text.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join("-"));
        break;
      case "alternating":
        setText(
          text
            .split("")
            .map((ch, idx) => (idx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
            .join("")
        );
        break;
    }
  };

  const buttons = [
    { id: "title", label: "Title Case" },
    { id: "sentence", label: "Sentence case" },
    { id: "upper", label: "UPPERCASE" },
    { id: "lower", label: "lowercase" },
    { id: "camel", label: "camelCase" },
    { id: "pascal", label: "PascalCase" },
    { id: "snake", label: "snake_case" },
    { id: "kebab", label: "kebab-case" },
    { id: "alternating", label: "aLtErNaTiNg" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {buttons.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => convert(b.id)}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] hover:bg-[#2563EB]/5 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer whitespace-nowrap"
          >
            {b.label}
          </button>
        ))}
      </div>

      <textarea
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to transform..."
        className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500 font-mono tabular-nums">{text.length} characters</span>
        <div className="flex items-center gap-2">
          <CopyButton text={text} label="Copy Converted" />
          <DownloadTextButton filename="converted-text.txt" content={text} />
        </div>
      </div>
    </div>
  );
}

/* 4. TEXT FORMATTER */
export function TextFormatterTool() {
  const [text, setText] = useState(
    "  First line   with extra   spaces  \n\nSecond line\nFirst line with extra spaces\n<p>Sample HTML paragraph</p>\nThird line   "
  );

  const actions = [
    {
      label: "Trim & Collapse Spaces",
      fn: () =>
        setText(
          text
            .split("\n")
            .map((l) => l.trim().replace(/[ \t]{2,}/g, " "))
            .join("\n")
        ),
    },
    {
      label: "Remove Blank Lines",
      fn: () =>
        setText(
          text
            .split("\n")
            .filter((l) => l.trim().length > 0)
            .join("\n")
        ),
    },
    {
      label: "Remove Line Breaks",
      fn: () => setText(text.replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim()),
    },
    {
      label: "Deduplicate Lines",
      fn: () => {
        const seen = new Set<string>();
        const out = text.split("\n").filter((line) => {
          const key = line.trim();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        setText(out.join("\n"));
      },
    },
    {
      label: "Sort Lines A–Z",
      fn: () => setText(text.split("\n").sort((a, b) => a.localeCompare(b)).join("\n")),
    },
    {
      label: "Add Line Numbers",
      fn: () =>
        setText(
          text
            .split("\n")
            .map((l, i) => `${i + 1}. ${l}`)
            .join("\n")
        ),
    },
    {
      label: "Strip HTML Tags",
      fn: () => setText(text.replace(/<[^>]*>/g, "")),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            onClick={a.fn}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] hover:text-[#2563EB] text-xs font-semibold text-[#101C35] transition-colors cursor-pointer"
          >
            {a.label}
          </button>
        ))}
      </div>
      <textarea
        rows={9}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-xl border border-slate-300 p-4 font-mono text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
      />
      <div className="flex justify-end gap-2">
        <CopyButton text={text} />
        <DownloadTextButton filename="formatted-text.txt" content={text} />
      </div>
    </div>
  );
}

/* 5. GRAMMAR & STYLE CHECKER */
interface GrammarIssue {
  category: string;
  excerpt: string;
  suggestion: string;
}

export function GrammarCheckerTool() {
  const [text, setText] = useState(
    "This is a sample draft with with a repeated word. Their are also some common phrasing issues that was written quickly  with double spacing. i forgot to capitalize this sentence."
  );
  const [aiAvailable, setAiAvailable] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const [aiError, setAiError] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetchAiHealth().then((h) => setAiAvailable(h.aiConfigured));
  }, []);

  const analysis = useMemo(() => {
    const issues: GrammarIssue[] = [];

    // 1. Repeated consecutive words
    const repMatches = text.matchAll(/\b([a-zA-Z]+)\s+\1\b/gi);
    for (const m of repMatches) {
      issues.push({
        category: "Repeated Word",
        excerpt: `"${m[0]}"`,
        suggestion: `Remove the duplicate "${m[1]}".`,
      });
    }

    // 2. Double spacing
    if (/[^\n] {2,}[^\n]/.test(text)) {
      issues.push({
        category: "Spacing",
        excerpt: "Multiple consecutive spaces detected",
        suggestion: "Collapse double spaces into a single space for clean formatting.",
      });
    }

    // 3. Lowercase sentence start or standalone lowercase 'i'
    const capMatches = text.matchAll(/(?:^|[.!?]\s+)([a-z])/g);
    for (const m of capMatches) {
      issues.push({
        category: "Capitalization",
        excerpt: `Sentence starts with "${m[1]}"`,
        suggestion: `Capitalize "${m[1].toUpperCase()}" at the start of the sentence.`,
      });
    }
    if (/\bi\b/.test(text)) {
      issues.push({
        category: "Capitalization",
        excerpt: 'Lowercase pronoun "i"',
        suggestion: 'Capitalize standalone "I".',
      });
    }

    // 4. Common confusions
    const confusionRules: Array<{ regex: RegExp; tip: string }> = [
      { regex: /\btheir\s+(is|are|was|were)\b/gi, tip: 'Use "there" instead of "their" before is/are/was/were.' },
      { regex: /\byour\s+(welcome|going|right|wrong)\b/gi, tip: 'Verify whether "you\'re" (you are) is intended instead of "your".' },
      { regex: /\bits\s+(a|the|important|clear|easy)\b/gi, tip: 'Verify whether "it\'s" (it is) is intended instead of possessive "its".' },
      { regex: /\bshould\s+of\b|\bcould\s+of\b|\bwould\s+of\b/gi, tip: 'Replace "... of" with "... have" (e.g., "should have").' },
      { regex: /\b(was|were|is|are|been)\s+\w+ed\s+by\b/gi, tip: "Possible passive voice construction; consider active voice for stronger clarity." },
    ];
    confusionRules.forEach((rule) => {
      for (const m of text.matchAll(rule.regex)) {
        issues.push({ category: "Grammar / Usage", excerpt: `"${m[0]}"`, suggestion: rule.tip });
      }
    });

    // Flesch-Kincaid Readability Estimate
    const words = text.trim().split(/\s+/).filter(Boolean);
    const sentences = text.trim().split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const syllables = words.reduce((acc, w) => {
      const cleaned = w.toLowerCase().replace(/[^a-z]/g, "");
      if (!cleaned) return acc;
      const groups = cleaned.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").match(/[aeiouy]{1,2}/g);
      return acc + Math.max(1, groups ? groups.length : 1);
    }, 0);

    const wCount = Math.max(1, words.length);
    const sCount = Math.max(1, sentences.length);
    const readingEase = Math.max(
      0,
      Math.min(100, Math.round(206.835 - 1.015 * (wCount / sCount) - 84.6 * (syllables / wCount)))
    );

    return { issues, readingEase, wordCount: words.length };
  }, [text]);

  const applyQuickCleanup = () => {
    let fixed = text.replace(/\b([a-zA-Z]+)\s+\1\b/gi, "$1");
    fixed = fixed.replace(/ {2,}/g, " ");
    fixed = fixed.replace(/\bi\b/g, "I");
    fixed = fixed.replace(/(^|[.!?]\s+)([a-z])/g, (_, p1: string, p2: string) => p1 + p2.toUpperCase());
    setText(fixed);
  };

  const handleDeepAiCheck = async () => {
    setAiError("");
    setAiResult("");
    setAiLoading(true);
    try {
      const res = await runAiTool({ toolId: "grammar-ai", prompt: text });
      setAiResult(res.output);
    } catch (e: unknown) {
      setAiError(e instanceof Error ? e.message : "AI proofread failed.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "Local Issues Found", value: analysis.issues.length },
          { label: "Flesch Reading Ease", value: `${analysis.readingEase}/100` },
          { label: "Word Count", value: analysis.wordCount },
          { label: "Engine Mode", value: aiAvailable ? "Rules + AI" : "Browser Rules" },
        ]}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label htmlFor="grammar-input" className="text-sm font-semibold text-[#101C35]">
            Draft to Check
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={applyQuickCleanup}
              className="px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
            >
              Auto-Fix Spacing & Repeats
            </button>
            <button
              type="button"
              onClick={handleDeepAiCheck}
              disabled={!aiAvailable || aiLoading || text.trim().length < 5}
              title={aiAvailable ? "Run server Gemini AI proofread" : "Requires server GEMINI_API_KEY"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{aiLoading ? "Checking..." : aiAvailable ? "Run Deep AI Proofread" : "AI Proofread (Backend Off)"}</span>
            </button>
            <CopyButton text={text} />
          </div>
        </div>
        <textarea
          id="grammar-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-[#101C35] mb-3">Local Rule-Based Diagnostics</h3>
        {analysis.issues.length === 0 ? (
          <p className="text-sm text-[#059669] font-medium">
            No deterministic spacing, repetition, capitalization, or common homophone issues detected.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {analysis.issues.map((item, idx) => (
              <li key={idx} className="py-2.5 text-sm">
                <span className="font-semibold text-[#101C35]">{item.category}:</span>{" "}
                <span className="font-mono text-xs text-slate-600">{item.excerpt}</span> —{" "}
                <span className="text-slate-700">{item.suggestion}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {aiError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{aiError}</span>
        </div>
      )}

      {aiResult && (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#101C35]">Deep AI Proofread Output</h3>
            <CopyButton text={aiResult} />
          </div>
          <pre className="whitespace-pre-wrap text-sm text-slate-800 font-sans leading-relaxed">{aiResult}</pre>
        </div>
      )}
    </div>
  );
}

/* 6. TEXT SUMMARIZER */
export function TextSummarizerTool() {
  const [text, setText] = useState(
    "Static websites hosted on GitHub Pages deliver near-zero hosting costs, strong uptime, and fast global content delivery. However, purely static frontends cannot safeguard secret API keys or process authenticated payments directly in the browser. Separating client-side utilities from a small rate-limited backend server solves both problems cleanly. Browser tools such as JSON formatting, image compression, and PDF merging execute locally on the user device with complete privacy. Meanwhile, AI writing and chat features route through a server proxy where keys remain protected."
  );
  const [sentenceCount, setSentenceCount] = useState(2);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    fetchAiHealth().then((h) => setAiAvailable(h.aiConfigured));
  }, []);

  // Deterministic frequency-based extractive summarizer
  const localSummary = useMemo(() => {
    const sentences = text
      .trim()
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 10);

    if (sentences.length <= sentenceCount) return sentences.join(" ");

    const stop = new Set(["the", "and", "that", "with", "from", "this", "for", "are", "was", "have", "can", "into", "where", "both"]);
    const wordFreq = new Map<string, number>();
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stop.has(w))
      .forEach((w) => wordFreq.set(w, (wordFreq.get(w) || 0) + 1));

    const scored = sentences.map((sentence, index) => {
      const words = sentence.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
      const score = words.reduce((sum, w) => sum + (wordFreq.get(w) || 0), 0) / Math.max(1, words.length);
      return { sentence, index, score: score + (index === 0 ? 0.5 : 0) };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, sentenceCount)
      .sort((a, b) => a.index - b.index)
      .map((s) => s.sentence)
      .join(" ");
  }, [text, sentenceCount]);

  const runServerAiSummary = async () => {
    setAiError("");
    setAiLoading(true);
    try {
      const res = await runAiTool({ toolId: "ai-summarizer", prompt: text });
      setAiSummary(res.output);
    } catch (e: unknown) {
      setAiError(e instanceof Error ? e.message : "AI summarization failed.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <label htmlFor="summarizer-input" className="text-sm font-semibold text-[#101C35]">
            Source Text
          </label>
          <div className="flex items-center gap-3">
            <label className="text-xs font-medium text-slate-600 flex items-center gap-2">
              <span>Local Sentences:</span>
              <select
                value={sentenceCount}
                onChange={(e) => setSentenceCount(Number(e.target.value))}
                className="rounded-md border border-slate-300 px-2 py-1 text-xs text-[#101C35]"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <textarea
          id="summarizer-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#101C35]">Local Extractive Summary (Offline Ready)</h3>
          <CopyButton text={localSummary} />
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{localSummary || "Enter at least one full sentence."}</p>
      </div>

      <div className="rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#101C35]">Server AI Abstractive Summary</h3>
            <p className="text-xs text-slate-500">
              {aiAvailable
                ? "Server Gemini API is active. Generate paraphrased executive bullets."
                : "Requires configured backend server with GEMINI_API_KEY."}
            </p>
          </div>
          <button
            type="button"
            onClick={runServerAiSummary}
            disabled={!aiAvailable || aiLoading || text.trim().length < 20}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{aiLoading ? "Summarizing..." : "Summarize with AI"}</span>
          </button>
        </div>
        {aiError && <p className="text-xs text-red-600">{aiError}</p>}
        {aiSummary && (
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <pre className="whitespace-pre-wrap text-sm text-slate-800 font-sans leading-relaxed">{aiSummary}</pre>
            <CopyButton text={aiSummary} label="Copy AI Summary" />
          </div>
        )}
      </div>
    </div>
  );
}

/* 11. READING TIME CALCULATOR */
export function ReadingTimeCalculatorTool() {
  const [text, setText] = useState("Paste a blog post, newsletter, or video script here to calculate exact reading and narration times.");
  const [customWpm, setCustomWpm] = useState(220);

  const words = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;

  const formatDuration = (minutesFloat: number) => {
    const totalSec = Math.round(minutesFloat * 60);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="space-y-5">
      <MetricStrip
        items={[
          { label: "Total Words", value: words },
          { label: `Custom (${customWpm} WPM)`, value: formatDuration(words / customWpm) },
          { label: "Slow (150 WPM)", value: formatDuration(words / 150) },
          { label: "Speaking (130 WPM)", value: formatDuration(words / 130) },
        ]}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-xl border border-slate-200 p-4">
        <label htmlFor="wpm-range" className="text-sm font-medium text-[#101C35] whitespace-nowrap shrink-0">
          Reading Speed: <span className="font-mono font-bold text-[#2563EB]">{customWpm} WPM</span>
        </label>
        <input
          id="wpm-range"
          type="range"
          min={100}
          max={400}
          step={10}
          value={customWpm}
          onChange={(e) => setCustomWpm(Number(e.target.value))}
          className="w-full accent-[#2563EB]"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="reading-time-input" className="text-xs font-semibold text-slate-600">
            Article or Script Content
          </label>
          <div className="flex items-center gap-2">
            <CopyButton text={`Words: ${words} · Estimated Reading Time (${customWpm} WPM): ${formatDuration(words / customWpm)}`} label="Copy Estimate" />
            <button
              type="button"
              onClick={() => setText("")}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#101C35] cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="reading-time-input"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste text to measure reading time..."
          className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
      </div>
    </div>
  );
}

/* 12. TEXT TO SPEECH */
export function TextToSpeechTool() {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const [text, setText] = useState("Welcome to InfoLinky. This browser-native reader converts your text to speech locally using the Web Speech API.");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speakingState, setSpeakingState] = useState<"idle" | "speaking" | "paused">("idle");

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      if (list.length > 0 && !selectedVoiceURI) {
        const en = list.find((v) => v.lang.startsWith("en")) || list[0];
        setSelectedVoiceURI(en.voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, [supported, selectedVoiceURI]);

  const handlePlay = () => {
    if (!supported || !text.trim()) return;
    if (speakingState === "paused") {
      window.speechSynthesis.resume();
      setSpeakingState("speaking");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (chosen) utter.voice = chosen;
    utter.rate = rate;
    utter.pitch = pitch;
    utter.onend = () => setSpeakingState("idle");
    utter.onerror = () => setSpeakingState("idle");
    window.speechSynthesis.speak(utter);
    setSpeakingState("speaking");
  };

  const handlePause = () => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setSpeakingState("paused");
  };

  const handleStop = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeakingState("idle");
  };

  if (!supported) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
        Your current browser does not expose the Web Speech Synthesis API (`window.speechSynthesis`). Please open this page in Chrome, Edge, Safari, or Firefox desktop.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div>
          <label htmlFor="tts-voice" className="block text-xs font-semibold text-slate-600 mb-1">
            System Voice ({voices.length} available)
          </label>
          <select
            id="tts-voice"
            value={selectedVoiceURI}
            onChange={(e) => setSelectedVoiceURI(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#101C35]"
          >
            {voices.length === 0 ? (
              <option value="">Default Browser Voice</option>
            ) : (
              voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))
            )}
          </select>
        </div>
        <div>
          <label htmlFor="tts-rate" className="block text-xs font-semibold text-slate-600 mb-1">
            Speed: <span className="font-mono">{rate.toFixed(1)}×</span>
          </label>
          <input
            id="tts-rate"
            type="range"
            min={0.5}
            max={2}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-[#2563EB] mt-2"
          />
        </div>
        <div>
          <label htmlFor="tts-pitch" className="block text-xs font-semibold text-slate-600 mb-1">
            Pitch: <span className="font-mono">{pitch.toFixed(1)}</span>
          </label>
          <input
            id="tts-pitch"
            type="range"
            min={0.5}
            max={1.8}
            step={0.1}
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            className="w-full accent-[#2563EB] mt-2"
          />
        </div>
      </div>

      <textarea
        rows={7}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to read aloud..."
        className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handlePlay}
          disabled={!text.trim()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
        >
          <Play className="w-4 h-4" aria-hidden="true" />
          <span>{speakingState === "paused" ? "Resume" : "Speak"}</span>
        </button>
        <button
          type="button"
          onClick={handlePause}
          disabled={speakingState !== "speaking"}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white disabled:opacity-40 text-sm font-semibold text-[#101C35] cursor-pointer"
        >
          <Pause className="w-4 h-4" aria-hidden="true" />
          <span>Pause</span>
        </button>
        <button
          type="button"
          onClick={handleStop}
          disabled={speakingState === "idle"}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white disabled:opacity-40 text-sm font-semibold text-[#101C35] cursor-pointer"
        >
          <Square className="w-4 h-4" aria-hidden="true" />
          <span>Stop</span>
        </button>
        <button
          type="button"
          onClick={() => {
            handleStop();
            setRate(1);
            setPitch(1);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#101C35] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Controls</span>
        </button>
      </div>
    </div>
  );
}
