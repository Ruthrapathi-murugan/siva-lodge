"use server";

import { z } from "zod";
import { site, whatsappLink } from "@/data/site";
import { enquiryFields, enquirySchema, enquiryToText, type EnquiryField, type EnquiryState } from "@/lib/enquiry";
import { emailEnquiry } from "@/lib/mailer";

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field; bots usually do.
  if (formData.get("website")) {
    return { status: "success", message: "Thank you! We'll get back to you shortly." };
  }

  const values = Object.fromEntries(
    enquiryFields.map((f) => [f, String(formData.get(f) ?? "")]),
  ) as Record<EnquiryField, string>;

  const parsed = enquirySchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const whatsappUrl = whatsappLink(enquiryToText(parsed.data));

  let emailed = false;
  try {
    emailed = await emailEnquiry(parsed.data);
  } catch (err) {
    console.error("[enquiry] Failed to send email", err);
  }

  if (emailed) {
    return {
      status: "success",
      message: `Thank you, ${parsed.data.name}! We've received your enquiry and will call you on ${parsed.data.phone} shortly.`,
      whatsappUrl,
    };
  }

  // Email isn't set up (or failed) — don't pretend it was delivered.
  return {
    status: "error",
    message: `Almost done! Tap "Send on WhatsApp" to send these details to us, or call ${site.phone}.`,
    values,
    whatsappUrl,
  };
}
