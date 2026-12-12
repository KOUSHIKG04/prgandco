import { deliverEnquiry, type DeliveryResult } from "./deliver";
import { createRateLimiter } from "./rate-limit";
import {
  enquirySchema,
  MIN_FILL_MS,
  type Enquiry,
  type EnquiryField,
  type EnquiryState,
} from "./schema";

const defaultLimiter = createRateLimiter({
  limit: 5,
  windowMs: 10 * 60 * 1000,
});

type Deps = {
  enabled: boolean;
  ip: string;
  now?: number;
  allow?: (key: string, now?: number) => boolean;
  deliver?: (e: Enquiry) => Promise<DeliveryResult>;
};

/** Server-side handling of one form submission. Pure apart from the injected dependencies. */
export async function handleEnquiry(
  formData: FormData,
  deps: Deps,
): Promise<EnquiryState> {
  const {
    enabled,
    ip,
    now = Date.now(),
    allow = defaultLimiter,
    deliver = deliverEnquiry,
  } = deps;

  if (!enabled) return { status: "disabled" };

  // Spam checks: a hidden field people never fill, and a minimum fill time.
  const honeypot = formData.get("website");
  const startedAt = Number(formData.get("startedAt"));
  if (
    (typeof honeypot === "string" && honeypot !== "") ||
    !startedAt ||
    now - startedAt < MIN_FILL_MS
  ) {
    return { status: "rejected" };
  }

  if (!allow(ip, now)) return { status: "rate-limited" };

  const parsed = enquirySchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") ?? "",
    message: formData.get("message") ?? "",
    consent: formData.get("consent") ?? undefined,
  });
  if (!parsed.success) {
    const errors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EnquiryField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", errors };
  }

  const result = await deliver(parsed.data);
  // Deliberately no logging of the enquiry content (personal data).
  return result.ok ? { status: "sent" } : { status: "error" };
}
