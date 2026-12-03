import { useMemo, useState } from "react";
import { Search, ArrowRight, Info, ChevronRight, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { ALL_TOOLS, BROWSER_TOOLS, AI_TOOLS, ToolCategory, ToolDefinition } from "../data/toolsCatalog";
import { AppLink } from "../lib/router";
import { usePageMeta } from "../lib/seo";
import { useMarketplaceStore } from "../lib/marketplaceStore";
import { AdSlot } from "../components/AdSlot";
import { Web3FormCard } from "../components/Web3FormCard";
import {
  WordCounterTool,
  CharacterCounterTool,
  TextCaseConverterTool,
  TextFormatterTool,
  GrammarCheckerTool,
  TextSummarizerTool,
  ReadingTimeCalculatorTool,
  TextToSpeechTool,
} from "../tools/TextWritingTools";
import {
  JsonFormatterTool,
  MarkdownEditorTool,
  PasswordGeneratorTool,
  QrCodeGeneratorTool,
} from "../tools/DeveloperTools";
import {
  ImageResizerTool,
  ImageCompressorTool,
  ImageFormatConverterTool,
  PdfToolsSuite,
} from "../tools/MediaPdfTools";
import {
  UnitConverterTool,
  PercentageCalculatorTool,
  BusinessNameGeneratorTool,
  MetaTagHelperTool,
  BlogKeywordGeneratorTool,
} from "../tools/BusinessSeoTools";
import {
  TextCleanerTool,
  Base64Tool,
  UrlEncoderTool,
  AgeCalculatorTool,
  BmiCalculatorTool,
} from "../tools/ExtraBrowserTools";
import { CurrencyConverterTool } from "../tools/CurrencyConverterTool";
import {
  AiToolRunner,
  AiChatAssistantTool,
  AiImageGeneratorTool,
} from "../tools/AiToolsWorkspace";

const ALL_CATEGORIES: Array<"All" | ToolCategory> = [
  "All",
  "Writing & SEO",
  "Developer & Data",
  "Image & PDF",
  "Calculators & Business",
  "AI Assistants",
];

function renderToolWorkspace(tool: ToolDefinition) {
  switch (tool.slug) {
    case "word-counter":
      return <WordCounterTool />;
    case "character-counter":
      return <CharacterCounterTool />;
    case "text-case-converter":
      return <TextCaseConverterTool />;
    case "text-formatter":
      return <TextFormatterTool />;
    case "text-cleaner":
      return <TextCleanerTool />;
    case "grammar-checker":
      return <GrammarCheckerTool />;
    case "text-summarizer":
      return <TextSummarizerTool />;
    case "json-formatter":
      return <JsonFormatterTool />;
    case "markdown-editor":
      return <MarkdownEditorTool />;
    case "base64-tool":
      return <Base64Tool />;
    case "url-encoder":
      return <UrlEncoderTool />;
    case "password-generator":
      return <PasswordGeneratorTool />;
    case "qr-code-generator":
      return <QrCodeGeneratorTool />;
    case "reading-time-calculator":
      return <ReadingTimeCalculatorTool />;
    case "text-to-speech":
      return <TextToSpeechTool />;
    case "image-resizer":
      return <ImageResizerTool />;
    case "image-compressor":
      return <ImageCompressorTool />;
    case "image-format-converter":
      return <ImageFormatConverterTool />;
    case "pdf-tools":
      return <PdfToolsSuite />;
    case "unit-converter":
      return <UnitConverterTool />;
    case "percentage-calculator":
      return <PercentageCalculatorTool />;
    case "business-name-generator":
      return <BusinessNameGeneratorTool />;
    case "age-calculator":
      return <AgeCalculatorTool />;
    case "bmi-calculator":
      return <BmiCalculatorTool />;
    case "currency-converter":
      return <CurrencyConverterTool />;
    case "meta-tag-helper":
      return <MetaTagHelperTool />;
    case "blog-keyword-generator":
      return <BlogKeywordGeneratorTool />;
    case "ai-chat-assistant":
      return <AiChatAssistantTool />;
    case "ai-image-generator":
      return <AiImageGeneratorTool />;
    default:
      return <AiToolRunner toolId={tool.slug} toolName={tool.name} />;
  }
}

function ToolCard({ tool }: { tool: ToolDefinition }) {
  const { isToolSaved, toggleSavedTool } = useMarketplaceStore();
  const saved = isToolSaved(tool.slug);

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-[#FF9900] hover:shadow-sm transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="font-semibold text-slate-600 bg-[#F5F6F8] px-2 py-0.5 rounded">
              {tool.category}
            </span>
            <span
              className={`font-semibold px-2 py-0.5 rounded ${
                tool.executionMode === "browser-native"
                  ? "bg-emerald-50 text-[#059669]"
                  : "bg-amber-50 text-[#101C35]"
              }`}
            >
              {tool.modeLabel}
            </span>
            {tool.isNew && (
              <span className="font-bold px-2 py-0.5 rounded bg-[#FF9900] text-[#101C35]">
                NEW
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleSavedTool(tool.slug)}
            aria-label={saved ? `Remove ${tool.name} from wishlist` : `Save ${tool.name} to wishlist`}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
              saved
                ? "border-[#FF9900] bg-[#FFF8EC] text-[#FF9900]"
                : "border-slate-200 text-slate-400 hover:text-[#FF9900] hover:border-[#FF9900]"
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        </div>

        <AppLink to={`/tools/${tool.slug}`} className="block mt-3">
          <h2 className="text-lg font-bold text-[#101C35] group-hover:text-[#2563EB] transition-colors">
            {tool.name}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{tool.shortDescription}</p>
        </AppLink>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
        <AppLink to={`/categories/${tool.marketplaceCategorySlug}`} className="text-slate-500 hover:text-[#101C35]">
          View Category
        </AppLink>
        <AppLink to={`/tools/${tool.slug}`} className="inline-flex items-center gap-1 text-[#101C35] group-hover:text-[#FF9900]">
          <span>Open Tool</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </AppLink>
      </div>
    </div>
  );
}

export function AiToolsPage() {
  usePageMeta({
    title: "AI Tools & Utilities Marketplace – 36 Interactive Tools",
    description:
      "Search 27 free browser-native tools plus 8 standard server AI tools and 1 AI Image Generator requiring a billing-enabled API key via a separately hosted Node.js backend.",
    path: "/ai-tools",
  });

  const standardAiCount = AI_TOOLS.filter((t) => t.executionMode === "server-ai").length;
  const paidAiCount = AI_TOOLS.filter((t) => t.executionMode === "paid-api-required").length;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ToolCategory>("All");
  const [modeFilter, setModeFilter] = useState<"all" | "browser" | "ai">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TOOLS.filter((t) => {
      const catOk = category === "All" || t.category === category;
      const modeOk =
        modeFilter === "all" ||
        (modeFilter === "browser" && (t.executionMode === "browser-native" || t.executionMode === "hybrid-ai")) ||
        (modeFilter === "ai" &&
          (t.executionMode === "server-ai" || t.executionMode === "paid-api-required" || t.executionMode === "hybrid-ai"));
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return catOk && modeOk && qOk;
    });
  }, [query, category, modeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-[#101C35] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9900]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {ALL_TOOLS.length} Functional Tools ({standardAiCount} Standard Server AI + {paidAiCount} Paid-Key Image AI + {BROWSER_TOOLS.length} Free Browser Tools)
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            InfoLinky AI Tools &amp; Utilities Marketplace
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            All {BROWSER_TOOLS.length} browser utilities run locally on your device with zero uploads. The {AI_TOOLS.length} AI features ({standardAiCount} standard server AI tools and {paidAiCount} AI Image Generator requiring a billing-enabled API key) require a separately hosted Node.js backend (<code className="text-slate-200 font-mono">server.ts</code>) so API secrets never touch frontend code.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter AI & browser tools..."
            className="w-full rounded-lg bg-white text-[#222222] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-[#2563EB]">{standardAiCount} Standard Server AI Tools</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Writing, Blog Article, Email, Product Copy, Rewriter, Summarizer, Chat, and Research assistants powered server-side when connected.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-700">{paidAiCount} Paid-Key AI Image Generator</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            AI Image Generation Studio requires a billing-enabled Gemini API key configured on the backend server.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-[#059669]">Separately Hosted Node.js Backend</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Static GitHub Pages hosting runs all {BROWSER_TOOLS.length} browser tools free; AI endpoints require deploying <code className="font-mono">server.ts</code> separately so secrets stay off the client.
          </p>
        </div>
      </div>

      <AdSlot placement="directory" label="AI Tools Directory Top Placement" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-slate-200">
          {ALL_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                category === c ? "bg-[#101C35] text-white" : "text-slate-600 hover:text-[#101C35]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white border border-slate-200 self-start">
          {[
            { id: "all", label: `All (${ALL_TOOLS.length})` },
            { id: "browser", label: `Free Browser (${BROWSER_TOOLS.length})` },
            { id: "ai", label: "AI Powered" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeFilter(m.id as "all" | "browser" | "ai")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                modeFilter === m.id ? "bg-[#FF9900] text-[#101C35]" : "text-slate-600 hover:text-[#101C35]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {/* Submit or Request a Tool */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#101C35] mb-2">Submit an AI Tool or Request a New Utility</h2>
        <p className="text-sm text-slate-600 mb-6">
          Founders can submit verified AI tools for editorial review, or visitors can request a custom browser utility.
        </p>
        <Web3FormCard
          formType="tool-submission"
          subjectPrefix="[InfoLinky Tool Submission]"
          submitLabel="Submit Tool Request"
          fields={[
            { name: "name", label: "Your Name", type: "text", required: true, placeholder: "Alex Morgan" },
            { name: "email", label: "Email Address", type: "email", required: true, placeholder: "you@company.com" },
            {
              name: "submissionType",
              label: "Inquiry Type",
              type: "select",
              options: ["Submit an External AI Tool", "Request a New Browser Utility"],
            },
            { name: "toolUrl", label: "Tool URL (if submitting)", type: "url", placeholder: "https://..." },
            {
              name: "details",
              label: "Tool Description & Key Use Case",
              type: "textarea",
              required: true,
              placeholder: "Describe what the tool does and why it helps creators...",
            },
          ]}
        />
      </section>
    </div>
  );
}

export function FreeToolsPage({ path = "/free-tools" }: { path?: "/free-tools" | "/productivity-tools" }) {
  usePageMeta({
    title: "Free Online Tools – 27 Browser & Utility Tools",
    description:
      "Use 27 free tools for Currency Conversion, Text Cleaning, Base64, URL encoding, JSON, QR codes, image resizing/compression, PDF merge/split, Age, and BMI calculations.",
    path,
  });

  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState<string>("All");
  const [onlyNew, setOnlyNew] = useState(false);

  const categories = ["All", "Writing & SEO", "Developer & Data", "Image & PDF", "Calculators & Business"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BROWSER_TOOLS.filter((t) => {
      if (onlyNew && !t.isNew) return false;
      if (filterCat !== "All" && t.category !== filterCat) return false;
      if (!q) return true;
      return t.name.toLowerCase().includes(q) || t.shortDescription.toLowerCase().includes(q);
    });
  }, [query, filterCat, onlyNew]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wide text-[#059669]">
            27 Free Online Utilities · Zero Login · GitHub Pages Ready
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101C35]">
            Free Online Tools Marketplace
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Includes all 21 core writing, developer, SEO, image, and PDF tools plus 6 new utilities: Currency Converter, Text Cleaner, Base64 Encoder/Decoder, URL Encoder/Decoder, Age Calculator, and BMI Calculator.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 27 free tools..."
            className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-slate-200">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilterCat(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                filterCat === c ? "bg-[#101C35] text-white" : "text-slate-600 hover:text-[#101C35]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOnlyNew((v) => !v)}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            onlyNew
              ? "bg-[#FF9900] border-[#FF9900] text-[#101C35]"
              : "bg-white border-slate-300 text-[#101C35] hover:border-[#FF9900]"
          }`}
        >
          {onlyNew ? "Showing 6 Recently Added Tools" : "Filter: 6 Recently Added (NEW)"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}

export function ProductivityToolsPage() {
  return <FreeToolsPage path="/productivity-tools" />;
}

export function ToolDetailPage({ slug }: { slug: string }) {
  const tool = ALL_TOOLS.find((t) => t.slug === slug);
  const { isToolSaved, toggleSavedTool } = useMarketplaceStore();

  usePageMeta({
    title: tool ? `${tool.name} – Free Online Tool` : "Tool Not Found",
    description: tool ? tool.shortDescription : "Requested tool could not be found on InfoLinky.",
    path: `/tools/${slug}`,
  });

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#101C35]">Tool Not Found</h1>
        <p className="text-sm text-slate-600">The requested tool slug "{slug}" does not exist in the directory.</p>
        <AppLink
          to="/free-tools"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF9900] text-[#101C35] text-sm font-bold"
        >
          Browse All {ALL_TOOLS.length} Tools
        </AppLink>
      </div>
    );
  }

  const saved = isToolSaved(tool.slug);
  const related = ALL_TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-6">
        <AppLink to="/" className="hover:text-[#101C35]">Home</AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <AppLink to={tool.executionMode === "server-ai" || tool.executionMode === "paid-api-required" ? "/ai-tools" : "/free-tools"} className="hover:text-[#101C35]">
          {tool.executionMode === "server-ai" || tool.executionMode === "paid-api-required" ? "AI Tools" : "Free Tools"}
        </AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <AppLink to={`/categories/${tool.marketplaceCategorySlug}`} className="hover:text-[#101C35]">
          {tool.category}
        </AppLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[#101C35] font-semibold">{tool.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600">{tool.category}</span>
                <span aria-hidden="true">·</span>
                <span className={tool.executionMode === "browser-native" ? "text-[#059669] font-bold" : "text-[#2563EB] font-bold"}>
                  {tool.modeLabel}
                </span>
                {tool.isNew && (
                  <span className="px-2 py-0.5 rounded bg-[#FF9900] text-[#101C35] font-bold text-[11px]">
                    NEW
                  </span>
                )}
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#101C35]">{tool.name}</h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600">{tool.shortDescription}</p>
            </div>

            <button
              type="button"
              onClick={() => toggleSavedTool(tool.slug)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                saved
                  ? "border-[#FF9900] bg-[#FFF8EC] text-[#101C35]"
                  : "border-slate-300 bg-white text-[#101C35] hover:border-[#FF9900]"
              }`}
            >
              <Heart className="w-4 h-4 text-[#FF9900]" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
              <span>{saved ? "Saved to Wishlist" : "Save Tool"}</span>
            </button>
          </div>

          {/* Working Interactive Tool Workspace */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            {renderToolWorkspace(tool)}
          </div>

          {tool.limitations && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong>Capability &amp; Limitation Note:</strong> {tool.limitations}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-bold text-[#101C35] mb-3">How to Use {tool.name}</h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-600">
                {tool.instructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            {tool.examples && tool.examples.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-base font-bold text-[#101C35] mb-3">Example Workflows</h2>
                <ul className="space-y-2 text-sm text-slate-600">
                  {tool.examples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <AdSlot placement="sidebar" label="Sidebar Sponsor Slot (300×250)" />

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-[#101C35] mb-3">Related {tool.category} Tools</h2>
            <ul className="divide-y divide-slate-100">
              {related.map((r) => (
                <li key={r.slug} className="py-2.5">
                  <AppLink to={`/tools/${r.slug}`} className="block group">
                    <p className="text-sm font-semibold text-[#101C35] group-hover:text-[#FF9900]">{r.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{r.shortDescription}</p>
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
