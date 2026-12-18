import { ArrowRight, BedDouble, Check, Snowflake, Users } from "lucide-react";
import { formatPrice, type Room } from "@/data/site";
import { Photo } from "./Photo";
import { BookNowButton } from "./booking/BookingModal";
import { RoomPhotos } from "./carousel/RoomPhotos";

/**
 * `detailed` (Rooms page): swipeable photo slider + full feature list.
 * Otherwise (home page carousel): first photo only, so it doesn't fight the outer carousel's swipe.
 */
export function RoomCard({ room, detailed = false }: { room: Room; detailed?: boolean }) {
  const images = room.images ?? [];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-dark/70 bg-white transition duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_50px_-28px] hover:shadow-ink/40">
      <div className="relative">
        {detailed ? (
          <RoomPhotos images={images} name={room.name} />
        ) : (
          <Photo src={images[0]} alt={room.name} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw" />
        )}
        {room.ac && (
          <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 rounded-[3px] bg-primary/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.15em] text-accent uppercase backdrop-blur">
            <Snowflake className="size-3.5 transition-transform duration-700 group-hover:rotate-180" aria-hidden /> AC
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-semibold text-ink transition group-hover:text-primary">{room.name}</h3>
        <p className="mt-1 text-sm text-muted">{room.description}</p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/80">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-4 text-accent-dark" aria-hidden /> Up to {room.guests} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="size-4 text-accent-dark" aria-hidden /> {room.bed}
          </span>
        </div>

        {detailed && (
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-ink/80">
            {room.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <Check className="size-4 shrink-0 text-accent-dark" aria-hidden /> {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-muted uppercase">From</span>
            <span className="font-display text-3xl font-semibold text-primary">{formatPrice(room.price)}</span>
            <span className="text-sm text-muted"> / night</span>
          </p>
          <BookNowButton
            room={room.name}
            className="group/btn btn btn-emerald btn-sm"
          >
            Book Now
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </BookNowButton>
        </div>
      </div>
    </article>
  );
}
