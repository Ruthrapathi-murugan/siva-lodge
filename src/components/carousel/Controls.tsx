"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Tone = "light" | "dark";

export function ArrowButton({
  dir,
  onClick,
  tone = "dark",
  className = "",
}: {
  dir: "prev" | "next";
  onClick: () => void;
  tone?: Tone;
  className?: string;
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
      className={`grid size-11 place-items-center rounded-full border backdrop-blur transition active:scale-95 ${
        tone === "light"
          ? "border-accent/50 bg-primary-dark/30 text-cream hover:border-accent hover:bg-accent hover:text-primary-dark"
          : "border-accent/50 bg-white text-primary hover:border-primary hover:bg-primary hover:text-accent"
      } ${className}`}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

export function PlayPauseButton({
  paused,
  onClick,
  tone = "dark",
}: {
  paused: boolean;
  onClick: () => void;
  tone?: Tone;
}) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={paused ? "Play slideshow" : "Pause slideshow"}
      className={`grid size-9 place-items-center rounded-full transition hover:scale-110 ${
        tone === "light" ? "bg-cream/15 text-cream hover:bg-cream/30" : "bg-sand text-ink hover:bg-sand-dark"
      }`}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}

/** Dots; the active dot fills up like a progress bar while autoplay runs. */
export function Dots({
  count,
  selected,
  onSelect,
  playing,
  delay,
  timerKey,
  tone = "dark",
}: {
  count: number;
  selected: number;
  onSelect: (i: number) => void;
  playing: boolean;
  delay: number;
  timerKey: number;
  tone?: Tone;
}) {
  if (count < 2) return null;
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }, (_, i) => {
        const active = i === selected;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={active ? "true" : undefined}
            className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${active ? "w-10" : "w-2"} ${
              tone === "light" ? "bg-cream/35 hover:bg-cream/60" : "bg-sand-dark hover:bg-muted/40"
            }`}
          >
            {active && (
              <span
                key={timerKey}
                className={`absolute inset-0 origin-left rounded-full ${tone === "light" ? "bg-accent" : "bg-accent-dark"} ${
                  playing && delay > 0 ? "animate-progress" : ""
                }`}
                style={playing && delay > 0 ? { animationDuration: `${delay}ms` } : undefined}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
