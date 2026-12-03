import "dotenv/config";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MINUTE_WINDOW_MS = 60_000;
const DAY_WINDOW_MS = 86_400_000;
const MAX_REQUESTS_PER_MINUTE = 15;
const MAX_REQUESTS_PER_DAY = 60;

interface RateRecord {
  minuteCount: number;
  minuteResetAt: number;
  dayCount: number;
  dayResetAt: number;
}

const MAX_RATE_ENTRIES = 10_000;
const rateStore = new Map<string, RateRecord>();

function pruneRateStore(now: number): void {
  if (rateStore.size < MAX_RATE_ENTRIES) return;
  for (const [key, rec] of rateStore.entries()) {
    if (now > rec.dayResetAt) {
      rateStore.delete(key);
    }
  }
  if (rateStore.size >= MAX_RATE_ENTRIES) {
    const oldestKey = rateStore.keys().next().value;
    if (oldestKey) rateStore.delete(oldestKey);
  }
}

function getClientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return (req.ip || "unknown").slice(0, 64);
}

function checkRateLimit(req: Request, res: Response, next: NextFunction): void {
  const ip = getClientIp(req);
  const now = Date.now();
  pruneRateStore(now);
  let record = rateStore.get(ip);

  if (!record) {
    record = {
      minuteCount: 0,
      minuteResetAt: now + MINUTE_WINDOW_MS,
      dayCount: 0,
      dayResetAt: now + DAY_WINDOW_MS,
    };
  }

  if (now > record.minuteResetAt) {
    record.minuteCount = 0;
    record.minuteResetAt = now + MINUTE_WINDOW_MS;
  }

  if (now > record.dayResetAt) {
    record.dayCount = 0;
    record.dayResetAt = now + DAY_WINDOW_MS;
  }

  if (record.minuteCount >= MAX_RATE_ENTRIES) {
    // defensive guard
    record.minuteCount = MAX_REQUESTS_PER_MINUTE;
  }

  if (record.minuteCount >= MAX_REQUESTS_PER_MINUTE) {
    const retryAfter = Math.max(1, Math.ceil((record.minuteResetAt - now) / 1000));
    res.setHeader("Retry-After", String(retryAfter));
    res.status(429).json({
      error: `Rate limit reached (${MAX_REQUESTS_PER_MINUTE} requests/minute). Please retry in ${retryAfter}s.`,
      retryAfterSeconds: retryAfter,
    });
    return;
  }

  if (record.dayCount >= MAX_REQUESTS_PER_DAY) {
    const retryAfter = Math.max(60, Math.ceil((record.dayResetAt - now) / 1000));
    res.setHeader("Retry-After", String(retryAfter));
    res.status(429).json({
      error: `Daily quota reached (${MAX_REQUESTS_PER_DAY} AI requests/day on free tier). Upgrade membership or try again tomorrow.`,
      retryAfterSeconds: retryAfter,
    });
    return;
  }

  record.minuteCount += 1;
  record.dayCount += 1;
  rateStore.set(ip, record);

  res.setHeader("X-RateLimit-Remaining-Minute", String(MAX_REQUESTS_PER_MINUTE - record.minuteCount));
  res.setHeader("X-RateLimit-Remaining-Day", String(MAX_REQUESTS_PER_DAY - record.dayCount));
  next();
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim().length < 10) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const TOOL_SYSTEM_PROMPTS: Record<string, string> = {
  "ai-writing-assistant":
    "You are InfoLinky's editorial writing assistant. Produce clear, accurate, well-structured prose tailored to the user's tone and audience. Avoid fluff and fabricated statistics.",
  "blog-article-assistant":
    "You are an SEO-aware long-form blog strategist and writer. Deliver clean Markdown with H2/H3 structure, actionable sections, and realistic takeaways without invented metrics.",
  "email-writer":
    "You are a concise business email writer. Provide a clear subject line and well-paced body tailored to the user's goal, tone, and recipient context.",
  "product-description-generator":
    "You are a conversion copywriter. Write honest, scannable product descriptions highlighting benefits, specifications, and clear calls to action without hyperbolic claims.",
  "ai-content-rewriter":
    "You are a senior copy editor. Rewrite the provided text to match the requested tone and clarity level while preserving factual meaning.",
  "ai-summarizer":
    "You are a precise research summarizer. Distill the supplied text into key takeaways and a concise summary without adding facts absent from the source.",
  "ai-research-assistant":
    "You are an analytical research assistant. Structure explanations clearly, distinguish established consensus from open questions, and note where primary verification is advised.",
  "grammar-ai":
    "You are a meticulous proofreader. Identify grammar, punctuation, clarity, and phrasing improvements with brief explanations and a clean revised version.",
  "blog-ideas-ai":
    "You are an editorial SEO planner. Generate practical, search-intent-aligned article titles, target long-tail angles, and brief outlines for the user's niche.",
};

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Security headers applied to all HTTP responses (compatible with embedded preview iframes)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("X-DNS-Prefetch-Control", "off");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    if (process.env.NODE_ENV === "production") {
      res.setHeader(
        "Content-Security-Policy",
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' https://api.web3forms.com https://api.frankfurter.dev https://open.er-api.com https://cdn.jsdelivr.net https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://*.analytics.google.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self' https://api.web3forms.com",
        ].join("; ")
      );
    }
    next();
  });

  app.use(express.json({ limit: "128kb" }));

  // Handle malformed JSON request bodies without leaking parser internals
  app.use((err: Error & { type?: string }, _req: Request, res: Response, next: NextFunction) => {
    if (err && err.type === "entity.parse.failed") {
      res.status(400).json({ error: "Invalid JSON request payload." });
      return;
    }
    if (err && err.type === "entity.too.large") {
      res.status(413).json({ error: "Request payload exceeds the 128 KB limit." });
      return;
    }
    next(err);
  });

  // Restricted CORS only for known GitHub Pages origin if separated from backend
  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    const allowedOrigins = ["https://infolinky.github.io"];
    if (origin && allowedOrigins.includes(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      res.setHeader("Access-Control-Max-Age", "3600");
    }
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get("/api/health", (_req: Request, res: Response) => {
    const aiReady = Boolean(createGeminiClient());
    res.json({
      status: "ok",
      aiConfigured: aiReady,
      provider: aiReady ? "Google Gemini (Server-Side)" : "Not Configured",
      rateLimits: {
        perMinute: MAX_REQUESTS_PER_MINUTE,
        perDay: MAX_REQUESTS_PER_DAY,
      },
    });
  });

  app.post("/api/ai/run", checkRateLimit, async (req: Request, res: Response) => {
    const body = req.body as {
      toolId?: unknown;
      prompt?: unknown;
      tone?: unknown;
      context?: unknown;
    };

    const toolId = typeof body?.toolId === "string" ? body.toolId.trim() : "";
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    const tone = typeof body?.tone === "string" ? body.tone.trim().slice(0, 80) : "Professional";
    const context = typeof body?.context === "string" ? body.context.trim().slice(0, 1000) : "";

    if (!toolId || !TOOL_SYSTEM_PROMPTS[toolId]) {
      res.status(400).json({ error: "Invalid or unsupported AI tool identifier." });
      return;
    }

    if (!prompt || prompt.length < 3 || prompt.length > 12000) {
      res.status(400).json({ error: "Input must be between 3 and 12,000 characters." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Server AI is not configured yet. Set GEMINI_API_KEY in the server environment (Settings > Secrets) to activate this AI tool.",
        code: "AI_NOT_CONFIGURED",
      });
      return;
    }

    try {
      const fullPrompt = [
        `Requested Tone/Style: ${tone}`,
        context ? `Additional Context: ${context}` : "",
        `User Request:\n${prompt}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: fullPrompt,
        config: {
          systemInstruction: TOOL_SYSTEM_PROMPTS[toolId],
        },
      });

      const output = response.text?.trim() || "";
      if (!output) {
        res.status(502).json({ error: "The AI model returned an empty response. Please refine your prompt." });
        return;
      }

      res.json({
        output,
        model: "gemini-4-hydrogen",
        remainingMinute: res.getHeader("X-RateLimit-Remaining-Minute"),
        remainingDay: res.getHeader("X-RateLimit-Remaining-Day"),
      });
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "unknown_error";
      console.error("[AI Run Error]", rawMsg.slice(0, 300));
      const isRateLimited = rawMsg.includes("429") || rawMsg.includes("RESOURCE_EXHAUSTED");
      res.status(isRateLimited ? 429 : 502).json({
        error: isRateLimited
          ? "Upstream AI quota temporarily busy. Please wait a moment and try again."
          : "AI service could not complete this request right now. Please try again shortly.",
        code: isRateLimited ? "UPSTREAM_RATE_LIMITED" : "UPSTREAM_UNAVAILABLE",
      });
    }
  });

  app.post("/api/ai/chat", checkRateLimit, async (req: Request, res: Response) => {
    const body = req.body as {
      messages?: unknown;
      systemPrompt?: unknown;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0 || body.messages.length > 30) {
      res.status(400).json({ error: "Conversation history must contain between 1 and 30 messages." });
      return;
    }

    const sanitized = body.messages
      .filter(
        (m): m is { role: "user" | "assistant"; content: string } =>
          typeof m === "object" &&
          m !== null &&
          (m as { role?: unknown }).role !== undefined &&
          ((m as { role?: unknown }).role === "user" || (m as { role?: unknown }).role === "assistant") &&
          typeof (m as { content?: unknown }).content === "string"
      )
      .map((m) => ({
        role: m.role === "assistant" ? ("model" as const) : ("user" as const),
        parts: [{ text: m.content.trim().slice(0, 6000) }],
      }));

    if (sanitized.length === 0) {
      res.status(400).json({ error: "No valid messages provided." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Server AI Chat is not configured yet. Add GEMINI_API_KEY in the server environment (Settings > Secrets) to enable live chat.",
        code: "AI_NOT_CONFIGURED",
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: sanitized,
        config: {
          systemInstruction:
            typeof body.systemPrompt === "string" && body.systemPrompt.trim()
              ? body.systemPrompt.trim().slice(0, 600)
              : "You are InfoLinky's helpful digital business, productivity, and technical assistant. Give clear, honest, actionable answers.",
        },
      });

      res.json({
        reply: response.text?.trim() || "No response generated.",
        model: "gemini-4-hydrogen",
        remainingMinute: res.getHeader("X-RateLimit-Remaining-Minute"),
        remainingDay: res.getHeader("X-RateLimit-Remaining-Day"),
      });
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "unknown_error";
      console.error("[AI Chat Error]", rawMsg.slice(0, 300));
      const isRateLimited = rawMsg.includes("429") || rawMsg.includes("RESOURCE_EXHAUSTED");
      res.status(isRateLimited ? 429 : 502).json({
        error: isRateLimited
          ? "Upstream AI quota temporarily busy. Please retry in a few seconds."
          : "AI Chat service is temporarily unavailable. Please try again shortly.",
        code: isRateLimited ? "UPSTREAM_RATE_LIMITED" : "UPSTREAM_UNAVAILABLE",
      });
    }
  });

  app.post("/api/ai/image", checkRateLimit, async (req: Request, res: Response) => {
    const body = req.body as { prompt?: unknown };
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt || prompt.length < 5 || prompt.length > 1000) {
      res.status(400).json({ error: "Image prompt must be between 5 and 1,000 characters." });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "AI Image Generation requires a server-side GEMINI_API_KEY with billing enabled for image models (e.g. gemini-3.1-flash-lite-image).",
        code: "PAID_IMAGE_BACKEND_REQUIRED",
      });
      return;
    }

    // Attempt server-side generation with paid-tier image model; propagate billing/quota errors transparently
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-image",
        contents: prompt,
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.inlineData?.data && part.inlineData?.mimeType) {
          res.json({
            imageDataUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
            model: "gemini-3.1-flash-lite-image",
          });
          return;
        }
      }

      res.status(502).json({
        error: "Image model did not return image bytes. Ensure a billing-enabled API key is attached for image generation.",
      });
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "unknown_error";
      console.error("[AI Image Error]", rawMsg.slice(0, 300));
      res.status(402).json({
        error: "Image generation requires a billing-enabled server GEMINI_API_KEY and is currently unavailable.",
        code: "BILLING_OR_UPSTREAM_REQUIRED",
      });
    }
  });

  // Catch unknown /api/* routes cleanly as JSON instead of returning SPA HTML
  app.use("/api", (_req: Request, res: Response) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`InfoLinky server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start InfoLinky server:", err);
  process.exit(1);
});
