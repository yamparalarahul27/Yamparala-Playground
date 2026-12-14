"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./FingerCursor.module.css";

/**
 * PARKED (3 November 2026). Rahul liked the idea but wants more polish
 * before it ships, so every screen is back on the system pointer, and this
 * component is mounted nowhere. It is parked, not dead code: do not delete it
 * as unused. To bring it back, render it in the two places it lived:
 *
 *   - `<FingerCursor />` in VisitorPathModal.tsx, right after the frost div,
 *     a child of the dialog (the note at its old spot marks where);
 *   - `<FingerCursor scope="page" />` last in src/app/(landing)/page.tsx.
 *
 * Its styles (FingerCursor.module.css) and the dialog's `data-finger` rule
 * (VisitorPath.module.css) stay in place and do nothing until it mounts.
 * The tuning page is Yamparala-UX/finger-cursor-demo.html, outside the repo.
 * Rahul plans to show parked pieces like this on an experiments page.
 *
 * A hand-drawn pointing hand in place of the mouse pointer on the
 * visitor-path screen, which taps on a click. Rahul asked for it (2 November
 * 2026) so the whole screen reads as something to touch, in the line of the
 * role marks, and for a tap he could feel: a finger that folds like a finger.
 *
 * The finger is three bones (FINGER below). On a press the base knuckle bends
 * first, then the middle, then the tip; each bone shortens on screen by the
 * cosine of its angle as it tips toward the glass, its far end narrows a
 * little with depth, and it shades a touch darker. A spring drives it: the
 * press is stiff and lands fast, the release is softer and overshoots past
 * straight before it settles. However short the click, the finger folds most
 * of the way before it lets go, so every tap can be seen, and the ring opens
 * when the fingertip touches rather than on the button press. The hand rises
 * as the finger folds, so the tip stays on the point that was clicked. It was
 * tuned in a stand-alone page first (Yamparala-UX/finger-cursor-demo.html),
 * which also sets it beside macOS's own pointing hand: it is drawn at the
 * Mac's size, with the Mac's shadow.
 *
 * Mouse only. A touch screen has no pointer to replace, so nothing changes
 * there. The system pointer is hidden (`data-finger` on the dialog) only
 * once the mouse first moves, so there is never a moment with no pointer at
 * all. The hand follows on animation frames and draws itself straight into
 * the SVG, so neither a move nor a tap re-renders React.
 *
 * Rendered as a child of the dialog, not of the panel: the panel blurs and
 * scales on its way out, and a filter or a transform on an ancestor would
 * move a fixed element with it.
 *
 * Two scopes. `dialog` is that screen, where the whole of it takes a click,
 * so the finger is the pointer everywhere on it. `page` is the landing behind
 * it (3 November 2026, Rahul's ask): there the finger stands in only for the
 * system pointer over things that take a click (FINGER_TARGETS), and text,
 * fields and the page around them keep the browser's own cursor, so reading,
 * selecting and typing feel as they always do. It steps aside inside any open
 * dialog, which has its own.
 */
