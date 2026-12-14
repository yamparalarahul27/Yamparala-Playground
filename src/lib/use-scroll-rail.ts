"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A horizontally scrolling rail that knows whether it needs to scroll at all, and
 * which end it is resting against.
 *
 * Extracted when the deep-dive grid on /agentux became a rail: the video carousel
 * already had this exact logic, and the alternative was the same thirty lines in
 * two files drifting apart. Behaviour-only, no class names, so each caller keeps
 * its own styling. (The same shape interior.dev uses for its headless hooks, which
 * is the house preference recorded in CLAUDE.md.)
 *
 * `hasOverflow` is the useful part: a rail whose content already fits should not
 * show controls, so callers gate on it rather than always rendering arrows.
 */
export function useScrollRail<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const next = el.scrollWidth > el.clientWidth + 1;
      setHasOverflow((current) => (current === next ? current : next));
      // 1px of slack throughout: fractional scroll positions and subpixel layout
      // mean scrollLeft rarely lands exactly on 0 or on the maximum.
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft >= max - 1);
    };

    measure();
    el.addEventListener("scroll", measure, { passive: true });

    // ResizeObserver covers viewport changes and responsive card widths without a
    // persistent window listener. Observing the children too, because a rail can
    // start overflowing from content reflow (a title wrapping to a second line)
    // while the rail's own box never changes size.
    if (typeof ResizeObserver === "undefined") {
      return () => el.removeEventListener("scroll", measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const child of Array.from(el.children)) observer.observe(child);

    return () => {
      el.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, []);

  /** Scrolls by most of a viewport's worth, so a card is never left half-shown. */
  const scrollByPage = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.round(el.clientWidth * 0.8), behavior: "smooth" });
  }, []);

  return { ref, hasOverflow, atStart, atEnd, scrollByPage };
}
