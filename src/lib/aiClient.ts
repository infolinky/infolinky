import { SITE_CONFIG } from "../config/siteConfig";

export interface AiHealthStatus {
  reachable: boolean;
  aiConfigured: boolean;
  provider: string;
  perMinuteLimit?: number;
  perDayLimit?: number;
}

function apiUrl(path: string): string {
  return `${SITE_CONFIG.apiBaseUrl}${path}`;
}

export async function fetchAiHealth(): Promise<AiHealthStatus> {
  try {
    const res = await fetch(apiUrl("/api/health"), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return { reachable: false, aiConfigured: false, provider: "Backend Unavailable" };
    }
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return { reachable: false, aiConfigured: false, provider: "Static Hosting (No Backend)" };
    }
    const data = (await res.json()) as {
      aiConfigured?: boolean;
      provider?: string;
      rateLimits?: { perMinute?: number; perDay?: number };
    };
    return {
      reachable: true,
      aiConfigured: Boolean(data.aiConfigured),
      provider: data.provider || "Server Backend",
      perMinuteLimit: data.rateLimits?.perMinute,
      perDayLimit: data.rateLimits?.perDay,
    };
  } catch {
    return { reachable: false, aiConfigured: false, provider: "Static Hosting (No Backend)" };
  }
}

export async function runAiTool(params: {
  toolId: string;
  prompt: string;
  tone?: string;
  context?: string;
}): Promise<{ output: string; model: string; remainingDay?: string }> {
  const res = await fetch(apiUrl("/api/ai/run"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  const data = (await res.json().catch(() => ({}))) as {
    output?: string;
    model?: string;
    remainingDay?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || `AI service returned HTTP ${res.status}.`);
  }
  return {
    output: data.output || "",
    model: data.model || "gemini-4-hydrogen",
    remainingDay: data.remainingDay,
  };
}

export async function runAiChat(params: {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  systemPrompt?: string;
}): Promise<{ reply: string; model: string }> {
  const res = await fetch(apiUrl("/api/ai/chat"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  const data = (await res.json().catch(() => ({}))) as {
    reply?: string;
    model?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || `AI chat returned HTTP ${res.status}.`);
  }
  return {
    reply: data.reply || "",
    model: data.model || "gemini-4-hydrogen",
  };
}

export async function runAiImage(prompt: string): Promise<{ imageDataUrl: string; model: string }> {
  const res = await fetch(apiUrl("/api/ai/image"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    imageDataUrl?: string;
    model?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || `Image service returned HTTP ${res.status}.`);
  }
  return {
    imageDataUrl: data.imageDataUrl || "",
    model: data.model || "gemini-3.1-flash-lite-image",
  };
}
