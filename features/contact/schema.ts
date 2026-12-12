import { z } from "zod";

// Patterns for identifiers the brief says must never be sent through the form.
const PAN = /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i;
const AADHAAR = /\b\d{4}\s?\d{4}\s?\d{4}\b/;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .regex(/^[0-9+()\-\s]*$/, "Use digits, spaces, +, - or brackets only.")
    .optional()
    .transform((v) => v || undefined),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters).")
    .max(2000, "Please keep the message under 2,000 characters.")
    .refine((m) => !PAN.test(m) && !AADHAAR.test(m), {
      message:
        "Please remove PAN or Aadhaar numbers. Do not send identity numbers through this form.",
    }),
  consent: z.literal("on", {
    error: "Please confirm you have read the privacy notice.",
  }),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<EnquiryField, string>> }
  | { status: "disabled" | "rate-limited" | "rejected" | "error" }
  | { status: "sent" };

/** Minimum time a person takes to fill the form; faster submissions are treated as automated. */
export const MIN_FILL_MS = 3000;
