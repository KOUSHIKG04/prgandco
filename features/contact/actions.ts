"use server";

import { headers } from "next/headers";
import { env } from "@/lib/env";
import { handleEnquiry } from "./handle-enquiry";
import type { EnquiryState } from "./schema";

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  return handleEnquiry(formData, { enabled: env.contactFormEnabled, ip });
}
