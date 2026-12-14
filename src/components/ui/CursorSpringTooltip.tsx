"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./CursorSpringTooltip.module.css";

/**
 * One tooltip box that springs after the cursor and morphs between targets.
 *
 * This is the pattern written up in docs/patterns/cursor-spring-tooltip.md,
 * brought back into the codebase. The original shipped on the landing bio
 * keywords in June 2026, then a curved-annotation pass took over that path and
 * the loop was left in CursorTooltipBio.tsx unreachable. The doc calls it dead
 * for that reason. This is the portable extraction from the doc, wired to the
 * AgentUX source marks, where five adjacent targets in a row are exactly the
 * case the morph was built for: sweeping across them animates one box from
 * "Binance" to "Coinbase" rather than blinking five times.
 *
 * Five things it should feel like, from the doc, in order:
 *   1. It grows out of the cursor, seeded at the true pointer position.
 *   2. It lags. The box closes a fixed fraction of the gap per frame.
 *   3. It tilts into the movement, driven by measured velocity.
 *   4. Target to target it morphs, never returning to zero in between.
 *   5. It never leaves the viewport.
 *
 * Placement matters. The box is `position: fixed`, so any ancestor carrying a
 * transform, filter or will-change becomes its containing block and it will
 * position against that element instead of the viewport. The doc flags this as
 * a bug that has already bitten this repo once. It bites here too: the AgentUX
 * block takes `filter: blur(8px)` whenever a bio tooltip opens in the gutter, so
 * the provider has to sit above that block, not inside it.
 */

// ---------------------------------------------------------------- tuning
const STIFFNESS = 0.2;
const TILT_GAIN = 1.1;
const TILT_MAX = 16;
const TILT_EASE = 0.25;
/* The doc ships 16/18 and says keep both >= 12 so the box never sits under the
   pointer. At 12/12 it reads as attached to the mark rather than trailing it,
   which matters here: the targets are 18px wide and 13px apart, so an offset
   tuned for a paragraph keyword left the label looking unrelated to the row. */
const OFFSET_X = 12;
const OFFSET_Y = 12;
const MARGIN = 8;
const MORPH_MS = 280;
const MORPH_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const HIDE_GRACE_MS = 90;

type Active = { content: string; rect: DOMRect } | null;

type TooltipApi = {
  show: (content: string, target: HTMLElement) => void;
  hide: () => void;
  /** False on touch / coarse pointers. Triggers no-op when false. */
  enabled: boolean;
};

const Ctx = createContext<TooltipApi | null>(null);

export function CursorSpringTooltipProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Active>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [reduced, setReduced] = useState(false);
  const [coarse, setCoarse] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const hideTimer = useRef<number | null>(null);

  // Motion state lives in refs. The loop writes straight to the DOM and never
  // triggers a render, which is what keeps it at 60fps.
  const targetPos = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const rot = useRef(0);
  const raf = useRef<number | null>(null);

  const visible = active !== null;

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cp = window.matchMedia("(pointer: coarse)");
    const sync = () => {
      setReduced(rm.matches);
      setCoarse(cp.matches);
    };
    sync();
    rm.addEventListener("change", sync);
    cp.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      cp.removeEventListener("change", sync);
    };
  }, []);

  // Track the cursor always, even while nothing is hovered, so the box can seed
  // at the true pointer position the instant it opens.
  useEffect(() => {
    if (coarse) return;
    const onMove = (event: PointerEvent) => {
      targetPos.current.x = event.clientX;
      targetPos.current.y = event.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [coarse]);

  // Deps are [visible, reduced, coarse] and deliberately not [active]: moving
  // from one mark to the next keeps a single loop alive, so the box never
  // reseeds mid-morph and the morph never becomes a jump.
  useEffect(() => {
    if (!visible || reduced || coarse) return;

    pos.current.x = targetPos.current.x;
    pos.current.y = targetPos.current.y;
    rot.current = 0;

    const tick = () => {
      const nx = pos.current.x + (targetPos.current.x - pos.current.x) * STIFFNESS;
      const ny = pos.current.y + (targetPos.current.y - pos.current.y) * STIFFNESS;
      const vx = nx - pos.current.x;
      pos.current.x = nx;
      pos.current.y = ny;

      const targetRot = Math.max(-TILT_MAX, Math.min(TILT_MAX, vx * TILT_GAIN));
      rot.current += (targetRot - rot.current) * TILT_EASE;

      const box = boxRef.current;
      if (box) {
        const x = Math.min(nx + OFFSET_X, window.innerWidth - box.offsetWidth - MARGIN);
        const y = Math.min(ny + OFFSET_Y, window.innerHeight - box.offsetHeight - MARGIN);
        box.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot.current.toFixed(2)}deg)`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [visible, reduced, coarse]);

  // useLayoutEffect, not useEffect: measure before paint or a frame of the old
  // size with the new content leaks through.
  useLayoutEffect(() => {
    if (!active || !innerRef.current) return;
    setDims({ w: innerRef.current.offsetWidth, h: innerRef.current.offsetHeight });
  }, [active]);

  useEffect(() => {
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const show = useCallback(
    (content: string, target: HTMLElement) => {
      if (coarse) return;
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
      setActive({ content, rect: target.getBoundingClientRect() });
    },
    [coarse],
  );

  // The grace period is what makes adjacent marks morph rather than blink. The
  // pointer crosses dead space between two triggers; without the delay the box
  // collapses to zero there and the morph is gone.
  const hide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setActive(null), HIDE_GRACE_MS);
  }, []);

  const staticStyle =
    reduced && active
      ? { transform: `translate3d(${active.rect.left}px, ${active.rect.top - dims.h - 10}px, 0)` }
      : undefined;

  return (
    <Ctx.Provider value={{ show, hide, enabled: !coarse }}>
      {children}

      {!coarse && (
        <div
          ref={boxRef}
          aria-hidden
          className={styles.box}
          data-visible={visible ? "true" : "false"}
          style={{
            width: visible ? dims.w : 0,
            height: visible ? dims.h : 0,
            transition:
              `width ${MORPH_MS}ms ${MORPH_EASE}, ` +
              `height ${MORPH_MS}ms ${MORPH_EASE}, ` +
              `opacity 180ms ease`,
            ...staticStyle,
          }}
        >
          {/* `key` remounts the inner span per content change, replaying the
              text's own entrance while the outer box morphs around it. */}
          <span ref={innerRef} key={active?.content ?? "empty"} className={styles.inner}>
            {active?.content ?? ""}
          </span>
        </div>
      )}
    </Ctx.Provider>
  );
}

/**
 * Wraps a hover target.
 *
 * `title` only when the spring box is not running. The doc offers it as the
 * fallback for touch and assistive tech, but on a pointer device the browser
 * renders its own grey tooltip next to ours after the OS delay, so the label
 * appears twice in two different styles. Dropping it there costs nothing:
 * whatever this wraps carries the name already (the source marks pass it as
 * `alt`), so screen readers are served without it, and coarse pointers still
 * get it because the box does not render for them at all.
 */
export function CursorSpringTooltipTrigger({
  content,
  children,
  className,
}: {
  content: string;
  children: ReactNode;
  className?: string;
}) {
  const api = useContext(Ctx);

  return (
    <span
      className={className}
      title={api?.enabled ? undefined : content}
      onPointerEnter={(event) => {
        if (api?.enabled) api.show(content, event.currentTarget);
      }}
      onPointerLeave={() => {
        if (api?.enabled) api.hide();
      }}
    >
      {children}
    </span>
  );
}
