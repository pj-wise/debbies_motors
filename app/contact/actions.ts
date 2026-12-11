"use server";

import { z } from "zod";
import {
  careersSchema,
  inquirySchema,
  referencesSchema,
  type ActionResult,
  type FormKind,
} from "@/lib/schemas";

const schemas = {
  inquiry: inquirySchema,
  careers: careersSchema,
  references: referencesSchema,
} as const;

const successMessages: Record<FormKind, string> = {
  inquiry:
    "Thank you. Your inquiry has been received, and a new customer registration form will follow by email.",
  careers: "Thank you. Your application has been received.",
  references: "Thank you. The references have been received and filed with the application.",
};

/**
 * Single server action for all three contact pathways.
 * The client posts FormData with a JSON `payload` field and, for careers, a `cv` file.
 */
export async function submitContact(kind: FormKind, formData: FormData): Promise<ActionResult> {
  if (!(kind in schemas)) return { ok: false, message: "Unknown form." };

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(String(formData.get("payload") ?? "{}"));
  } catch {
    return { ok: false, message: "We couldn't read that submission. Please try again." };
  }
  if (kind === "careers") raw.cv = formData.get("cv");

  // Honeypot: pretend success so bots learn nothing.
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return { ok: true, message: successMessages[kind] };
  }

  const schema: z.ZodType<Record<string, unknown>> = schemas[kind];
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await deliver(kind, parsed.data);
  } catch (error) {
    console.error(`[contact:${kind}] delivery failed`, error);
    return {
      ok: false,
      message:
        "Something went wrong sending your message. Please email info@debbiemotors.com directly.",
    };
  }

  return { ok: true, message: successMessages[kind] };
}

/**
 * TODO(email): wire up the email provider before launch, e.g. Resend:
 *
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: "Debbie Motors Website <web@debbiemotors.com>",
 *     to: "info@debbiemotors.com",
 *     replyTo: data.email ?? data.candidateEmail,
 *     subject: `[${kind}] ${data.name ?? data.candidateName}`,
 *     text: formatted,
 *     attachments: kind === "careers"
 *       ? [{ filename: data.cv.name, content: Buffer.from(await data.cv.arrayBuffer()) }]
 *       : undefined,
 *   });
 *
 * Also consider rate limiting (e.g. by IP via headers()) before going live.
 */
async function deliver(kind: FormKind, data: Record<string, unknown>) {
  const summary = Object.fromEntries(
    Object.entries(data).map(([k, v]) =>
      v instanceof File ? [k, `${v.name} (${Math.round(v.size / 1024)} KB)`] : [k, v],
    ),
  );
  console.info(`[contact:${kind}] TODO deliver via email provider`, summary);
}
