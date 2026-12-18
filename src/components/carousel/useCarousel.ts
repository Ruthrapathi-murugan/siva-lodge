"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import type { EmblaOptionsType, EmblaPluginType } from "embla-carousel";

type Blockers = { user: boolean; hover: boolean; focus: boolean; offscreen: boolean; reduced: boolean };

/**
 * Embla carousel + autoplay that:
 *  - pauses while hovered, while focused (keyboard users), while off-screen,
 *    and always for visitors who prefer reduced motion;
 *  - stays paused once the visitor presses Pause (Embla's own autoplay would
 *    restart itself on mouse-leave / after a swipe).
 */
export function useCarousel({
  options,
  autoplayDelay = 0,
  plugins: extraPlugins = [],
}: {
  options?: EmblaOptionsType;
  /** ms between slides; 0 = no autoplay */
  autoplayDelay?: number;
  plugins?: EmblaPluginType[];
}) {
  const [plugins] = useState(() => [
    ...(autoplayDelay > 0
      ? [
          Autoplay({
            delay: autoplayDelay,
            playOnInit: false,
            stopOnInteraction: false,
            stopOnMouseEnter: false,
            stopOnFocusIn: false,
          }),
        ]
      : []),
    ...extraPlugins,
  ]);
  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);

  const [selected, setSelected] = useState(options?.startIndex ?? 0);
  const [snapCount, setSnapCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const blockers = useRef<Blockers>({ user: false, hover: false, focus: false, offscreen: true, reduced: false });

  const sync = useCallback(() => {
    const ap = emblaApi?.plugins().autoplay;
    if (!ap) return;
    const b = blockers.current;
    const shouldPlay = !(b.user || b.hover || b.focus || b.offscreen || b.reduced);
    if (shouldPlay && !ap.isPlaying()) ap.play();
    else if (!shouldPlay && ap.isPlaying()) ap.stop();
  }, [emblaApi]);

  const block = useCallback(
    (key: keyof Blockers, value: boolean) => {
      blockers.current[key] = value;
      sync();
    },
    [sync],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onReInit = () => {
      setSnapCount(emblaApi.scrollSnapList().length);
      onSelect();
    };
    // Embla restarts autoplay after a drag; re-apply our rules right after.
    const onPlay = () => {
      setPlaying(true);
      queueMicrotask(sync);
    };
    const onStop = () => setPlaying(false);
    const onTimer = () => setTimerKey((k) => k + 1);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => block("reduced", motion.matches);

    onReInit();
    onMotion();
    motion.addEventListener("change", onMotion);
    emblaApi
      .on("select", onSelect)
      .on("reInit", onReInit)
      .on("autoplay:play", onPlay)
      .on("autoplay:stop", onStop)
      .on("autoplay:timerset", onTimer);

    // Only auto-advance while the carousel is on screen.
    const io = new IntersectionObserver(([entry]) => block("offscreen", !entry.isIntersecting), { threshold: 0.3 });
    io.observe(emblaApi.rootNode());

    return () => {
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      emblaApi
        .off("select", onSelect)
        .off("reInit", onReInit)
        .off("autoplay:play", onPlay)
        .off("autoplay:stop", onStop)
        .off("autoplay:timerset", onTimer);
    };
  }, [emblaApi, sync, block]);

  /** Restart the autoplay countdown after a manual move. */
  const resetTimer = useCallback(() => emblaApi?.plugins().autoplay?.reset(), [emblaApi]);

  const prev = useCallback(() => {
    emblaApi?.scrollPrev();
    resetTimer();
  }, [emblaApi, resetTimer]);
  const next = useCallback(() => {
    emblaApi?.scrollNext();
    resetTimer();
  }, [emblaApi, resetTimer]);
  const scrollTo = useCallback(
    (i: number) => {
      emblaApi?.scrollTo(i);
      resetTimer();
    },
    [emblaApi, resetTimer],
  );
  const togglePlay = useCallback(() => {
    const paused = !blockers.current.user;
    setUserPaused(paused);
    block("user", paused);
  }, [block]);

  /** Spread on the carousel's outer element. */
  const rootProps = {
    onMouseEnter: () => block("hover", true),
    onMouseLeave: () => block("hover", false),
    // Only keyboard focus pauses; clicking an arrow/dot/Play also focuses the
    // button, and that must not stop the slideshow.
    onFocus: (e: React.FocusEvent) => {
      if ((e.target as HTMLElement).matches(":focus-visible")) block("focus", true);
    },
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) block("focus", false);
    },
  };

  return {
    emblaRef,
    emblaApi,
    selected,
    snapCount,
    playing,
    userPaused,
    timerKey,
    hasAutoplay: autoplayDelay > 0,
    prev,
    next,
    scrollTo,
    togglePlay,
    rootProps,
  };
}
