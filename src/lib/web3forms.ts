import { SITE_CONFIG } from "../config/siteConfig";

export interface Web3FormPayload {
  subject: string;
  fromName: string;
  replyTo: string;
  formType: string;
  fields: Record<string, string>;
}

export interface Web3FormResult {
  ok: boolean;
  configured: boolean;
  message: string;
}

export async function submitToWeb3Forms(payload: Web3FormPayload): Promise<Web3FormResult> {
  const accessKey = SITE_CONFIG.web3forms.accessKey;

  if (!accessKey) {
    return {
      ok: false,
      configured: false,
      message: `Form submission service is not configured right now. Please email your inquiry directly to ${SITE_CONFIG.contactEmail}.`,
    };
  }

  try {
    const safeFields: Record<string, string> = {};
    for (const [k, v] of Object.entries(payload.fields)) {
      safeFields[k] = typeof v === "string" ? v.trim().slice(0, 4000) : "";
    }

    const response = await fetch(SITE_CONFIG.web3forms.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: payload.subject.slice(0, 180),
        from_name: payload.fromName.slice(0, 120),
        email: payload.replyTo.slice(0, 160),
        form_type: payload.formType,
        botcheck: "",
        ...safeFields,
      }),
    });

    let data: { success?: boolean; message?: string } | null = null;
    try {
      data = (await response.json()) as { success?: boolean; message?: string };
    } catch {
      data = null;
    }

    if (!response.ok || data?.success !== true) {
      return {
        ok: false,
        configured: true,
        message:
          data?.message ||
          `Submission failed (HTTP ${response.status || "error"}). Please verify your details and try again or email ${SITE_CONFIG.contactEmail}.`,
      };
    }

    return {
      ok: true,
      configured: true,
      message:
        data.message ||
        `Submitted successfully. Your inquiry has been delivered to ${SITE_CONFIG.contactEmail}.`,
    };
  } catch {
    return {
      ok: false,
      configured: true,
      message: `Network error reaching the submission service. No request was sent—please try again or email ${SITE_CONFIG.contactEmail}.`,
    };
  }
}
