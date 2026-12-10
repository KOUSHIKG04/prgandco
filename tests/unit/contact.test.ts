import { describe, expect, it, vi } from "vitest";
import { handleEnquiry } from "@/features/contact/handle-enquiry";
import { createRateLimiter } from "@/features/contact/rate-limit";
import { enquirySchema } from "@/features/contact/schema";

const NOW = 1_800_000_000_000;

function form(overrides: Record<string, string | undefined> = {}) {
  const values: Record<string, string | undefined> = {
    name: "Asha Rao",
    email: "asha@example.com",
    phone: "",
    message: "I would like to know about audit services.",
    consent: "on",
    website: "",
    startedAt: String(NOW - 10_000),
    ...overrides,
  };
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) if (v !== undefined) fd.set(k, v);
  return fd;
}

const allowAll = () => true;
const sentOk = vi.fn(async () => ({ ok: true as const }));

describe("enquirySchema", () => {
  it("rejects PAN and Aadhaar numbers in the message", () => {
    const base = { name: "Asha", email: "a@example.com", consent: "on" };
    expect(enquirySchema.safeParse({ ...base, message: "My PAN is ABCDE1234F please" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...base, message: "Aadhaar 1234 5678 9012 here" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...base, message: "A normal question about GST." }).success).toBe(true);
  });

  it("treats an empty phone as absent", () => {
    const r = enquirySchema.parse({ name: "Asha", email: "a@example.com", phone: "", message: "Hello there, a question.", consent: "on" });
    expect(r.phone).toBeUndefined();
  });
});

describe("handleEnquiry", () => {
  const deps = { enabled: true, ip: "1.1.1.1", now: NOW, allow: allowAll, deliver: sentOk };

  it("sends nothing while the form is disabled", async () => {
    const deliver = vi.fn();
    expect(await handleEnquiry(form(), { ...deps, enabled: false, deliver })).toEqual({ status: "disabled" });
    expect(deliver).not.toHaveBeenCalled();
  });

  it("rejects a filled honeypot or a too-fast submission", async () => {
    expect((await handleEnquiry(form({ website: "spam" }), deps)).status).toBe("rejected");
    expect((await handleEnquiry(form({ startedAt: String(NOW - 500) }), deps)).status).toBe("rejected");
    expect((await handleEnquiry(form({ startedAt: "" }), deps)).status).toBe("rejected");
  });

  it("returns field errors for invalid input", async () => {
    const r = await handleEnquiry(form({ email: "nope", consent: undefined }), deps);
    expect(r.status).toBe("invalid");
    if (r.status === "invalid") {
      expect(r.errors.email).toBeDefined();
      expect(r.errors.consent).toBeDefined();
    }
  });

  it("reports rate limiting", async () => {
    expect((await handleEnquiry(form(), { ...deps, allow: () => false })).status).toBe("rate-limited");
  });

  it("reports success only when delivery succeeds", async () => {
    expect(await handleEnquiry(form(), deps)).toEqual({ status: "sent" });
    const failed = async () => ({ ok: false as const, reason: "not-configured" as const });
    expect(await handleEnquiry(form(), { ...deps, deliver: failed })).toEqual({ status: "error" });
  });

  it("does not claim delivery when no email provider is configured", async () => {
    // Real deliverEnquiry with no RESEND_* variables set.
    const { deliver: _ignored, ...rest } = deps;
    void _ignored;
    expect(await handleEnquiry(form(), rest)).toEqual({ status: "error" });
  });
});

describe("rate limiter", () => {
  it("allows the limit per window, then blocks until the window resets", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 10)).toBe(true);
    expect(allow("ip", 20)).toBe(false);
    expect(allow("other", 20)).toBe(true);
    expect(allow("ip", 1000)).toBe(true);
  });
});
