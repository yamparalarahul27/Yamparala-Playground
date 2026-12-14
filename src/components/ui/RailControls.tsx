"use client";

import { CaretLeft } from "@/components/minimal/icons/contextual";
import { CaretRight } from "@/components/minimal/icons/contextual";

/**
 * The `‹ ›` pair that sits above a scroll rail, right-aligned.
 *
 * Above rather than floating over the rail's first and last item, which is where
 * these used to live on the video carousel. Two things improve: the arrows stop
 * covering the content they exist to help you browse, and their vertical position
 * stops being a magic number tracking media height by hand.
 *
 * Resting against either end dims the arrow that points nowhere. Floating over the
 * cards an always-enabled arrow was easy to forgive; in a control pair it reads as
 * state.
 *
 * Pointer devices only. Touch swipes the rail, which is why the arrows were
 * desktop-only before they moved.
 */
export default function RailControls({
  atStart,
  atEnd,
  onScroll,
  label,
  className = "",
  columnClassName = "max-w-[42rem]",
}: {
  atStart: boolean;
  atEnd: boolean;
  onScroll: (dir: 1 | -1) => void;
  /** Names what is being scrolled, e.g. "clips" -> "Scroll clips left". */
  label: string;
  /**
   * Outer box: how to recover the page's shell. A rail that already starts flush
   * with the text column needs nothing. One inside a centred `100vw` bleed starts at
   * the viewport padding instead, so it passes `mx-auto w-full max-w-3xl`.
   */
  className?: string;
  /**
   * Inner box: the page's reading-column width, which is not the same everywhere.
   * The AgentUX module caps body text at 42rem (`.sectionIntro`), so its rails use
   * the default. The `(main)` pages run their headings to the full 48rem shell, so
   * they pass `max-w-none` and let the outer box do the work.
   */
  columnClassName?: string;
}) {
  const buttonClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--surface-color)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-color)] disabled:pointer-events-none disabled:opacity-35";

  return (
    /* Two boxes, because landing these on a reading column needs two facts and no
       single caller knows both. The outer finds the shell, the inner caps to the
       column inside it, and the arrows are pushed to that column's right edge so the
       last one finishes level with the section heading instead of out at the bleed.

       Measured, before this existed: on /agentux/design the row ran 32 to 1480 while
       the heading ended at 1044. Right-aligned, but a third of the viewport away from
       anything it belonged to. */
    <div className={`hidden sm:block ${className}`}>
      <div className={`flex justify-end gap-2 ${columnClassName}`}>
        <button
          type="button"
          aria-label={`Scroll ${label} left`}
          onClick={() => onScroll(-1)}
          disabled={atStart}
          className={buttonClass}
        >
          <CaretLeft size={16} weight="bold" />
        </button>
        <button
          type="button"
          aria-label={`Scroll ${label} right`}
          onClick={() => onScroll(1)}
          disabled={atEnd}
          className={buttonClass}
        >
          <CaretRight size={16} weight="bold" />
        </button>
      </div>
    </div>
  );
}