export default function FingerCursor({ scope = "dialog" }: { scope?: "dialog" | "page" }) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const liftRef = useRef<SVGGElement>(null);
  const fingerRef = useRef<SVGGElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const clipId = `finger-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const el = ref.current;
    const svg = svgRef.current;
    const lift = liftRef.current;
    const finger = fingerRef.current;
    if (!el || !svg || !lift || !finger) return;

    const draw = (t: number) => {
      const { markup, tipY } = fingerAt(t);
      finger.innerHTML = markup;
      const p = Math.max(0, t);
      const dy = (tipY - REST_TIP) * 0.9;
      lift.setAttribute(
        "transform",
        `translate(12 2.2) rotate(${TILT}) scale(${1 - 0.04 * p}) translate(-12 ${-2.2 - dy})`,
      );
      /* The Mac's own pointer shadow at rest (1px down, 2px blur, 45%), and
         it tightens as the hand nears the screen. */
      svg.style.filter = `drop-shadow(0 ${(1 - 0.5 * p).toFixed(2)}px ${(2 - 0.8 * p).toFixed(2)}px rgb(0 0 0 / ${(0.4 + 0.08 * p).toFixed(2)}))`;
    };
    draw(0);

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const page = scope === "page";
    const dialog = page ? null : el.closest("dialog");
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0;
    let y = 0;
    let moveFrame = 0;
    const paint = () => {
      moveFrame = 0;
      el.style.translate = `${x}px ${y}px`;
    };
    const visible = () => "visible" in el.dataset;
    /* On the page: over something that takes a click, and not inside an open
       dialog, which draws its own finger. */
    const show = (target: EventTarget | null) => {
      if (!page) return true;
      return (
        target instanceof Element && !target.closest("dialog") && target.closest(FINGER_TARGETS) !== null
      );
    };
    const setVisible = (on: boolean) => {
      if (on === visible()) return;
      if (on) {
        // Straight to the pointer, so it never shows a frame where it was.
        el.style.translate = `${x}px ${y}px`;
        el.dataset.visible = "";
      } else {
        delete el.dataset.visible;
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!moveFrame) moveFrame = requestAnimationFrame(paint);
      setVisible(show(event.target));
      if (page) root.setAttribute("data-finger-page", "");
      else dialog?.setAttribute("data-finger", "");
    };
    /* A scroll moves the page under a still pointer, so what is under it
       may now take a click, or no longer. */
    let scrollFrame = 0;
    const rescan = () => {
      scrollFrame = 0;
      if (root.hasAttribute("data-finger-page")) setVisible(show(document.elementFromPoint(x, y)));
    };
    const scroll = () => {
      if (page && !scrollFrame) scrollFrame = requestAnimationFrame(rescan);
    };

    /* The spring on `t`, the press: 0 straight, 1 pressed. */
    let t = 0;
    let v = 0;
    let target = 0;
    let held = false;
    let wantRelease = false;
    let touched = false;
    let last = 0;
    let tapFrame = 0;

    const step = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      const spring = target === 1 ? PRESS : RELEASE;
      const damping = 2 * spring.zeta * Math.sqrt(spring.k);
      /* A few small steps a frame keep the spring stable at any frame rate. */
      for (let i = 0; i < 4; i++) {
        v += (-spring.k * (t - target) - damping * v) * (dt / 4);
        t += v * (dt / 4);
      }
      if (!touched && target === 1 && t >= CONTACT) {
        touched = true;
        rippleRef.current?.animate(
          [
            { opacity: 0.9, scale: 0.3 },
            { opacity: 0, scale: 1.7 },
          ],
          { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
      if (wantRelease && !held && t >= MIN_FOLD) {
        wantRelease = false;
        target = 0;
      }
      if (Math.abs(t - target) > 0.001 || Math.abs(v) > 0.001 || wantRelease) {
        draw(t);
        tapFrame = requestAnimationFrame(step);
      } else {
        t = target;
        v = 0;
        draw(t);
        tapFrame = 0;
      }
    };
    const run = () => {
      if (tapFrame) return;
      last = performance.now();
      tapFrame = requestAnimationFrame(step);
    };

    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      // On the page, a click away from the finger's targets is the system pointer's.
      if (page && !visible()) return;
      if (reduceMotion) {
        draw(1);
        return;
      }
      held = true;
      wantRelease = false;
      touched = false;
      target = 1;
      run();
    };
    const up = () => {
      if (reduceMotion) {
        draw(0);
        return;
      }
      held = false;
      if (t >= MIN_FOLD) target = 0;
      else if (target === 1) wantRelease = true;
      run();
    };
    /* The pointer left the window: hide the finger until it comes back. */
    const out = (event: PointerEvent) => {
      if (!event.relatedTarget) delete el.dataset.visible;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointerout", out);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointerout", out);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(moveFrame);
      cancelAnimationFrame(tapFrame);
      cancelAnimationFrame(scrollFrame);
      dialog?.removeAttribute("data-finger");
      if (page) root.removeAttribute("data-finger-page");
    };
  }, [scope]);

  return (
    <div ref={ref} className={`${styles.finger} ${scope === "page" ? styles.page : ""}`} aria-hidden="true">
      <span ref={rippleRef} className={styles.fingerRipple} />
      <svg ref={svgRef} viewBox="0 0 32 32" className={styles.fingerMark}>
        {/* The finger is cut off where the palm begins, just below the palm's
            top: its base is a flat edge, and uncut, the two ends of that edge
            showed as small notches either side of the palm. */}
        <defs>
          <clipPath id={clipId}>
            <rect x={-10} y={-20} width={60} height={32.95} />
          </clipPath>
        </defs>
        <g ref={liftRef}>
          <g ref={fingerRef} clipPath={`url(#${clipId})`} />
          <path d={`${PALM}Z`} fill={SKIN_FILL} />
          <path d={PALM} {...LINE} />
          <path d="M14.3 12.6L14.4 16.3M18.8 13.6L18.8 16.5M22.9 15.1L22.9 17.4" {...LINE} />
        </g>
      </svg>
    </div>
  );
}

