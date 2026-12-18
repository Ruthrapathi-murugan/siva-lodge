"use client";

import { Children, type ReactNode } from "react";
import { useCarousel } from "./useCarousel";
import { ArrowButton, Dots, PlayPauseButton } from "./Controls";

/**
 * Swipeable, looping, auto-sliding carousel for cards.
 * `slideClassName` sets how many cards show per screen size.
 */
export function Carousel({
  children,
  label,
  autoplayDelay = 4500,
  slideClassName = "basis-[85%] sm:basis-1/2 lg:basis-1/3",
}: {
  children: ReactNode;
  label: string;
  autoplayDelay?: number;
  slideClassName?: string;
}) {
  const slides = Children.toArray(children);
  const { emblaRef, selected, snapCount, playing, userPaused, timerKey, hasAutoplay, prev, next, scrollTo, togglePlay, rootProps } =
    useCarousel({ options: { loop: true, align: "start" }, autoplayDelay });

  return (
    <div {...rootProps} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={emblaRef} className="embla-viewport -my-4 py-4">
        <div className="embla-container -ml-5">
          {slides.map((child, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              className={`embla-slide pl-5 ${slideClassName}`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Dots
            count={snapCount}
            selected={selected}
            onSelect={scrollTo}
            playing={playing}
            delay={autoplayDelay}
            timerKey={timerKey}
          />
          {hasAutoplay && snapCount > 1 && <PlayPauseButton paused={userPaused} onClick={togglePlay} />}
        </div>
        <div className="flex gap-2">
          <ArrowButton dir="prev" onClick={prev} />
          <ArrowButton dir="next" onClick={next} />
        </div>
      </div>
    </div>
  );
}
