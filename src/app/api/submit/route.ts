import { NextRequest, NextResponse } from "next/server";
import { ClientSecretCredential } from "@azure/identity";
import { Client } from "@microsoft/microsoft-graph-client";
import { TokenCredentialAuthenticationProvider } from "@microsoft/microsoft-graph-client/authProviders/azureTokenCredentials/index.js";

const TENANT_ID = process.env.AZURE_TENANT_ID!;
const CLIENT_ID = process.env.AZURE_CLIENT_ID!;
const CLIENT_SECRET = process.env.AZURE_CLIENT_SECRET!;
const SENDER = process.env.MAIL_SENDER || "info@publixinsurance.com";
const REPLY_TO = process.env.MAIL_REPLY_TO || "ryan@publixinsurance.com";
const RECIPIENTS = (process.env.MAIL_RECIPIENTS || "alamba@publixinsurance.com,bbedi@publixinsurance.com,ryan@publixinsurance.com")
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY;

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    console.error("TURNSTILE_SECRET_KEY is not configured");
    return false;
  }
  if (!token) return false;

  const body = new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token });
  if (ip) body.append("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { success: boolean; "error-codes"?: string[] };
    if (!data.success) {
      console.warn("Turnstile verification failed:", data["error-codes"]);
    }
    return data.success;
  } catch (err) {
    console.error("Turnstile verification request failed:", err);
    return false;
  }
}

function getGraphClient() {
  const credential = new ClientSecretCredential(TENANT_ID, CLIENT_ID, CLIENT_SECRET);
  const authProvider = new TokenCredentialAuthenticationProvider(credential, {
    scopes: ["https://graph.microsoft.com/.default"],
  });
  return Client.initWithMiddleware({ authProvider });
}

type FormField = { label: string; value: string };

// ── Internal notification email (sent to agency) ──

