"use client";

import { useState } from "react";
import Fade from "embla-carousel-fade";
import { CalendarCheck, ChevronDown, Phone } from "lucide-react";
import { Photo } from "@/components/Photo";
import { BookNowButton } from "@/components/booking/BookingModal";
import { formatPrice, site, type HeroSlide } from "@/data/site";
import { useCarousel } from "./useCarousel";
import { ArrowButton, Dots, PlayPauseButton } from "./Controls";

const DELAY = 6000;

// Shown behind a slide until a real photo is set in site.ts
const placeholderBackgrounds = [
  "bg-[radial-gradient(ellipse_at_top_right,#0f3a2b_0%,#16201c_60%)]",
  "bg-[radial-gradient(ellipse_at_bottom_left,#8a6a22_0%,#16201c_65%)]",
  "bg-[radial-gradient(ellipse_at_top_left,#0a281e_0%,#0d1310_70%)]",
];

export function HeroSlider({ slides, lowestPrice }: { slides: HeroSlide[]; lowestPrice: number }) {
  const [fade] = useState(() => Fade());
  const { emblaRef, selected, snapCount, playing, userPaused, timerKey, prev, next, scrollTo, togglePlay, rootProps } =
    useCarousel({ options: { loop: true, duration: 30 }, autoplayDelay: DELAY, plugins: [fade] });

  return (
    <section
      {...rootProps}
      aria-roledescription="carousel"
      aria-label={`${site.name} highlights`}
      className="relative isolate overflow-hidden bg-ink text-cream"
    >
      <div ref={emblaRef} className="embla-viewport">
        <div className="embla-container">
          {slides.map((slide, i) => {
            const active = i === selected;
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                inert={!active}
                className="embla-slide relative flex min-h-[560px] w-full basis-full items-center sm:min-h-[640px] lg:min-h-[min(88vh,760px)]"
              >
                {/* Background with slow Ken Burns zoom */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                  <div className="absolute inset-0 animate-ken-burns">
                    {slide.image ? (
                      <Photo src={slide.image} alt="" className="size-full" preload={i === 0} />
                    ) : (
                      <div className={`absolute inset-0 ${placeholderBackgrounds[i % placeholderBackgrounds.length]}`} />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/70 to-ink/20" />
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary-dark/80 to-transparent" />
                </div>

                {slide.credit && (
                  <a
                    href={slide.credit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 z-10 rounded bg-ink/40 px-2 py-0.5 text-[10px] text-cream/70 transition hover:text-cream"
                  >
                    {slide.credit.text}
                  </a>
                )}

                {/* Text — re-animates every time the slide becomes active */}
                <div key={active ? `on-${i}` : `off-${i}`} className="mx-auto w-full max-w-6xl px-4 pt-16 pb-36 sm:px-6">
                  <p className={`eyebrow text-accent ${active ? "animate-rise" : ""}`}>
                    {slide.eyebrow}
                  </p>
                  <h2
                    className={`mt-5 max-w-3xl font-display text-5xl leading-[1.05] font-semibold sm:text-7xl ${active ? "animate-rise [animation-delay:120ms]" : ""}`}
                  >
                    {slide.title}
                  </h2>
                  <p className={`mt-6 max-w-xl text-lg leading-relaxed text-cream/80 ${active ? "animate-rise [animation-delay:240ms]" : ""}`}>
                    {slide.text}
                  </p>
                  <div className={`mt-9 flex flex-wrap gap-3 ${active ? "animate-rise [animation-delay:360ms]" : ""}`}>
                    <BookNowButton className="btn btn-gold">
                      <CalendarCheck className="size-4" aria-hidden /> Book Now
                    </BookNowButton>
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="btn btn-ghost-light"
                    >
                      <Phone className="size-4" aria-hidden /> {site.phone}
                    </a>
                  </div>
                  <p className={`mt-7 text-sm tracking-wide text-cream/65 ${active ? "animate-rise [animation-delay:480ms]" : ""}`}>
                    Rooms from <span className="font-display text-xl font-semibold text-accent">{formatPrice(lowestPrice)}</span> per night
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pb-8 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm text-cream/70 tabular-nums">
              <span className="text-xl text-cream">{String(selected + 1).padStart(2, "0")}</span> /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <Dots
              count={snapCount}
              selected={selected}
              onSelect={scrollTo}
              playing={playing}
              delay={DELAY}
              timerKey={timerKey}
              tone="light"
            />
            <PlayPauseButton paused={userPaused} onClick={togglePlay} tone="light" />
          </div>
          <div className="hidden gap-2 sm:flex">
            <ArrowButton dir="prev" onClick={prev} tone="light" />
            <ArrowButton dir="next" onClick={next} tone="light" />
          </div>
        </div>
      </div>

      <ChevronDown
        className="pointer-events-none absolute bottom-24 left-1/2 hidden size-6 -translate-x-1/2 animate-bounce text-cream/50 lg:block"
        aria-hidden
      />
    </section>
  );
}
