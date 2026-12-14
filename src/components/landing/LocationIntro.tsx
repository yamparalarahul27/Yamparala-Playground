"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** Smooth the inline-to-next-row handoff while Bangalore unfolds. */
export default function LocationIntro({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = Array.from(root.children) as HTMLElement[];
    let previous = parts.map((part) => ({ x: part.offsetLeft, y: part.offsetTop }));
    const animations: Animation[] = [];
    const observer = new ResizeObserver(() => {
      const next = parts.map((part) => ({ x: part.offsetLeft, y: part.offsetTop }));
      // Wrapping is discrete in inline layout. Bridge that one change with
      // transforms; the city can continue growing without snapping the row.
      if (next.some((point, i) => point.y !== previous[i].y)) {
        parts.forEach((part, i) => {
          animations.push(part.animate([
            { transform: `translate(${previous[i].x - next[i].x}px, ${previous[i].y - next[i].y}px)` },
            { transform: "translate(0, 0)" },
          ], { duration: 680, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }));
        });
      }
      previous = next;
    });
    parts.forEach((part) => observer.observe(part));
    root.setAttribute("data-location-intro-ready", "");
    return () => {
      observer.disconnect();
      root.removeAttribute("data-location-intro-ready");
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return <span ref={ref} className="relative block max-sm:min-h-14 max-sm:max-w-[340px]">{children}</span>;
}
