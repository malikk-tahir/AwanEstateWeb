"use server";

import { inquirySchema } from "@/lib/validations";

export type InquiryResult =
  | { ok: true }
  | { ok: false; message: string };

/**
 * Receives the landing-page inquiry form.
 * Input is re-validated on the server with the same schema used by the client.
 *
 * TODO: Deliver the inquiry (e.g. send an email or create a CRM lead).
 * Until this is connected, submissions are validated but not stored or sent.
 */
export async function submitInquiry(input: unknown): Promise<InquiryResult> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Please check the highlighted fields and try again." };
  }

  return { ok: true };
}
