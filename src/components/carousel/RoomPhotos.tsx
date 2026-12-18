"use client";

import { Photo } from "@/components/Photo";
import { useCarousel } from "./useCarousel";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SIZES = "(min-width: 768px) 50vw, 100vw";

/** Swipeable photo strip for a room card. Shows 3 placeholders until real photos are added. */
export function RoomPhotos({ images, name }: { images: string[]; name: string }) {
  const list: (string | undefined)[] = images.length ? images : [undefined, undefined, undefined];
  const { emblaRef, selected, prev, next, scrollTo } = useCarousel({ options: { loop: true } });

  if (list.length === 1) {
    return <Photo src={list[0]} alt={name} className="aspect-[4/3]" sizes={SIZES} />;
  }

  return (
    <div className="group/photos relative" role="region" aria-roledescription="carousel" aria-label={`${name} photos`}>
      <div ref={emblaRef} className="embla-viewport">
        <div className="embla-container">
          {list.map((src, i) => (
            <div key={i} className="embla-slide basis-full" role="group" aria-label={`Photo ${i + 1} of ${list.length}`}>
              <Photo src={src} alt={`${name} — photo ${i + 1}`} className="aspect-[4/3]" sizes={SIZES} />
            </div>
          ))}
        </div>
      </div>

      {(["prev", "next"] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          onClick={dir === "prev" ? prev : next}
          aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
          className={`absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-ink shadow transition hover:bg-white focus-visible:opacity-100 sm:opacity-0 sm:group-hover/photos:opacity-100 ${
            dir === "prev" ? "left-3" : "right-3"
          }`}
        >
          {dir === "prev" ? <ChevronLeft className="size-5" aria-hidden /> : <ChevronRight className="size-5" aria-hidden />}
        </button>
      ))}

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
        {list.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === selected ? "true" : undefined}
            className={`h-1.5 rounded-full bg-white shadow transition-all duration-300 ${i === selected ? "w-6" : "w-1.5 opacity-60"}`}
          />
        ))}
      </div>
    </div>
  );
}
