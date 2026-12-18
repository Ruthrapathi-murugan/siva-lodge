import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t-2 border-accent/60 bg-primary-dark text-cream/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-semibold text-cream">{site.name}</p>
          <p className="mt-1 text-[10px] font-medium tracking-[0.35em] text-accent uppercase">Palani · Tamil Nadu</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{site.description}</p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">Reach us</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={site.mapLink} target="_blank" rel="noreferrer" className="hover:text-accent">
                {fullAddress}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={`tel:${site.phoneHref}`} className="hover:text-accent">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>
                Check-in {site.checkIn} · Check-out {site.checkOut}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-accent/20 py-6 text-center text-xs tracking-wide text-cream/50">
        © {site.name}. All rights reserved.
        <span className="mx-2" aria-hidden>
          ·
        </span>
        Created by{" "}
        <a
          href="https://www.ruthradigitalsolutions.com"
          target="_blank"
          rel="noopener"
          className="font-medium text-cream/70 underline-offset-2 transition hover:text-accent hover:underline"
        >
          Ruthra Digital Solutions
        </a>
      </div>
    </footer>
  );
}
