import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Send, Mail } from "lucide-react";
import { submitToWeb3Forms } from "../lib/web3forms";
import { SITE_CONFIG } from "../config/siteConfig";

export interface FormFieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "url" | "select" | "textarea" | "checkbox";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  checkboxLabel?: string;
  defaultValue?: string;
}

interface Web3FormCardProps {
  formType: string;
  subjectPrefix: string;
  submitLabel: string;
  fields: FormFieldDef[];
  extraNote?: string;
  extraMetadata?: Record<string, string>;
  customValidate?: (values: Record<string, string>) => string | null;
}

export function isValidPublicHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      !host.includes(".") ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function Web3FormCard({
  formType,
  subjectPrefix,
  submitLabel,
  fields,
  extraNote,
  extraMetadata,
  customValidate,
}: Web3FormCardProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.defaultValue !== undefined) {
        init[f.name] = f.defaultValue;
      } else if (f.type === "select" && f.options?.length) {
        init[f.name] = f.options[0];
      } else if (f.type === "checkbox") {
        init[f.name] = "false";
      } else {
        init[f.name] = "";
      }
    });
    return init;
  });

  // Sync select options if dynamic fields change (e.g., switching Recurring vs One-Time campaign track)
  useEffect(() => {
    setValues((prev) => {
      const next = { ...prev };
      fields.forEach((f) => {
        if (f.type === "select" && f.options?.length) {
          if (!next[f.name] || !f.options.includes(next[f.name])) {
            next[f.name] = f.options[0];
          }
        } else if (f.type === "checkbox" && next[f.name] === undefined) {
          next[f.name] = "false";
        } else if (next[f.name] === undefined) {
          next[f.name] = f.defaultValue ?? "";
        }
      });
      return next;
    });
  }, [fields]);

  const [botcheck, setBotcheck] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "unconfigured";
    message: string;
  } | null>(null);

  const handleChange = (name: string, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Reject automated scripts that toggle the hidden honeypot input (never emit fake success)
    if (botcheck) {
      setStatus({
        type: "error",
        message: "Automated submission detected and blocked. Please clear browser autofill or email us directly.",
      });
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < 10_000) {
      setStatus({
        type: "error",
        message: "Please wait a few seconds before sending another submission.",
      });
      return;
    }

    for (const f of fields) {
      const val = (values[f.name] || "").trim();

      if (f.type === "checkbox") {
        if (f.required && val !== "true") {
          setStatus({ type: "error", message: `Please confirm: "${f.checkboxLabel || f.label}".` });
          return;
        }
        continue;
      }

      if (f.required && !val) {
        setStatus({ type: "error", message: `Please complete the "${f.label}" field.` });
        return;
      }

      if (f.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        setStatus({ type: "error", message: "Please enter a valid business email address (e.g. name@company.com)." });
        return;
      }

      if (f.type === "url" && val && !isValidPublicHttpUrl(val)) {
        setStatus({
          type: "error",
          message: `Please enter a valid public website URL for "${f.label}" starting with https:// or http://.`,
        });
        return;
      }

      if (f.type === "textarea" && val) {
        const linkMatches = val.match(/https?:\/\//gi) || [];
        if (linkMatches.length > 4) {
          setStatus({
            type: "error",
            message: "Too many external links detected in description. Please keep links in the dedicated URL fields.",
          });
          return;
        }
        if (/(.)\1{14,}/.test(val)) {
          setStatus({
            type: "error",
            message: "Please enter a clear, readable description without repeated spam characters.",
          });
          return;
        }
      }
    }

    if (customValidate) {
      const customErr = customValidate(values);
      if (customErr) {
        setStatus({ type: "error", message: customErr });
        return;
      }
    }

    setSubmitting(true);
    const senderName = values.name || values.contactPerson || values.businessName || "InfoLinky Visitor";
    const senderEmail = values.email || SITE_CONFIG.contactEmail;

    const payloadFields: Record<string, string> = {
      ...(extraMetadata || {}),
    };
    fields.forEach((f) => {
      payloadFields[f.name] = values[f.name] || "";
    });

    const result = await submitToWeb3Forms({
      subject: `${subjectPrefix} – ${senderName}`,
      fromName: senderName,
      replyTo: senderEmail,
      formType,
      fields: payloadFields,
    });

    setSubmitting(false);

    if (result.ok) {
      setLastSubmittedAt(Date.now());
      setStatus({ type: "success", message: result.message });
      const reset: Record<string, string> = {};
      fields.forEach((f) => {
        if (f.type === "select" && f.options?.length) {
          reset[f.name] = f.options[0];
        } else if (f.type === "checkbox") {
          reset[f.name] = "false";
        } else {
          reset[f.name] = f.defaultValue ?? "";
        }
      });
      setValues(reset);
    } else if (!result.configured) {
      setStatus({ type: "unconfigured", message: result.message });
    } else {
      setStatus({ type: "error", message: result.message });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Hidden anti-spam honeypot field for automated bot filtering */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => {
          const isFull = f.type === "textarea" || f.type === "checkbox";
          return (
            <div key={f.name} className={isFull ? "sm:col-span-2" : ""}>
              {f.type === "checkbox" ? (
                <label
                  htmlFor={`${formType}-${f.name}`}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-700 cursor-pointer"
                >
                  <input
                    id={`${formType}-${f.name}`}
                    type="checkbox"
                    checked={values[f.name] === "true"}
                    onChange={(e) => handleChange(f.name, e.target.checked ? "true" : "false")}
                    className="mt-0.5 accent-[#101C35] cursor-pointer shrink-0"
                  />
                  <span>
                    <strong className="text-[#101C35]">{f.label}:</strong> {f.checkboxLabel}
                    {f.required && <span className="text-[#2563EB] ml-1">*</span>}
                  </span>
                </label>
              ) : (
                <>
                  <label htmlFor={`${formType}-${f.name}`} className="block text-sm font-medium text-[#101C35] mb-1.5">
                    {f.label}
                    {f.required && <span className="text-[#2563EB] ml-1">*</span>}
                  </label>
                  {f.type === "textarea" ? (
                    <textarea
                      id={`${formType}-${f.name}`}
                      rows={4}
                      required={f.required}
                      maxLength={3500}
                      placeholder={f.placeholder}
                      value={values[f.name] || ""}
                      onChange={(e) => handleChange(f.name, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101C35] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  ) : f.type === "select" ? (
                    <select
                      id={`${formType}-${f.name}`}
                      value={values[f.name] || ""}
                      onChange={(e) => handleChange(f.name, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101C35] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    >
                      {(f.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`${formType}-${f.name}`}
                      type={f.type}
                      required={f.required}
                      maxLength={300}
                      placeholder={f.placeholder}
                      value={values[f.name] || ""}
                      onChange={(e) => handleChange(f.name, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101C35] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {extraNote && <p className="text-xs text-slate-500">{extraNote}</p>}

      {status && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`rounded-lg border p-3.5 text-sm flex items-start gap-2.5 ${
            status.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : status.type === "unconfigured"
              ? "bg-amber-50 border-amber-200 text-amber-950"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1.5">
            <p>{status.message}</p>
            {(status.type === "unconfigured" || status.type === "error") && (
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subjectPrefix)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C35] underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send directly via email ({SITE_CONFIG.contactEmail})</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="pt-1 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? "Submitting..." : submitLabel}</span>
        </button>
        <span className="text-xs text-slate-500">
          Delivered to owner inbox: {SITE_CONFIG.contactEmail}
        </span>
      </div>
    </form>
  );
}