/* What the finger points at on the page: what takes a click. The same list
   hides the system pointer there, in FingerCursor.module.css. */
const FINGER_TARGETS = 'a[href], button:not(:disabled), [role="button"], summary, label[for], select';

/* ── The hand ──────────────────────────────────────────────────────────────
   In a 32-unit box, white with a dark line like a system pointer, so it
   reads on every part of the picture. The fingertip, the hotspot, is at
   (12, 2.2). */

const INK = "#1c1712";
const SKIN_FILL = "#fffdf8";
const LINE = {
  fill: "none",
  stroke: INK,
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* The hand leans this many degrees about the fingertip, so the click point
   stays put: the finger up and to the left, as the Mac's arrow leans. Rahul
   asked for a tilt; the demo page has a slider to try others. The press runs
   along the finger, so it leans too, and the shadow still falls straight
   down. */
const TILT = -16;

/* The palm, thumb and three curled fingers, which do not move. Open where
   the index finger joins, so no line crosses it. The thumb is as thick as the
   index finger, which Rahul asked for after a thinner first one. Since 4
   November 2026 it leans 32° out, not 22°, so the gap between it and the
   finger ends level with the curled fingers' lines (y 16.1). The old gap was
   deep and narrow: it filled with ink, the finger's left line looked
   swollen, and on the tilted hand the thumb hung low (Rahul). */
const PALM =
  "M14.3 12.6C14.9 11.7 15.8 11.3 16.8 11.4C18 11.5 18.7 12.4 18.8 13.6C19.4 12.9 20.3 12.6 21.2 12.8C22.3 13.1 22.9 14 22.9 15.1C23.5 14.6 24.3 14.4 25.1 14.7C26.1 15.1 26.6 16 26.6 17.1L26.6 21.6C26.6 26.4 23.2 29.8 18.5 29.8L16.6 29.8C13.7 29.8 11.6 28.6 10 26.4C8.8 24.8 6.58 19.66 4.88 16.94L3.72 15.08A2.22 2.22 0 0 1 7.48 12.72L9.21 15.49Q9.85 16.51 9.85 16.09L9.85 12.6";

/* The index finger points up from its base knuckle at (12, 13.4), a chain of
   three bones, each a tapered tube, with a half-sphere at the tip, whose
   outline is a circle seen from any angle. Straight, the tip's centre is at
   4.4. The half-widths are of the white inside: the ink line is drawn wholly
   outside them, so they are the drawing's 2.2 less the 0.8 of line that sat
   inside it, or the finger looks swollen beside the palm, whose line is
   centred on its edge. */
const FINGER = {
  base: { x: 12, y: 13.4 },
  bones: [4.0, 2.8, 2.2],
  halfWidth: [1.42, 1.38, 1.32, 1.27],
  /* Depth into the screen narrows the far end: f / (f + z). */
  focal: 30,
  /* Joint angles in degrees, fully pressed: base, middle, tip. */
  pressed: [36, 48, 14],
};
const SKIN = [255, 253, 248];
const SHADE = [226, 214, 198];

/* The press: stiff and nearly damped, so it lands fast and firm. The
   release: softer and underdamped, so it overshoots past straight. */
const PRESS = { k: 520, zeta: 0.82 };
const RELEASE = { k: 210, zeta: 0.32 };
/* The fingertip meets the screen here, and the ring opens. */
const CONTACT = 0.72;
/* A quick click still folds this far before the finger lets go. */
const MIN_FOLD = 0.85;

const smooth = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const shade = (k: number) => `rgb(${SKIN.map((c, i) => Math.round(c + (SHADE[i] - c) * k)).join(",")})`;

type Joint = { y: number; h: number; phi: number };

/* The joints for a press `t`. The joints bend in turn, base first, as a real
   finger does. Below 0, the overshoot on release, nothing bends: the finger
   stretches a touch longer instead. */
function pose(t: number) {
  const bend = t > 0 ? [smooth(0, 0.6, t), smooth(0.15, 0.85, t), smooth(0.3, 1, t)] : [0, 0, 0];
  const angles = bend.map((b, i) => b * FINGER.pressed[i]);
  const stretch = t < 0 ? 1 - 0.14 * t : 1;
  let phi = 0;
  let y = FINGER.base.y;
  let z = 0;
  const joints: Joint[] = [{ y, h: FINGER.halfWidth[0], phi: 0 }];
  angles.forEach((angle, i) => {
    phi += angle;
    const length = FINGER.bones[i] * stretch;
    y -= length * Math.cos(rad(phi));
    z += length * Math.sin(rad(phi));
    joints.push({ y, h: FINGER.halfWidth[i + 1] * (FINGER.focal / (FINGER.focal + z)), phi });
  });
  return { joints, angles };
}

/* The finger as SVG for a press `t`, and where its tip is. An ink layer drawn
   twice the palm's line wide, with the skin over it, so only a line the
   palm's width shows, on the outside; each bone shaded by how far it tips;
   a crease at each joint, deepening as it bends. */
function fingerAt(t: number) {
  const { joints, angles } = pose(t);
  const cx = FINGER.base.x;
  const parts = joints.slice(1).map((b, i) => {
    const a = joints[i];
    const d =
      `M${cx - a.h} ${a.y}L${cx + a.h} ${a.y}L${cx + b.h} ${b.y}L${cx - b.h} ${b.y}Z` +
      `M${cx - b.h} ${b.y}a${b.h} ${b.h} 0 1 0 ${2 * b.h} 0a${b.h} ${b.h} 0 1 0 ${-2 * b.h} 0Z`;
    return { d, tilt: Math.min(1, 1 - Math.cos(rad(b.phi))) };
  });
  let markup = `<path d="${parts.map((p) => p.d).join("")}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>`;
  for (const part of parts) markup += `<path d="${part.d}" fill="${shade(part.tilt * 0.55)}"/>`;
  /* A crease the fingertip has folded over is under the tip, so it fades as
     the tip covers it (4 November 2026): drawn on top, the two crowded onto a
     pressed tip as a dark blob. */
  const tip = joints[joints.length - 1];
  [1, 2].forEach((j) => {
    const joint = joints[j];
    const depth =
      Math.min(1, Math.sin(rad(angles[j - 1])) * 1.6) * smooth(tip.h, tip.h + 0.8, joint.y - tip.y);
    if (depth <= 0.02) return;
    markup += `<path d="M${cx - joint.h * 0.7} ${joint.y}Q${cx} ${joint.y - 0.9 * depth} ${cx + joint.h * 0.7} ${joint.y}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round" opacity="${depth.toFixed(2)}"/>`;
  });
  return { markup, tipY: tip.y - tip.h };
}

/* Where the straight finger's tip is, so the lift is measured from it. */
const REST_TIP = fingerAt(0).tipY;
