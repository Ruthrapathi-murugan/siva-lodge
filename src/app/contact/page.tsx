import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { faqs, fullAddress, rooms, site, whatsappLink } from "@/data/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/motion/PageTransition";
import { delay } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Book a room at ${site.name}. Call, WhatsApp or send an enquiry.`,
};

export default function ContactPage() {
  const contacts = [
    { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneHref}` },
    { icon: Phone, label: "Landline", value: site.landline, href: `tel:${site.landlineHref}` },
    { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Address", value: fullAddress, href: site.mapLink, external: true },
    { icon: Clock, label: "Timings", value: `Check-in ${site.checkIn} · Check-out ${site.checkOut} · Reception open 24 hours` },
  ];

  return (
    <PageTransition>
      <PageHero title="Contact & Booking" text="Send us your dates and we'll confirm availability and tariff." />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
        <div id="enquiry" data-reveal="left" className="scroll-mt-24 rounded-2xl border border-sand-dark/70 bg-white p-6 shadow-[0_24px_50px_-34px] shadow-ink/40 sm:p-10 lg:col-span-3">
          <p className="eyebrow">Book direct · save 10%</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink">Booking enquiry</h2>
          <p className="mt-1 mb-6 text-sm text-muted">We usually reply within a few hours.</p>
          <EnquiryForm roomNames={rooms.map((r) => r.name)} />
        </div>

        <div data-reveal="right" style={delay(120)} className="space-y-6 lg:col-span-2">
          <ul className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="group flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-accent/60 text-accent-dark transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="text-sm text-muted hover:text-primary"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="overflow-hidden rounded-2xl border border-sand-dark/70 bg-sand">
            {site.mapEmbedUrl ? (
              <iframe
                src={site.mapEmbedUrl}
                title={`Map showing ${site.name}`}
                className="aspect-[4/3] w-full"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="grid aspect-[4/3] place-items-center p-6 text-center text-muted hover:text-primary"
              >
                <span>
                  <MapPin className="mx-auto size-8" aria-hidden />
                  <span className="mt-2 block text-sm font-medium">Open in Google Maps</span>
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div data-reveal="up">
            <SectionHeading eyebrow="Good to know" title="Frequently asked questions" />
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} data-reveal="up" style={delay(i * 80)} className="group rounded-xl border border-sand-dark/70 bg-white p-5 transition hover:border-accent/60 open:border-accent/60">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent/60 text-xl text-accent-dark transition duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-accent" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted group-open:animate-slide-down">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
