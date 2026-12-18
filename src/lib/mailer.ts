import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { enquiryToText, type Enquiry } from "./enquiry";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;

export const emailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

/**
 * Emails the enquiry to the lodge. Returns false (and sends nothing) when the
 * SMTP_* settings in .env.local are not filled in.
 */
export async function emailEnquiry(enquiry: Enquiry): Promise<boolean> {
  if (!emailConfigured) {
    console.warn("[enquiry] SMTP is not configured — enquiry was NOT emailed:\n" + enquiryToText(enquiry));
    return false;
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const safeName = enquiry.name.replace(/[\r\n]+/g, " ");

  await transporter.sendMail({
    from: `"${site.name} Website" <${SMTP_USER}>`,
    to: ENQUIRY_TO || SMTP_USER,
    replyTo: enquiry.email || undefined,
    subject: `Room enquiry from ${safeName} (${enquiry.checkIn} → ${enquiry.checkOut})`,
    text: enquiryToText(enquiry),
  });

  return true;
}
