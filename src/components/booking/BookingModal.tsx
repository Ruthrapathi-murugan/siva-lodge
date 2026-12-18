"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ArrowRight, BadgePercent, ExternalLink, MessageCircle, Phone, X } from "lucide-react";
import { bookingPlatforms, directBookingDiscount, site, whatsappLink } from "@/data/site";

type OpenBooking = (room?: string) => void;

const BookingContext = createContext<OpenBooking | null>(null);

/** Opens the "Book Now" popup. Optionally pass the room the guest picked. */
export function useBooking() {
  const open = useContext(BookingContext);
  if (!open) throw new Error("useBooking must be used inside <BookingProvider>");
  return open;
}

/** Wrap the site in this once (root layout). It renders the single booking popup. */
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [room, setRoom] = useState<string | undefined>();
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback<OpenBooking>((r) => {
    setRoom(r);
    setIsOpen(true);
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Stop the page behind the popup from scrolling
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [isOpen]);

  const whatsappText = `Hi ${site.name}, I'd like to book ${room ? `the ${room}` : "a room"} with the ${directBookingDiscount}% direct booking offer.\nCheck-in: \nCheck-out: \nGuests: `;

  return (
    <BookingContext.Provider value={open}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        onClose={() => setIsOpen(false)}
        // Click on the dark backdrop closes the popup
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-accent/30 bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/70 backdrop:backdrop-blur-sm open:animate-zoom-in"
      >
        <div className="relative max-h-[90dvh] overflow-y-auto p-5 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-muted transition hover:bg-sand hover:text-ink"
          >
            <X className="size-5" aria-hidden />
          </button>

          <p className="eyebrow">Book your stay</p>
          <h2 id="booking-title" className="mt-2 pr-10 font-display text-3xl font-semibold">
            {room ?? site.name}
          </h2>
          <p className="mt-1 text-sm text-muted">Choose how you&apos;d like to book.</p>

          {/* Direct booking offer */}
          <div className="relative mt-6 overflow-hidden rounded-2xl border border-accent/40 bg-primary p-5 text-cream">
            <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-accent/25 blur-2xl" aria-hidden />
            <span className="inline-flex items-center gap-1.5 rounded-[3px] bg-accent px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-primary-dark">
              <BadgePercent className="size-4" aria-hidden /> {directBookingDiscount}% OFF
            </span>
            <p className="relative mt-3 font-display text-2xl font-semibold">Book direct &amp; save {directBookingDiscount}%</p>
            <p className="relative mt-1 text-sm text-cream/80">
              Book with us directly, no booking site fees. Send a request and we&apos;ll confirm your room.
            </p>
            <div className="relative mt-4 grid gap-2 sm:grid-cols-2">
              <Link
                href="/contact#enquiry"
                onClick={close}
                className="group btn btn-gold btn-sm"
              >
                Book Direct
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <a
                href={whatsappLink(whatsappText)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle className="size-4" aria-hidden /> WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Booking sites */}
          <div className="mt-6 flex items-center gap-3 text-xs font-semibold tracking-wider text-muted uppercase">
            <span className="h-px flex-1 bg-sand-dark" aria-hidden />
            Or book online
            <span className="h-px flex-1 bg-sand-dark" aria-hidden />
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {bookingPlatforms.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-2.5 rounded-xl border border-sand-dark/70 bg-white p-2.5 transition sm:gap-3 sm:p-3 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-ink/10"
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-sm font-bold text-white sm:size-9"
                    style={{ backgroundColor: p.color }}
                    aria-hidden
                  >
                    {p.initial}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13px] font-semibold sm:text-sm">{p.name}</span>
                  <ExternalLink className="hidden size-4 shrink-0 text-muted transition group-hover:text-primary sm:block" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-center text-sm text-muted">
            Prefer to talk?{" "}
            <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <Phone className="size-3.5" aria-hidden /> {site.phone}
            </a>
          </p>
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}

/** A button that opens the booking popup. Style it like any button via className. */
export function BookNowButton({
  room,
  className,
  children,
}: {
  room?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const open = useBooking();
  return (
    <button type="button" onClick={() => open(room)} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}
