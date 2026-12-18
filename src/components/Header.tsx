"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";
import { BookNowButton } from "@/components/booking/BookingModal";
import { navLinks, site } from "@/data/site";

/** Slim emerald info bar above the header (desktop only). Scrolls away; the header stays. */
export function TopBar() {
  return (
    <div className="hidden bg-primary-dark text-[11px] tracking-[0.12em] text-cream/70 uppercase md:block">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-6">
        <p className="flex items-center gap-2">
          <Clock className="size-3.5 text-accent" aria-hidden />
          Check-in {site.checkIn} · Check-out {site.checkOut} · Reception open 24 hours
        </p>
        <div className="flex items-center gap-6">
          <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2 transition hover:text-accent">
            <Phone className="size-3.5 text-accent" aria-hidden /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 normal-case tracking-normal transition hover:text-accent">
            <Mail className="size-3.5 text-accent" aria-hidden /> {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 border-b bg-cream/95 backdrop-blur transition-all duration-300 ${
        scrolled ? "border-accent/30 shadow-[0_10px_30px_-18px] shadow-ink/30" : "border-sand-dark/70"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          {/* Monogram */}
          <span className="relative grid size-11 place-items-center rounded-full border border-accent/70 bg-primary font-display text-2xl leading-none font-semibold text-accent transition duration-500 group-hover:border-accent">
            <span className="absolute inset-1 rounded-full border border-accent/25" aria-hidden />S
          </span>
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold tracking-wide text-primary">{site.name}</span>
            <span className="mt-1 hidden text-[10px] font-medium tracking-[0.35em] text-accent-dark uppercase sm:block">
              Palani · Tamil Nadu
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-3.5 py-2 text-xs font-semibold tracking-[0.18em] uppercase transition hover:text-primary ${
                  active ? "text-primary" : "text-ink/70"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
                {/* animated gold underline */}
                <span
                  className={`absolute inset-x-3.5 bottom-0.5 h-px origin-center bg-accent transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <BookNowButton className="btn btn-gold btn-sm ml-4">Book Now</BookNowButton>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <div onClickCapture={() => setOpen(false)}>
            <BookNowButton className="btn btn-gold btn-sm">Book Now</BookNowButton>
          </div>
          <button
            type="button"
            className="p-2 text-primary"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="block transition duration-300" style={{ transform: open ? "rotate(90deg)" : "none" }}>
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="animate-slide-down border-t border-sand-dark/60 bg-cream px-4 pb-5 md:hidden" aria-label="Mobile">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${i * 50}ms` }}
              className={`block animate-slide-down border-b border-sand-dark/60 py-3.5 text-sm font-semibold tracking-[0.18em] uppercase ${
                isActive(link.href) ? "text-primary" : "text-ink/75"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a href={`tel:${site.phoneHref}`} className="btn btn-emerald mt-5 w-full">
            <Phone className="size-4" aria-hidden />
            Call {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
