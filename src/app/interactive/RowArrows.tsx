"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "@/components/icons/ArrowLeft";
import { ArrowRight } from "@/components/icons/ArrowRight";
import styles from "./interactive.module.css";

/**
 * Two arrows that step a sideways row one item at a time, for a mouse
 * without a sideways wheel (the badge row on the timeline mat, Badges.tsx).
 * Each arrow is off at its end of the row. Phones swipe the row instead,
 * so the CSS hides these there.
 */
export function RowArrows({ target }: { target: string }) {
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;
    const update = () =>
      setEnds({
        start: row.scrollLeft <= 2,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
      });
    const first = requestAnimationFrame(update);
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(first);
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  const step = (direction: 1 | -1) => {
    const row = document.getElementById(target);
    const item = row?.querySelector("li");
    if (!row || !item) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (item.getBoundingClientRect().width + gap), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className={styles.rowArrows}>
      <button
        type="button"
        className={styles.rowArrow}
        aria-label="Scroll left"
        aria-controls={target}
        disabled={ends.start}
        onClick={() => step(-1)}
      >
        <ArrowLeft size={18} weight="bold" />
      </button>
      <button
        type="button"
        className={styles.rowArrow}
        aria-label="Scroll right"
        aria-controls={target}
        disabled={ends.end}
        onClick={() => step(1)}
      >
        <ArrowRight size={18} weight="bold" />
      </button>
    </div>
  );
}
