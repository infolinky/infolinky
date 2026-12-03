import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!text}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-45 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}

export function triggerTextDownload(filename: string, content: string, mime = "text/plain;charset=utf-8"): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function triggerBlobDownload(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function DownloadTextButton({
  filename,
  content,
  label = "Download",
  mime = "text/plain;charset=utf-8",
}: {
  filename: string;
  content: string;
  label?: string;
  mime?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => triggerTextDownload(filename, content, mime)}
      disabled={!content}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-45 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      <Download className="w-3.5 h-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export function MetricStrip({ items }: { items: Array<{ label: string; value: string | number }> }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3">
          <p className="text-xs text-slate-500">{item.label}</p>
          <p className="text-xl font-bold text-[#101C35] font-mono tabular-nums mt-0.5">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
