"use client";

import { useEffect } from "react";

/**
 * Mounted once in the root layout. Watches every element with a `data-reveal`
 * attribute and marks it `data-visible` when it scrolls into view, which
 * triggers the CSS animation in globals.css. Picks up new elements after
 * client-side navigation automatically.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    let queued = false;
    const scan = () => {
      queued = false;
      document.querySelectorAll("[data-reveal]:not([data-visible])").forEach((el) => io.observe(el));
    };
    const queueScan = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(scan);
      }
    };

    // Anything already on screen stays put (no flash); everything below the
    // fold gets hidden now and animates in when scrolled to.
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.setAttribute("data-visible", "");
    });
    document.documentElement.setAttribute("data-reveal-ready", "");

    scan();
    const mo = new MutationObserver(queueScan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