function buildInternalHtml(formType: string, fields: FormField[]): string {
  const rows = fields
    .map(
      (f) =>
        `<tr><td style="padding:8px 12px;font-weight:600;vertical-align:top;border-bottom:1px solid #eee;width:200px">${f.label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${f.value.replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1e40af;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
        <h2 style="margin:0;font-size:20px">${formType}</h2>
        <p style="margin:4px 0 0;font-size:13px;opacity:.8">publixinsurance.com — ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e5e7eb;border-top:none">
        ${rows}
      </table>
      <div style="padding:16px 24px;background:#f9fafb;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;font-size:12px;color:#6b7280">
        Submitted via Publix Insurance website
      </div>
    </div>
  `;
}

// ── Auto-reply confirmation email (sent to customer) ──

const confirmationContent: Record<string, { subject: string; heading: string; body: string }> = {
  "Report a Claim": {
    subject: "Your Claim Has Been Received — Publix Insurance",
    heading: "We've Received Your Claim",
    body: "Our team has received your claim report and will begin processing it immediately. A member of our team will be in touch shortly to guide you through the next steps. If you need urgent assistance, please call us directly.",
  },
  "Policy Change Request": {
    subject: "Policy Change Request Received — Publix Insurance",
    heading: "Your Policy Change Request",
    body: "We've received your request to update your policy. Our team will review the changes and follow up with you within one business day. If the change is urgent, please don't hesitate to call us.",
  },
  "Policy Review Request": {
    subject: "Policy Review Scheduled — Publix Insurance",
    heading: "Your Policy Review Request",
    body: "Thank you for requesting a policy review. One of our licensed agents will reach out to schedule your review using your preferred meeting method. We look forward to making sure your coverage is right for you.",
  },
  "Proof of Insurance Request": {
    subject: "Proof of Insurance Request Received — Publix Insurance",
    heading: "We're Preparing Your Documents",
    body: "We've received your request for proof of insurance. Our team will prepare your documents and deliver them using your chosen method within one business day. If you need them sooner, give us a call.",
  },
  "Update Contact Info": {
    subject: "Contact Info Update Received — Publix Insurance",
    heading: "Your Update Is Being Processed",
    body: "We've received your request to update your contact information. Our team will process the change and confirm once it's complete. You should hear from us within one business day.",
  },
  "Free Consultation Request": {
    subject: "Consultation Request Received — Publix Insurance",
    heading: "Your Free Consultation",
    body: "Thank you for your interest in a free insurance consultation. One of our experienced agents will reach out to schedule a time that works for you. We look forward to helping you explore your options.",
  },
  "Refer a Friend": {
    subject: "Thanks for the Referral! — Publix Insurance",
    heading: "Thank You for Your Referral",
    body: "We truly appreciate you referring a friend to Publix Insurance. There's no greater compliment! We'll reach out to your friend with the same care and dedication you've come to expect from us.",
  },
  "Exotic Snack Guys — New Store Intake": {
    subject: "New Store Intake Received — Publix Insurance",
    heading: "We've Received Your New Store Details",
    body: "Thank you for submitting your new Exotic Snack Guys store information. Your dedicated Publix Insurance agent will review your details and reach out within one business day to finalize coverage before your doors open.",
  },
  "Contact Us": {
    subject: "We've Received Your Message — Publix Insurance",
    heading: "Thanks for Reaching Out",
    body: "We've received your message and a member of our team will get back to you within 24 hours. If your matter is urgent, please call us directly.",
  },
  "Residential Quote Request": {
    subject: "Quote Request Received — Publix Insurance",
    heading: "We're Working on Your Quote",
    body: "Thank you for requesting a quote. One of our licensed agents will review your information and reach out within one business day with competitive options from our carriers. If you need it sooner, give us a call.",
  },
  "Commercial Quote Request": {
    subject: "Commercial Quote Request Received — Publix Insurance",
    heading: "We're Reviewing Your Business Details",
    body: "Thank you for your commercial insurance inquiry. One of our commercial specialists will review your information and contact you within one business day with options for your business.",
  },
};

const defaultConfirmation = {
  subject: "We've Received Your Request — Publix Insurance",
  heading: "Thank You for Your Submission",
  body: "We've received your request and will get back to you within one business day. If you need immediate help, please call us directly.",
};

function buildConfirmationHtml(formType: string, customerName: string): string {
  const c = confirmationContent[formType] || defaultConfirmation;

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1e40af;padding:24px;border-radius:12px 12px 0 0;text-align:center">
        <h1 style="margin:0;color:#fff;font-size:22px">Publix Insurance Agency</h1>
      </div>
      <div style="background:#fff;border:1px solid #e5e7eb;border-top:none;padding:32px 24px">
        <h2 style="margin:0 0 16px;color:#111827;font-size:20px">${c.heading}</h2>
        ${customerName ? `<p style="margin:0 0 16px;color:#374151">Hi ${customerName},</p>` : ""}
        <p style="margin:0 0 24px;color:#374151;line-height:1.6">${c.body}</p>
        <div style="background:#eff6ff;border-radius:8px;padding:16px;margin-bottom:24px">
          <p style="margin:0;font-weight:600;color:#1e40af;font-size:14px">Need help right away?</p>
          <p style="margin:4px 0 0;color:#1e40af;font-size:14px">Call us at <a href="tel:6305500150" style="color:#1e40af;font-weight:600">(630) 550-0150</a></p>
          <p style="margin:4px 0 0;color:#1e40af;font-size:14px">Mon–Fri 9:00 AM – 6:00 PM</p>
        </div>
      </div>
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;padding:16px 24px;text-align:center">
        <p style="margin:0;color:#6b7280;font-size:12px">Publix Insurance Agency · 201 E Army Trail Rd, Ste 210 · Bloomingdale, IL 60108</p>
        <p style="margin:4px 0 0;color:#6b7280;font-size:12px"><a href="https://www.publixinsurance.com" style="color:#2563eb">publixinsurance.com</a></p>
      </div>
    </div>
  `;
}

function findCustomerEmail(fields: FormField[]): string | null {
  const emailKeys = [
    "your_email_address",
    "your_email",
    "email_address",
    "email",
    "contact_email_address",
  ];
  for (const key of emailKeys) {
    const match = fields.find((f) => f.label === key);
    if (match && match.value.includes("@")) return match.value;
  }
  return null;
}

function findCustomerName(fields: FormField[]): string {
  const nameKeys = [
    "your_name",
    "full_name",
    "name",
    "owner_name",
    "name_of_business",
    "contactName",
    "first_name",
  ];
  for (const key of nameKeys) {
    const match = fields.find((f) => f.label === key);
    if (match && match.value.trim()) return match.value.trim().split(" ")[0];
  }
  return "";
}

// ── Main handler ──

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    const clientIp =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      null;

    let formType = "Website Form Submission";
    let fields: FormField[] = [];
    let turnstileToken = "";
    const attachments: { name: string; contentType: string; contentBytes: string }[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      formType = (formData.get("_formType") as string) || formType;
      turnstileToken = (formData.get("cf-turnstile-response") as string) || "";

      for (const [key, value] of formData.entries()) {
        if (key.startsWith("_") || key === "cf-turnstile-response") continue;

        if (value instanceof File && value.size > 0) {
          const buffer = Buffer.from(await value.arrayBuffer());
          attachments.push({
            name: value.name,
            contentType: value.type || "application/octet-stream",
            contentBytes: buffer.toString("base64"),
          });
          fields.push({ label: key, value: `📎 ${value.name} (${(value.size / 1024).toFixed(0)} KB)` });
        } else if (typeof value === "string" && value.trim()) {
          fields.push({ label: key, value });
        }
      }
    } else {
      const body = await req.json();
      formType = body._formType || formType;
      turnstileToken = body["cf-turnstile-response"] || "";
      fields = Object.entries(body)
        .filter(([k]) => !k.startsWith("_") && k !== "cf-turnstile-response")
        .filter(([, v]) => typeof v === "string" && (v as string).trim())
        .map(([k, v]) => ({ label: k, value: v as string }));
    }

    const verified = await verifyTurnstile(turnstileToken, clientIp);
    if (!verified) {
      return NextResponse.json({ error: "Verification failed" }, { status: 403 });
    }

    if (fields.length === 0) {
      return NextResponse.json({ error: "No form data received" }, { status: 400 });
    }

    const client = getGraphClient();

    // 1. Send internal notification to agency
    const internalMessage: Record<string, unknown> = {
      message: {
        subject: `[Publix Insurance] ${formType}`,
        body: {
          contentType: "HTML",
          content: buildInternalHtml(formType, fields),
        },
        toRecipients: RECIPIENTS.map((addr) => ({ emailAddress: { address: addr } })),
      },
      saveToSentItems: false,
    };

    if (attachments.length > 0) {
      (internalMessage.message as Record<string, unknown>).attachments = attachments.map((a) => ({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: a.name,
        contentType: a.contentType,
        contentBytes: a.contentBytes,
      }));
    }

    await client.api(`/users/${SENDER}/sendMail`).post(internalMessage);

    // 2. Send auto-reply confirmation to customer
    const customerEmail = findCustomerEmail(fields);
    if (customerEmail) {
      const customerName = findCustomerName(fields);
      const conf = confirmationContent[formType] || defaultConfirmation;

      const confirmationMessage = {
        message: {
          subject: conf.subject,
          body: {
            contentType: "HTML",
            content: buildConfirmationHtml(formType, customerName),
          },
          toRecipients: [{ emailAddress: { address: customerEmail } }],
          replyTo: [{ emailAddress: { address: REPLY_TO } }],
        },
        saveToSentItems: false,
      };

      await client.api(`/users/${SENDER}/sendMail`).post(confirmationMessage);
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Form submit error:", message);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
