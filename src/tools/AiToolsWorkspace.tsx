import React, { useEffect, useState } from "react";
import { Sparkles, Send, AlertTriangle, Server, Image as ImageIcon } from "lucide-react";
import { AiHealthStatus, fetchAiHealth, runAiChat, runAiImage, runAiTool } from "../lib/aiClient";
import { CopyButton, DownloadTextButton } from "./ToolShared";

function BackendStatusBanner({ health }: { health: AiHealthStatus | null }) {
  if (!health) {
    return (
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600">
        Checking server AI availability...
      </div>
    );
  }

  if (health.reachable && health.aiConfigured) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">
          Server AI Connected ({health.provider}) · Keys remain strictly server-side
        </span>
        {health.perMinuteLimit && (
          <span className="font-mono tabular-nums text-emerald-800">
            Rate limits: {health.perMinuteLimit}/min · {health.perDayLimit}/day
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs text-amber-950 flex items-start gap-2.5">
      <Server className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-semibold">
          {health.reachable
            ? "Node.js AI backend reachable, but GEMINI_API_KEY is not configured on the server."
            : "Static Preview Mode — Separately Hosted Node.js Backend Not Connected."}
        </p>
        <p className="leading-relaxed">
          InfoLinky includes 8 standard server AI tools and 1 AI Image Generator requiring a billing-enabled API key. All AI features require a separately hosted Node.js backend (<code className="font-mono">server.ts</code>) so API secrets never touch frontend JavaScript. Connect your backend via{" "}
          <code className="font-mono">VITE_API_BASE_URL</code> or run <code className="font-mono">npm run dev</code> locally with{" "}
          <code className="font-mono">GEMINI_API_KEY</code> set on the server.
        </p>
      </div>
    </div>
  );
}

/* STANDARD TEXT AI TOOL RUNNER */
export function AiToolRunner({ toolId, toolName }: { toolId: string; toolName: string }) {
  const [health, setHealth] = useState<AiHealthStatus | null>(null);
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional & Clear");
  const [context, setContext] = useState("");
  const [output, setOutput] = useState("");
  const [modelUsed, setModelUsed] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAiHealth().then(setHealth);
  }, [toolId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (prompt.trim().length < 3) {
      setError("Please enter at least 3 characters describing your request.");
      return;
    }
    setLoading(true);
    try {
      const res = await runAiTool({ toolId, prompt, tone, context });
      setOutput(res.output);
      setModelUsed(res.model);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to run AI tool.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <BackendStatusBanner health={health} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tone / Style</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              <option>Professional & Clear</option>
              <option>Editorial & Analytical</option>
              <option>Conversational & Direct</option>
              <option>Executive Brief</option>
              <option>Technical Documentation</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Target Audience / Context (Optional)</label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g., B2B SaaS founders in the UK"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor={`ai-input-${toolId}`} className="block text-xs font-semibold text-slate-600 mb-1">
            Prompt / Source Text for {toolName}
          </label>
          <textarea
            id={`ai-input-${toolId}`}
            rows={6}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`Enter your instructions or source content for ${toolName}...`}
            className="w-full rounded-xl border border-slate-300 p-4 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>{loading ? "Generating via Server..." : `Run ${toolName}`}</span>
        </button>
      </form>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-900 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {output && (
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <span className="text-xs font-semibold text-slate-600">
              Generated Output · Model: <code className="font-mono">{modelUsed}</code>
            </span>
            <div className="flex items-center gap-2">
              <CopyButton text={output} />
              <DownloadTextButton filename={`${toolId}-output.md`} content={output} label="Export .md" />
            </div>
          </div>
          <pre className="whitespace-pre-wrap text-sm text-[#101C35] font-sans leading-relaxed">{output}</pre>
        </div>
      )}
    </div>
  );
}

/* AI CHAT ASSISTANT */
export function AiChatAssistantTool() {
  const [health, setHealth] = useState<AiHealthStatus | null>(null);
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAiHealth().then(setHealth);
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setError("");

    const nextHistory = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await runAiChat({ messages: nextHistory });
      setMessages([...nextHistory, { role: "assistant", content: res.reply }]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Chat failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <BackendStatusBanner health={health} />

      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 min-h-[280px] max-h-[440px] overflow-y-auto space-y-3">
        {messages.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-12">
            Start a multi-turn conversation for SEO strategy, business planning, copy feedback, or technical questions.
          </p>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-xl px-4 py-3 text-sm max-w-[88%] ${
                m.role === "user"
                  ? "ml-auto bg-[#2563EB] text-white"
                  : "mr-auto bg-white border border-slate-200 text-[#101C35]"
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
            </div>
          ))
        )}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask InfoLinky AI Assistant..."
          className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{loading ? "Sending..." : "Send"}</span>
        </button>
      </form>
    </div>
  );
}

/* AI IMAGE GENERATOR (PAID-TIER BACKEND REQUIRED) */
export function AiImageGeneratorTool() {
  const [health, setHealth] = useState<AiHealthStatus | null>(null);
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAiHealth().then(setHealth);
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setImageUrl("");
    if (prompt.trim().length < 5) {
      setError("Describe the image in at least 5 characters.");
      return;
    }
    setLoading(true);
    try {
      const res = await runAiImage(prompt);
      setImageUrl(res.imageDataUrl);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Image generation unavailable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <BackendStatusBanner health={health} />

      <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 leading-relaxed">
        <strong>Billing &amp; Backend Requirement Notice:</strong> AI Image Generation uses server-side image models (such as{" "}
        <code className="font-mono">gemini-3.1-flash-lite-image</code>) and requires both a separately hosted Node.js backend (<code className="font-mono">server.ts</code>) and a paid, billing-enabled API key on the server. Requests on free-tier keys or static-only GitHub Pages hosting will return an explicit status notice.
      </div>

      <form onSubmit={handleGenerate} className="space-y-3">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe subject, lighting, materials, and framing..."
          className="w-full rounded-xl border border-slate-300 p-3.5 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#101C35] hover:bg-[#1b2d52] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
        >
          <ImageIcon className="w-4 h-4" aria-hidden="true" />
          <span>{loading ? "Requesting Image..." : "Generate Image (Paid Backend)"}</span>
        </button>
      </form>

      {error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">{error}</div>
      )}

      {imageUrl && (
        <div className="rounded-xl border border-slate-200 p-4 space-y-3">
          <img src={imageUrl} alt="Generated output" className="max-w-md rounded-lg border border-slate-200" />
          <a
            href={imageUrl}
            download="infolinky-ai-image.png"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
          >
            Download PNG
          </a>
        </div>
      )}
    </div>
  );
}
