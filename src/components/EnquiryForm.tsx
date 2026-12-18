"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send, TriangleAlert } from "lucide-react";
import { sendEnquiry } from "@/app/contact/actions";
import type { EnquiryField, EnquiryState } from "@/lib/enquiry";

const initialState: EnquiryState = { status: "idle", message: "" };

export function EnquiryForm({ roomNames }: { roomNames: string[] }) {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);

  const v = (f: EnquiryField) => state.values?.[f];
  const err = (f: EnquiryField) => state.errors?.[f]?.[0];

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-whatsapp/30 bg-whatsapp/5 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-whatsapp" aria-hidden />
        <p className="mt-4 text-lg font-semibold text-ink">{state.message}</p>
        {state.whatsappUrl && (
          <a
            href={state.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp mt-6"
          >
            <MessageCircle className="size-5" aria-hidden /> Also send on WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-5">
      {/* Honeypot (hidden from people, visible to spam bots) */}
      <div className="hidden" aria-hidden>
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={err("name")}>
          <input id="name" name="name" required autoComplete="name" defaultValue={v("name")} className="field" aria-invalid={!!err("name")} aria-describedby="name-error" />
        </Field>
        <Field label="Phone number" name="phone" error={err("phone")}>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91" defaultValue={v("phone")} className="field" aria-invalid={!!err("phone")} aria-describedby="phone-error" />
        </Field>
      </div>

      <Field label="Email (optional)" name="email" error={err("email")}>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={v("email")} className="field" aria-invalid={!!err("email")} aria-describedby="email-error" />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Check-in" name="checkIn" error={err("checkIn")}>
          <input id="checkIn" name="checkIn" type="date" required defaultValue={v("checkIn")} className="field" aria-invalid={!!err("checkIn")} aria-describedby="checkIn-error" />
        </Field>
        <Field label="Check-out" name="checkOut" error={err("checkOut")}>
          <input id="checkOut" name="checkOut" type="date" required defaultValue={v("checkOut")} className="field" aria-invalid={!!err("checkOut")} aria-describedby="checkOut-error" />
        </Field>
        <Field label="Guests" name="guests" error={err("guests")}>
          <input id="guests" name="guests" type="number" min={1} max={20} required defaultValue={v("guests") ?? "2"} className="field" aria-invalid={!!err("guests")} aria-describedby="guests-error" />
        </Field>
      </div>

      <Field label="Room type" name="room" error={err("room")}>
        <select id="room" name="room" defaultValue={v("room") ?? ""} className="field">
          <option value="">Any / not sure</option>
          {roomNames.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message (optional)" name="message" error={err("message")}>
        <textarea id="message" name="message" rows={4} placeholder="Number of rooms, arrival time, special requests…" defaultValue={v("message")} className="field resize-y" aria-invalid={!!err("message")} aria-describedby="message-error" />
      </Field>

      {state.status === "error" && (
        <div className="flex flex-col gap-3 rounded-xl border border-accent/50 bg-accent-light/30 p-4 text-sm text-ink sm:flex-row sm:items-center sm:justify-between" role="alert">
          <p className="flex gap-2">
            <TriangleAlert className="size-5 shrink-0 text-primary" aria-hidden /> {state.message}
          </p>
          {state.whatsappUrl && (
            <a
              href={state.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-sm shrink-0"
            >
              <MessageCircle className="size-4" aria-hidden /> Send on WhatsApp
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-emerald w-full sm:w-auto"
      >
        {pending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}
        {pending ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
