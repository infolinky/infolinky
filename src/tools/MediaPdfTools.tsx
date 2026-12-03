import React, { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download, Trash2, ArrowUp, ArrowDown, AlertCircle } from "lucide-react";
import { triggerBlobDownload, MetricStrip } from "./ToolShared";

const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB browser safety cap
const MAX_PDF_BYTES = 50 * 1024 * 1024; // 50 MB browser safety cap
const MAX_MERGE_PDFS = 20;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadImageElement(file: File): Promise<{ img: HTMLImageElement; objectUrl: string }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, objectUrl });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not decode image file. Please select a valid PNG, JPEG, or WebP."));
    };
    img.src = objectUrl;
  });
}

/* 13. IMAGE RESIZER */
export function ImageResizerTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(630);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<"image/png" | "image/jpeg" | "image/webp">("image/png");
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (file.size > MAX_IMAGE_BYTES) {
      setError(`Image exceeds the ${formatBytes(MAX_IMAGE_BYTES)} browser processing limit.`);
      return;
    }
    try {
      const { img, objectUrl } = await loadImageElement(file);
      setSourceFile(file);
      setOrigDims({ w: img.naturalWidth, h: img.naturalHeight });
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return objectUrl;
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load image.");
    }
  };

  const clampDim = (val: number) => Math.min(8000, Math.max(1, Math.round(Number.isFinite(val) ? val : 1)));

  const handleWidthChange = (newW: number) => {
    const clampedW = clampDim(newW);
    setWidth(clampedW);
    if (lockAspect && origDims.w > 0) {
      setHeight(clampDim((clampedW / origDims.w) * origDims.h));
    }
  };

  const handleHeightChange = (newH: number) => {
    const clampedH = clampDim(newH);
    setHeight(clampedH);
    if (lockAspect && origDims.h > 0) {
      setWidth(clampDim((clampedH / origDims.h) * origDims.w));
    }
  };

  const handleDownload = async () => {
    if (!sourceFile) return;
    const targetW = clampDim(width);
    const targetH = clampDim(height);
    setError("");
    try {
      const { img, objectUrl } = await loadImageElement(sourceFile);
      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable.");
      if (format === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setError("Failed to encode resized image.");
            return;
          }
          const ext = format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg";
          triggerBlobDownload(`resized-${targetW}x${targetH}.${ext}`, blob);
        },
        format,
        0.92
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Resize failed.");
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-6 cursor-pointer hover:border-[#2563EB] transition-colors">
        <Upload className="w-6 h-6 text-[#2563EB] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#101C35]">
          {sourceFile ? `Loaded: ${sourceFile.name} (${origDims.w}×${origDims.h})` : "Select PNG, JPEG, or WebP image (stays 100% on your device)"}
        </span>
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFile} className="sr-only" />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {sourceFile && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { label: "OG Social (1200×630)", w: 1200, h: 630 },
              { label: "Full HD (1920×1080)", w: 1920, h: 1080 },
              { label: "Square (1080×1080)", w: 1080, h: 1080 },
              { label: "Thumbnail (640×480)", w: 640, h: 480 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setLockAspect(false);
                  setWidth(p.w);
                  setHeight(p.h);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#2563EB] text-xs font-semibold text-[#101C35] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Width (px)</label>
              <input
                type="number"
                min={1}
                max={8000}
                value={width}
                onChange={(e) => handleWidthChange(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Height (px)</label>
              <input
                type="number"
                min={1}
                max={8000}
                value={height}
                onChange={(e) => handleHeightChange(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Output Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as "image/png" | "image/jpeg" | "image/webp")}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Resize & Download</span>
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={lockAspect}
              onChange={(e) => setLockAspect(e.target.checked)}
              className="rounded border-slate-300 text-[#2563EB]"
            />
            <span>Lock original aspect ratio</span>
          </label>

          {previewUrl && (
            <div className="rounded-xl border border-slate-200 p-3 bg-[#F8FAFC]">
              <img src={previewUrl} alt="Source preview" className="max-h-64 mx-auto rounded-lg object-contain" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* 14. IMAGE COMPRESSOR */
export function ImageCompressorTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [format, setFormat] = useState<"image/webp" | "image/jpeg">("image/webp");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultPreview, setResultPreview] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (resultPreview) URL.revokeObjectURL(resultPreview);
    };
  }, [resultPreview]);

  const compress = async (file: File, q: number, maxW: number, outFmt: "image/webp" | "image/jpeg") => {
    setError("");
    try {
      const clampedMaxW = Math.min(4000, Math.max(200, Math.round(Number.isFinite(maxW) ? maxW : 1600)));
      const { img, objectUrl } = await loadImageElement(file);
      const scale = img.naturalWidth > clampedMaxW ? clampedMaxW / img.naturalWidth : 1;
      const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable.");
      if (outFmt === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setError("Compression failed.");
            return;
          }
          setResultBlob(blob);
          setResultPreview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        outFmt,
        q / 100
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not process image.");
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_IMAGE_BYTES) {
      setError(`Image exceeds the ${formatBytes(MAX_IMAGE_BYTES)} browser processing limit.`);
      return;
    }
    setSourceFile(f);
    void compress(f, quality, maxWidth, format);
  };

  const savingsPct =
    sourceFile && resultBlob
      ? Math.round(((sourceFile.size - resultBlob.size) / sourceFile.size) * 100)
      : 0;

  return (
    <div className="space-y-5">
      <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-6 cursor-pointer hover:border-[#2563EB] transition-colors">
        <Upload className="w-6 h-6 text-[#2563EB] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#101C35]">
          {sourceFile ? `Compressing: ${sourceFile.name}` : "Upload JPEG, PNG, or WebP to compress locally"}
        </span>
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFile} className="sr-only" />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {sourceFile && (
        <div className="space-y-4">
          <MetricStrip
            items={[
              { label: "Original Size", value: formatBytes(sourceFile.size) },
              { label: "Compressed Size", value: resultBlob ? formatBytes(resultBlob.size) : "..." },
              { label: "Size Change", value: resultBlob ? `${savingsPct > 0 ? "-" : "+"}${Math.abs(savingsPct)}%` : "..." },
              { label: "Output Codec", value: format === "image/webp" ? "WebP" : "JPEG" },
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-200 p-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Quality: <span className="font-mono text-[#2563EB]">{quality}%</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => {
                  const q = Number(e.target.value);
                  setQuality(q);
                  void compress(sourceFile, q, maxWidth, format);
                }}
                className="w-full accent-[#2563EB]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Max Width (px)</label>
              <input
                type="number"
                min={200}
                max={4000}
                value={maxWidth}
                onChange={(e) => {
                  const mw = Math.min(4000, Math.max(200, Number(e.target.value) || 200));
                  setMaxWidth(mw);
                  void compress(sourceFile, quality, mw, format);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target Format</label>
              <select
                value={format}
                onChange={(e) => {
                  const fmt = e.target.value as "image/webp" | "image/jpeg";
                  setFormat(fmt);
                  void compress(sourceFile, quality, maxWidth, fmt);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm bg-white"
              >
                <option value="image/webp">WebP (Smallest)</option>
                <option value="image/jpeg">JPEG (Universal)</option>
              </select>
            </div>
          </div>

          {resultPreview && (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex flex-col items-center gap-3">
              <img src={resultPreview} alt="Compressed preview" className="max-h-60 rounded-lg object-contain" />
              <button
                type="button"
                disabled={!resultBlob}
                onClick={() => {
                  if (resultBlob) {
                    const ext = format === "image/webp" ? "webp" : "jpg";
                    triggerBlobDownload(`compressed-${sourceFile.name.replace(/\.[^.]+$/, "")}.${ext}`, resultBlob);
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Compressed Image</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* 15. IMAGE FORMAT CONVERTER */
export function ImageFormatConverterTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [targetMime, setTargetMime] = useState<"image/png" | "image/jpeg" | "image/webp">("image/webp");
  const [bgFill, setBgFill] = useState("#FFFFFF");
  const [error, setError] = useState("");

  const handleConvert = async () => {
    if (!sourceFile) return;
    setError("");
    try {
      const { img, objectUrl } = await loadImageElement(sourceFile);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable.");
      if (targetMime === "image/jpeg") {
        ctx.fillStyle = bgFill;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(objectUrl);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setError("Conversion failed.");
            return;
          }
          const ext = targetMime === "image/png" ? "png" : targetMime === "image/webp" ? "webp" : "jpg";
          triggerBlobDownload(`${sourceFile.name.replace(/\.[^.]+$/, "")}.${ext}`, blob);
        },
        targetMime,
        0.92
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Conversion failed.");
    }
  };

  return (
    <div className="space-y-4">
      <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-6 cursor-pointer hover:border-[#2563EB]">
        <Upload className="w-6 h-6 text-[#2563EB] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold text-[#101C35]">
          {sourceFile ? `Ready: ${sourceFile.name}` : "Choose an image file (PNG, JPG, WebP, GIF, BMP)"}
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/bmp"
          onChange={(e) => {
            const f = e.target.files?.[0] || null;
            if (f && f.size > MAX_IMAGE_BYTES) {
              setError(`Image exceeds the ${formatBytes(MAX_IMAGE_BYTES)} browser processing limit.`);
              return;
            }
            setError("");
            setSourceFile(f);
          }}
          className="sr-only"
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Convert To</label>
          <select
            value={targetMime}
            onChange={(e) => setTargetMime(e.target.value as "image/png" | "image/jpeg" | "image/webp")}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="image/webp">WebP (.webp)</option>
            <option value="image/png">PNG (.png)</option>
            <option value="image/jpeg">JPEG (.jpg)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">JPEG Matte Background</label>
          <input
            type="color"
            value={bgFill}
            disabled={targetMime !== "image/jpeg"}
            onChange={(e) => setBgFill(e.target.value)}
            className="h-10 w-full rounded border border-slate-300 disabled:opacity-40 cursor-pointer"
          />
        </div>

        <button
          type="button"
          disabled={!sourceFile}
          onClick={handleConvert}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Convert & Download</span>
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

/* 16. PDF MERGE, SPLIT & INSPECTOR */
interface LoadedPdfItem {
  id: string;
  file: File;
  pageCount: number;
  title: string;
}

export function PdfToolsSuite() {
  const [tab, setTab] = useState<"merge" | "split" | "inspect">("merge");
  const [mergeList, setMergeList] = useState<LoadedPdfItem[]>([]);
  const [splitFile, setSplitFile] = useState<LoadedPdfItem | null>(null);
  const [pageRange, setPageRange] = useState("1-2");
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");

  const addMergeFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setError("");
    setStatusMsg("");
    if (mergeList.length + files.length > MAX_MERGE_PDFS) {
      setError(`Browser PDF merge supports up to ${MAX_MERGE_PDFS} files at once.`);
      return;
    }
    const items: LoadedPdfItem[] = [];
    for (const f of files) {
      if (f.size > MAX_PDF_BYTES) {
        setError(`"${f.name}" exceeds the ${formatBytes(MAX_PDF_BYTES)} browser PDF size limit.`);
        continue;
      }
      try {
        const bytes = await f.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        items.push({
          id: `${f.name}-${Date.now()}-${Math.random()}`,
          file: f,
          pageCount: doc.getPageCount(),
          title: doc.getTitle() || f.name,
        });
      } catch {
        setError(`Could not load "${f.name}". Ensure it is a valid, unencrypted PDF.`);
      }
    }
    setMergeList((prev) => [...prev, ...items]);
  };

  const moveMergeItem = (idx: number, dir: -1 | 1) => {
    setMergeList((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const handleMerge = async () => {
    if (mergeList.length < 2) {
      setError("Please add at least 2 PDF files to merge.");
      return;
    }
    setBusy(true);
    setError("");
    setStatusMsg("");
    try {
      const merged = await PDFDocument.create();
      for (const item of mergeList) {
        const bytes = await item.file.arrayBuffer();
        const src = await PDFDocument.load(bytes);
        const copied = await merged.copyPages(src, src.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save();
      triggerBlobDownload("infolinky-merged.pdf", new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" }));
      setStatusMsg(`Merged ${mergeList.length} PDFs (${merged.getPageCount()} total pages).`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to merge PDFs.");
    } finally {
      setBusy(false);
    }
  };

  const loadSinglePdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setError("");
    setStatusMsg("");
    if (f.size > MAX_PDF_BYTES) {
      setError(`PDF exceeds the ${formatBytes(MAX_PDF_BYTES)} browser size limit.`);
      return;
    }
    try {
      const bytes = await f.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const count = doc.getPageCount();
      setSplitFile({ id: f.name, file: f, pageCount: count, title: doc.getTitle() || "Untitled" });
      setPageRange(count > 1 ? `1-${Math.min(2, count)}` : "1");
    } catch {
      setError("Could not read PDF. Ensure the file is valid and not password-protected.");
    }
  };

  const parsePageIndices = (rangeStr: string, maxPages: number): number[] => {
    const result = new Set<number>();
    const tokens = rangeStr.split(",").map((t) => t.trim()).filter(Boolean);
    for (const token of tokens) {
      if (token.includes("-")) {
        const [a, b] = token.split("-").map((n) => Number(n.trim()));
        if (Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= a && b <= maxPages) {
          for (let p = a; p <= b; p++) result.add(p - 1);
        } else {
          throw new Error(`Invalid range "${token}". Valid pages: 1–${maxPages}.`);
        }
      } else {
        const n = Number(token);
        if (Number.isInteger(n) && n >= 1 && n <= maxPages) {
          result.add(n - 1);
        } else {
          throw new Error(`Invalid page "${token}". Valid pages: 1–${maxPages}.`);
        }
      }
    }
    return Array.from(result).sort((a, b) => a - b);
  };

  const handleExtract = async () => {
    if (!splitFile) return;
    setBusy(true);
    setError("");
    setStatusMsg("");
    try {
      const indices = parsePageIndices(pageRange, splitFile.pageCount);
      if (indices.length === 0) throw new Error("Specify at least one valid page.");
      const bytes = await splitFile.file.arrayBuffer();
      const src = await PDFDocument.load(bytes);
      const out = await PDFDocument.create();
      const pages = await out.copyPages(src, indices);
      pages.forEach((p) => out.addPage(p));
      const outBytes = await out.save();
      triggerBlobDownload(
        `extracted-${splitFile.file.name}`,
        new Blob([outBytes.buffer as ArrayBuffer], { type: "application/pdf" })
      );
      setStatusMsg(`Extracted ${indices.length} page(s) locally in your browser.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not extract pages.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "merge", label: "Merge PDFs" },
            { id: "split", label: "Split / Extract Pages" },
            { id: "inspect", label: "Inspect Metadata" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setError("");
              setStatusMsg("");
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
              tab === t.id
                ? "bg-[#2563EB] text-white border-[#2563EB]"
                : "bg-white text-[#101C35] border-slate-300 hover:border-[#2563EB]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {statusMsg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          {statusMsg}
        </div>
      )}

      {tab === "merge" && (
        <div className="space-y-4">
          <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-6 cursor-pointer hover:border-[#2563EB]">
            <Upload className="w-6 h-6 text-[#2563EB] mb-2" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#101C35]">Add PDF files to merge (processed locally)</span>
            <input type="file" accept="application/pdf" multiple onChange={addMergeFiles} className="sr-only" />
          </label>

          {mergeList.length > 0 && (
            <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200">
              {mergeList.map((item, idx) => (
                <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                  <div>
                    <p className="font-medium text-[#101C35]">{item.file.name}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      {item.pageCount} pages · {formatBytes(item.file.size)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveMergeItem(idx, -1)}
                      aria-label="Move up"
                      className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMergeItem(idx, 1)}
                      aria-label="Move down"
                      className="p-1.5 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMergeList((p) => p.filter((x) => x.id !== item.id))}
                      aria-label="Remove file"
                      className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            disabled={busy || mergeList.length < 2}
            onClick={handleMerge}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-white text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{busy ? "Merging..." : "Merge & Download PDF"}</span>
          </button>
        </div>
      )}

      {(tab === "split" || tab === "inspect") && (
        <div className="space-y-4">
          <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-6 cursor-pointer hover:border-[#2563EB]">
            <Upload className="w-6 h-6 text-[#2563EB] mb-2" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#101C35]">
              {splitFile ? `Loaded: ${splitFile.file.name} (${splitFile.pageCount} pages)` : "Select a PDF file"}
            </span>
            <input type="file" accept="application/pdf" onChange={loadSinglePdf} className="sr-only" />
          </label>

          {splitFile && tab === "split" && (
            <div className="flex flex-wrap items-end gap-3">
              <div className="flex-1 min-w-[220px]">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Page Range (e.g. 1-3, 5 — max {splitFile.pageCount})
                </label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono"
                />
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleExtract}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Extract & Download PDF</span>
              </button>
            </div>
          )}

          {splitFile && tab === "inspect" && (
            <div className="rounded-xl border border-slate-200 p-4 space-y-2 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-600">File Name</span>
                <span className="font-mono font-medium">{splitFile.file.name}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-600">Document Title</span>
                <span className="font-medium">{splitFile.title}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-600">Total Pages</span>
                <span className="font-mono tabular-nums font-semibold text-[#2563EB]">{splitFile.pageCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">File Size</span>
                <span className="font-mono tabular-nums">{formatBytes(splitFile.file.size)}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
