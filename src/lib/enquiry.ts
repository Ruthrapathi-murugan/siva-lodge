import { z } from "zod";
import { directBookingDiscount } from "@/data/site";

/** Validation rules for the booking enquiry form (used on the server). */
export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s-]{10,16}$/, "Enter a valid phone number"),
    email: z.union([z.literal(""), z.email("Enter a valid email address")]),
    checkIn: z.iso.date("Choose a check-in date"),
    checkOut: z.iso.date("Choose a check-out date"),
    guests: z.coerce.number<string>().int().min(1, "At least 1 guest").max(20, "For groups over 20, please call us"),
    room: z.string().trim().max(100),
    message: z.string().trim().max(1000, "Message is too long (max 1000 characters)"),
  })
  .refine((d) => d.checkOut > d.checkIn, {
    path: ["checkOut"],
    error: "Check-out must be after check-in",
  });

export type Enquiry = z.infer<typeof enquirySchema>;

export const enquiryFields = ["name", "phone", "email", "checkIn", "checkOut", "guests", "room", "message"] as const;
export type EnquiryField = (typeof enquiryFields)[number];

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<EnquiryField, string[]>>;
  /** Echoed back so the form keeps what the guest typed after an error. */
  values?: Partial<Record<EnquiryField, string>>;
  /** Pre-filled WhatsApp link with the enquiry details. */
  whatsappUrl?: string;
};

export function enquiryToText(e: Enquiry) {
  return [
    `New room enquiry`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    `Check-in: ${e.checkIn}`,
    `Check-out: ${e.checkOut}`,
    `Guests: ${e.guests}`,
    e.room && `Room: ${e.room}`,
    e.message && `Message: ${e.message}`,
    `Offer: Direct booking, ${directBookingDiscount}% off`,
  ]
    .filter(Boolean)
    .join("\n");
}
