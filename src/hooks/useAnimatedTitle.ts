"use client";

import { useLayoutEffect, useRef } from "react";

type AnimatedTitleOptions = {
  enterDuration?: number;
  exitDuration?: number;
  /**
   * Hand the title to someone else (the away ticker in TitleAnimator). While
   * paused the hook stops any running animation and writes nothing. It also
   * forgets what it last wrote, so on resume it animates out of whatever the
   * tab is showing at that moment and back into the target.
   */
  paused?: boolean;
};

const DEFAULT_ENTER_DURATION = 730;
const DEFAULT_EXIT_DURATION = 530;
/** Floor on the per-character delay, so a short title cannot spin the timer. */
const MIN_STEP_MS = 24;

/**
 * Types the document title out and back in when it changes.
 *
 * Two things this deliberately does NOT do, both of which broke the home page:
 *
 * 1. **No MutationObserver on `document.head`.** An earlier version watched the
 *    head and, in the callback, wrote `document.title` back to the current
 *    animation frame so Next's route metadata could not flash into the tab
 *    mid-animation. Writing the title from inside an observer that is watching
 *    the title means every write re-enters the callback, and React re-asserting
 *    its own `<title>` turns that into a ping-pong neither side wins. Each pass
 *    queues another microtask, the queue never drains, and the main thread locks
 *    permanently. Measured on `/` as a hard freeze about four seconds after load,
 *    which is the first tick of the home title interval. Losing the occasional
 *    real-title flash on navigation is the cheaper trade by a wide margin.
 *
 * 2. **No `requestAnimationFrame` per step.** The title has only as many states
 *    as it has characters, so driving it at 60fps rewrote the same slice several
 *    frames running: about 76 title writes per cycle, every four seconds, for as
 *    long as the tab stayed open. Stepping once per character costs one write per
 *    visible change and nothing more.
 */
export function useAnimatedTitle(
  targetTitle: string,
  options: AnimatedTitleOptions = {},
) {
  const {
    enterDuration = DEFAULT_ENTER_DURATION,
    exitDuration = DEFAULT_EXIT_DURATION,
    paused = false,
  } = options;
  const timerRef = useRef<number | null>(null);
  const visibleTitleRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (paused) {
      visibleTitleRef.current = null;
      return;
    }

    let cancelled = false;

    const setTitle = (title: string) => {
      visibleTitleRef.current = title;
      document.title = title;
    };

    /**
     * One write per character. `enter` grows the slice from empty, `exit` shrinks
     * it back, and both land exactly on the boundary rather than easing toward
     * it, so the final step is never a rounding artefact.
     */
    const animate = (
      title: string,
      duration: number,
      direction: "enter" | "exit",
      onComplete: () => void,
    ) => {
      const steps = title.length;
      if (steps === 0 || duration <= 0) {
        setTitle(direction === "enter" ? title : "");
        onComplete();
        return;
      }

      const stepMs = Math.max(MIN_STEP_MS, duration / steps);
      let visible = direction === "enter" ? 0 : steps;

      const tick = () => {
        if (cancelled) return;
        visible += direction === "enter" ? 1 : -1;
        setTitle(title.slice(0, visible));

        if (direction === "enter" ? visible >= steps : visible <= 0) {
          timerRef.current = null;
          onComplete();
          return;
        }
        timerRef.current = window.setTimeout(tick, stepMs);
      };

      timerRef.current = window.setTimeout(tick, stepMs);
    };

    const currentTitle = visibleTitleRef.current ?? document.title;

    if (currentTitle === targetTitle) {
      setTitle(targetTitle);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTitle(targetTitle);
      return;
    }

    animate(currentTitle, exitDuration, "exit", () => {
      if (cancelled) return;
      animate(targetTitle, enterDuration, "enter", () => undefined);
    });

    return () => {
      cancelled = true;
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [enterDuration, exitDuration, paused, targetTitle]);
}
