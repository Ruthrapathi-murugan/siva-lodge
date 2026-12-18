import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";

/** Always-visible call + WhatsApp buttons (bottom-right). */
export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a
        href={whatsappLink(`Hi ${site.name}, I'd like to enquire about a room.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative grid size-14 animate-zoom-in place-items-center rounded-full bg-whatsapp text-white shadow-lg transition hover:scale-110 [animation-delay:800ms]"
      >
        {/* attention pulse */}
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" aria-hidden />
        <MessageCircle className="relative size-7 transition group-hover:rotate-12" aria-hidden />
        <span className="pointer-events-none absolute right-full mr-3 hidden rounded-lg bg-ink px-3 py-1.5 text-sm font-medium whitespace-nowrap text-cream opacity-0 shadow transition group-hover:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
      </a>
      <a
        href={`tel:${site.phoneHref}`}
        aria-label={`Call ${site.phone}`}
        className="grid size-14 animate-zoom-in place-items-center rounded-full bg-primary text-cream shadow-lg transition hover:scale-110 [animation-delay:950ms] md:hidden"
      >
        <Phone className="size-6" aria-hidden />
      </a>
    </div>
  );
}
