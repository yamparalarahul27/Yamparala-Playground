import { useEffect, useState } from "react";

/**
 * The spring that opens and shuts the career stamps' fold (Rahul, 4 November
 * 2026), ported from the experiment at /htmls/stamp-fold.html, where Rahul
 * tuned it.
 *
 * One number per stamp, `--fold` on its wrapper: 0 shut, 1 open, a little
 * over 1 while it overshoots. The CSS works out everything else from it: the
 * leaf's angle, the lift, the straightening, the shade and the fade. So a
 * frame writes one custom property per moving stamp and React does not
 * render at all.
 *
 * A real spring rather than a CSS transition, so a pointer that leaves in the
 * middle of the fold turns it back from where it is, at the speed it has.
 * The wrapper also gets `data-open` while the fold is out at all, so it stays
 * above its neighbours until the leaf is back down.
 */

/** Rahul's tuning: a damping ratio of 0.85 runs about 1% past flat. */
const BOUNCE = 0.85;
/** The time of one swing, in ms. Shutting is quicker, with no overshoot. */
const SPEED = 760;
const SHUT_SPEED = SPEED * 0.7;

type Fold = { x: number; v: number; target: number; el: HTMLElement | null };

function createFolds(count: number) {
  const folds: Fold[] = Array.from({ length: count }, () => ({ x: 0, v: 0, target: 0, el: null }));
  const refs = folds.map((fold) => (el: HTMLElement | null) => {
    fold.el = el;
  });
  let frame = 0;
  let last = 0;
  let reduce = false;

  const paint = (f: Fold) => {
    if (!f.el) return;
    f.el.style.setProperty("--fold", f.x.toFixed(4));
    if (f.x > 0.005 || f.target === 1) f.el.setAttribute("data-open", "");
    else f.el.removeAttribute("data-open");
  };

  const tick = (now: number) => {
    const dt = Math.min(0.034, (now - last) / 1000);
    last = now;
    let moving = false;
    for (const f of folds) {
      if (f.x === f.target && f.v === 0) continue;
      if (reduce) {
        f.x = f.target;
        f.v = 0;
      } else {
        const opening = f.target === 1;
        const zeta = opening ? BOUNCE : 1;
        const w = (2 * Math.PI) / ((opening ? SPEED : SHUT_SPEED) / 1000);
        f.v += (-w * w * (f.x - f.target) - 2 * zeta * w * f.v) * dt;
        f.x += f.v * dt;
        if (Math.abs(f.x - f.target) < 0.0005 && Math.abs(f.v) < 0.0005) {
          f.x = f.target;
          f.v = 0;
        }
      }
      paint(f);
      if (f.x !== f.target || f.v !== 0) moving = true;
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  const set = (i: number, target: number) => {
    const f = folds[i];
    if (!f || f.target === target) return;
    f.target = target;
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  return {
    /** The wrapper's ref, by index. The same function on every render. */
    ref: (i: number) => refs[i],
    open: (i: number) => set(i, 1),
    shut: (i: number) => set(i, 0),
    /** Watches the reduced-motion setting; returns the cleanup. */
    start() {
      const query = matchMedia("(prefers-reduced-motion: reduce)");
      const sync = () => {
        reduce = query.matches;
      };
      sync();
      query.addEventListener("change", sync);
      return () => {
        query.removeEventListener("change", sync);
        cancelAnimationFrame(frame);
        frame = 0;
      };
    },
  };
}

export function useStampFold(count: number) {
  const [folds] = useState(() => createFolds(count));
  useEffect(() => folds.start(), [folds]);
  return folds;
}
