import type { Metadata } from "next";
import { Info } from "lucide-react";
import { rooms, site } from "@/data/site";
import { RoomCard } from "@/components/RoomCard";
import { PageHero } from "@/components/SectionHeading";
import { PageTransition } from "@/components/motion/PageTransition";
import { delay } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Rooms & Tariff",
  description: `AC and non-AC rooms at ${site.name}. See room types, facilities and tariffs.`,
};

export default function RoomsPage() {
  return (
    <PageTransition>
      <PageHero
        title="Rooms & Tariff"
        text="Choose the room that suits you. AC and non-AC rooms for 2, 3 or 4 guests, plus a group stay hall. Every room has a well-furnished bathroom with hot and cold water. Swipe the photos to see more."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {rooms.map((room, i) => (
            <div key={room.slug} data-reveal={i % 2 === 0 ? "left" : "right"} style={delay((i % 2) * 120)}>
              <RoomCard room={room} detailed />
            </div>
          ))}
        </div>

        <div data-reveal="up" className="mt-10 flex gap-3 rounded-2xl border border-accent/40 bg-accent-light/30 p-5 text-sm text-ink/80">
          <Info className="mt-0.5 size-5 shrink-0 text-accent-dark" aria-hidden />
          {/* TODO: confirm these notes with the lodge */}
          <p>
            Tariffs are per room per night and may change during festivals and peak season. Check-in from{" "}
            {site.checkIn}, check-out by {site.checkOut}. A valid photo ID is required for every adult guest.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
