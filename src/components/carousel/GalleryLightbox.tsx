"use client";

import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import { Photo } from "@/components/Photo";
import { useCarousel } from "./useCarousel";
import { ArrowButton } from "./Controls";
import { delay } from "@/lib/motion";

type Item = { src?: string; alt: string; caption: string };

/** Photo grid; tapping a photo opens a full-screen, swipeable viewer. */
export function GalleryLightbox({ items }: { items: Item[] }) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.caption} data-reveal="zoom" style={delay((i % 4) * 90)}>
            <button
              type="button"
              onClick={() => setOpenAt(i)}
              className="group block w-full text-left"
              aria-label={`View ${item.caption} full screen`}
            >
              <span className="relative block overflow-hidden rounded-2xl">
                <Photo
                  src={item.src}
                  alt={item.alt}
                  className="aspect-square"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-cream opacity-0 transition duration-300 group-hover:bg-ink/40 group-hover:opacity-100">
                  <Expand className="size-7 scale-75 transition duration-300 group-hover:scale-100" aria-hidden />
                </span>
              </span>
              <span className="mt-3 block font-display text-lg text-ink/80 transition group-hover:text-primary">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {openAt !== null && <Viewer items={items} startIndex={openAt} onClose={() => setOpenAt(null)} />}
    </>
  );
}

function Viewer({ items, startIndex, onClose }: { items: Item[]; startIndex: number; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { emblaRef, selected, prev, next } = useCarousel({ options: { loop: true, startIndex } });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden"; // stop the page behind from scrolling
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
      aria-label="Photo viewer"
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none animate-fade-in bg-ink/95 p-0 text-cream backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <p className="text-sm text-cream/70 tabular-nums" aria-live="polite">
            {selected + 1} / {items.length} · <span className="text-cream">{items[selected]?.caption}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
            className="grid size-11 place-items-center rounded-full bg-cream/10 transition hover:rotate-90 hover:bg-cream/25"
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>

        <div className="relative flex-1">
          <div ref={emblaRef} className="embla-viewport h-full">
            <div className="embla-container h-full">
              {items.map((item, i) => (
                <div key={i} className="embla-slide grid h-full basis-full place-items-center px-4 pb-6 sm:px-20">
                  <Photo
                    src={item.src}
                    alt={item.alt}
                    sizes="100vw"
                    fit="contain"
                    className={`h-full max-h-[calc(100dvh-8rem)] w-full max-w-5xl rounded-xl ${i === startIndex ? "animate-zoom-in" : ""}`}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-1/2 left-4 hidden -translate-y-1/2 sm:block">
            <ArrowButton dir="prev" onClick={prev} tone="light" />
          </div>
          <div className="absolute top-1/2 right-4 hidden -translate-y-1/2 sm:block">
            <ArrowButton dir="next" onClick={next} tone="light" />
          </div>
        </div>
      </div>
    </dialog>
  );
}
