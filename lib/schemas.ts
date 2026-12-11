import { z } from "zod";

/**
 * Shared Zod schemas: used by React Hook Form on the client and re-validated in
 * the server action, so the two can never drift apart.
 */

/** Honeypot: real users never see or fill this field. */
const honeypot = z.string().max(0, "Spam detected").optional().default("");

const name = z.string().trim().min(2, "Please enter your full name").max(120);
const email = z.email("Please enter a valid email address").trim().max(200);
const optionalPhone = z
  .string()
  .trim()
  .max(40)
  .refine((v) => v === "" || /^[+()\d\s.-]{7,}$/.test(v), "Please enter a valid phone number")
  .optional()
  .default("");

export const inquiryTopics = [
  "Consultation",
  "Mechanical / technical assistance",
  "Diagnostics & electronics",
  "Restoration or custom work",
  "Pre-purchase inspection",
  "Importation or smog compliance",
  "Mobile or event support",
  "Something else",
] as const;

export const inquirySchema = z.object({
  name,
  email,
  phone: optionalPhone,
  vehicle: z.string().trim().max(160).optional().default(""),
  topic: z.enum(inquiryTopics, { error: "Please choose a topic" }),
  location: z.string().trim().max(200).optional().default(""),
  message: z
    .string()
    .trim()
    .min(20, "A sentence or two about the car and the work helps (20+ characters)")
    .max(4000),
  website: honeypot,
});

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

const cvFile = z
  .instanceof(File, { error: "Please attach your CV" })
  .refine((f) => f.size > 0, "Please attach your CV")
  .refine((f) => f.size <= CV_MAX_BYTES, "CV must be 5 MB or smaller")
  .refine(
    (f) => (CV_TYPES as readonly string[]).includes(f.type) || /\.(pdf|docx?)$/i.test(f.name),
    "CV must be a PDF or Word document",
  );

export const careersSchema = z.object({
  name,
  email,
  phone: optionalPhone,
  specialty: z.string().trim().max(160).optional().default(""),
  statement: z.string().trim().min(50, "Please write a brief statement (50+ characters)").max(3000),
  cv: cvFile,
  website: honeypot,
});

const reference = z.object({
  name: z.string().trim().min(2, "Referee name is required").max(120),
  relationship: z.string().trim().max(120).optional().default(""),
  contact: z.string().trim().min(5, "Add an email or phone number").max(200),
});

export const referencesSchema = z.object({
  candidateName: name,
  candidateEmail: email,
  submittedBy: z.enum(["candidate", "referee"], { error: "Please choose one" }),
  references: z.array(reference).length(3, "Please provide three references"),
  notes: z.string().trim().max(2000).optional().default(""),
  website: honeypot,
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type CareersInput = z.input<typeof careersSchema>;
export type ReferencesInput = z.input<typeof referencesSchema>;

export type FormKind = "inquiry" | "careers" | "references";

export type ActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };
