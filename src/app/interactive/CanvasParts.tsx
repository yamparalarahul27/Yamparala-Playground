"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import styles from "./interactive.module.css";
import { applyRubberBand, noBounce, springFromResponse, VelocityTracker } from "./physics";

/**
 * The moving parts of /interactive. Each one is small and owns one behaviour,
 * so the page itself stays a server component and sends these only.
 *
 * Every loop here stops when its element is off screen or the tab is hidden,
 * and none of them runs under reduced motion: the page then shows each piece
 * at rest, which is still the whole design.
 */

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ------------------------------------------------------------------ */
/* Desk scroll                                                          */
/* ------------------------------------------------------------------ */

/**
 * The mats on the desk (Rahul, 24 November 2026, after pukha.world; seven
 * since 25 November, one per part of the story). The mats scroll like the
 * page, one after the other. As each one scrolls away, once it is up against
 * the top of the screen and in its last screen, it shrinks back into the
 * desk: this writes --shrink on it, 0 until then and 1 once it has left;
 * the CSS draws from that. The hero's mat is one screen tall, so it shrinks
 * as soon as the page scrolls.
 * Each later mat is one screen too (25 November 2026), unless its content
 * needs more. The page comes to rest on whole mats (MatSettle, below).
 * Once a frame at most, from layout offsets the shrink does not move. A
 * visitor who asks for less motion gets 0: the mats simply scroll away.
 */
export function DeskScroll() {
  useEffect(() => {
    const first = document.querySelector<HTMLElement>("[data-mat-one]");
    const others = Array.from(document.querySelectorAll<HTMLElement>("[data-mat]"));
    if (!first) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mats = [first, ...others].map((el) => ({
      el,
      box: el,
      top: 0,
      bottom: 1,
    }));
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const view = window.innerHeight;
      for (const mat of mats) {
        // 0 until the mat has reached the top of the screen and its last
        // screen starts to leave, then up to 1 as its foot reaches the top.
        // A long mat shrinks only in its last screen, a short one only once
        // it is up against the top, so neither shrinks while it is read.
        // For the hero, one screen tall, that is as soon as it scrolls.
        const start = Math.max(mat.top, mat.bottom - view);
        const span = Math.max(1, Math.min(view, mat.bottom - mat.top));
        const out = still.matches ? 0 : Math.min(1, Math.max(0, (y - start) / span));
        mat.el.style.setProperty("--shrink", out.toFixed(4));
      }
    };

    const measure = () => {
      // Layout offsets, which the shrink itself does not move.
      for (const mat of mats) {
        let top = 0;
        for (let node: HTMLElement | null = mat.box; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
        mat.top = top;
        mat.bottom = top + Math.max(1, mat.box.offsetHeight);
      }
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const resize = new ResizeObserver(measure);
    mats.forEach((mat) => resize.observe(mat.box));
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      resize.disconnect();
      still.removeEventListener("change", update);
    };
  }, []);

  return null;
}

/* ------------------------------------------------------------------ */
/* Mat settle                                                           */
/* ------------------------------------------------------------------ */

/** Sent on window when a mat comes to rest; `detail` is the mat. */
export const MAT_SETTLED = "interactive-mat-settled";

/** No scroll for this long, and the scroll has stopped. */
const IDLE_MS = 160;
/** A move shorter than this share of the screen goes back, not on. */
const NUDGE = 0.08;

/**
 * Whole mats, and each mat's own motion once it is at rest (Rahul, 26
 * November 2026: "when user is scrolling and keeps mid way can we auto
 * scroll to the full mat, and then inside the mat which animations &
 * motions are there will trigger, as when I am doing fast scroll, I can
 * feel the collision of animation trigger").
 *
 * The page scrolls freely. When the scroll stops (the browser's scrollend,
 * or no scroll for IDLE_MS, and no finger on the screen) between two mats,
 * this finishes the move: on to the next mat in the way the visitor was
 * going, or back if they barely moved; after a jump (a dock link), to the
 * nearest. A mat rests with its top under the strip of desk (its
 * scroll-margin-top), as the first does at the top; one taller than the
 * screen rests anywhere it covers the screen. CSS scroll snapping was tried
 * first: in Chrome one wheel step snapped back to the same mat, and a quick
 * run of steps still flew past several.
 *
 * The mat at rest is marked:
 * - `data-settled`, once and for good, so its entrance plays once: the
 *   About mat's words and the ring round "6 years", the work folders
 *   settling into their row. Coming back to a mat does not replay it.
 * - `data-current`, on that mat only, moved as you go, and MAT_SETTLED is
 *   sent: Clippy flies into the Contact mat on it.
 *
 * The entrances wait only once <html data-mats-armed> is set here, so
 * without JavaScript, or for a visitor who asks for less motion, every mat
 * simply shows finished, and the page is not moved for them. The mat on
 * screen at load is marked before the page is armed, so it never blinks.
 */
export function MatSettle() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-mat-one], [data-mat]"));
    if (!els.length) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let current: HTMLElement | null = null;
    let rest = window.scrollY;
    let lastY = window.scrollY;
    let jumped = false;
    let touching = false;

    /** Where each mat can rest, from layout offsets (the shrink does not
     *  move them): its top under the strip of desk, and, for one taller
     *  than the screen, down to where its foot meets the screen's. */
    const spans = () => {
      const view = window.innerHeight;
      return els.map((el) => {
        let top = 0;
        for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
        const from = top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
        return { el, from, to: Math.max(from, top + el.offsetHeight - view) };
      });
    };

    const mark = (el: HTMLElement) => {
      if (el === current) return;
      current?.removeAttribute("data-current");
      current = el;
      el.setAttribute("data-current", "");
      el.setAttribute("data-settled", "");
      window.dispatchEvent(new CustomEvent<HTMLElement>(MAT_SETTLED, { detail: el }));
    };

    const settle = () => {
      window.clearTimeout(timer);
      if (touching) return;
      const y = window.scrollY;
      const all = spans();
      const here = all.find((s) => y >= s.from - 3 && y <= s.to + 3);
      if (here) {
        rest = y;
        jumped = false;
        mark(here.el);
        return;
      }
      if (still.matches) return;

      const view = window.innerHeight;
      const end = root.scrollHeight - view;
      const points = all.flatMap((s) => (s.to > s.from ? [s.from, s.to] : [s.from])).map((p) => Math.min(end, Math.max(0, p)));
      const nearest = (list: number[], to: number) => list.reduce((a, b) => (Math.abs(b - to) < Math.abs(a - to) ? b : a));
      const moved = y - rest;
      let target = nearest(points, y);
      if (!jumped && Math.abs(moved) >= view * NUDGE) {
        // On in the way they were going: the mat a little ahead of where
        // they stopped, never one behind where they started.
        const way = Math.sign(moved);
        const ahead = points.filter((p) => (p - rest) * way > 3);
        if (ahead.length) target = nearest(ahead, y + way * view * 0.3);
      }
      jumped = false;
      window.scrollTo({ top: target, behavior: "smooth" });
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > window.innerHeight * 0.5) jumped = true;
      lastY = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, IDLE_MS);
    };
    const onTouch = (event: TouchEvent) => {
      touching = event.touches.length > 0;
      if (!touching) {
        window.clearTimeout(timer);
        timer = window.setTimeout(settle, IDLE_MS);
      }
    };
    const arm = () => {
      if (still.matches) root.removeAttribute("data-mats-armed");
      else root.setAttribute("data-mats-armed", "");
    };

    settle();
    arm();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", settle);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchend", onTouch, { passive: true });
    window.addEventListener("touchcancel", onTouch, { passive: true });
    window.addEventListener("resize", onScroll);
    still.addEventListener("change", arm);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchend", onTouch);
      window.removeEventListener("touchcancel", onTouch);
      window.removeEventListener("resize", onScroll);
      still.removeEventListener("change", arm);
      root.removeAttribute("data-mats-armed");
    };
  }, []);

  return null;
}

/* ------------------------------------------------------------------ */
/* The hero's intro                                                     */
/* ------------------------------------------------------------------ */

/* ─────────────────────────────────────────────────────────
 * INTRO STORYBOARD (HeroIntro, below)
 *
 * Read top to bottom: each beat starts when the one before it ends.
 *
 *   desk         the wooden desk alone
 *   toObjects    the mat drops (its fall and bounce: matFall)
 *   toPen        the objects land, one every objectGap (each: objectFall)
 *   penIn        the Product designer cursor glides to where the note starts
 *   write        it writes "Hey there! I am.." in his hand
 *   written      a beat on the note
 *   toBox        it moves down to the box's top-left corner
 *   drag         it drags the selection box out, corner to corner
 *   boxPop       the box takes its border; the handles pop on
 *   toType       it moves to where the name starts, and clicks
 *   caretWait    a caret blinks
 *   letter       R-A-H-U-L, each letter + up to letterJitter more
 *   typed        a beat on the typed name
 *   penHome      it goes back to where the real cursor rests
 *   restIn       the rest of the hero fades in
 *   toCheck      then the Product engineer comes to check the box's specs
 *
 * Every value is in ms. These are Rahul's, tuned on 24 November 2026 with
 * an intro timeline that is now archived (docs/archive/intro-timeline/):
 * the objects start to fall with the mat (toObjects 0), slower and further
 * apart. The same day the note moved before the name, so the page reads
 * "Hey there! I am.. RAHUL" as it plays (Rahul: the name, then "hey there",
 * did not fit the story); toBox came with that change and is not tuned.
 * ───────────────────────────────────────────────────────── */
export const INTRO = {
  desk: 580,          // the desk alone, before the mat comes down
  matFall: 2000,      // the mat's drop and bounce
  toObjects: 0,       // from the mat's start to the first object
  objectFall: 1400,   // each object's drop
  objectGap: 320,     // between one object and the next
  toPen: 850,         // from the first object to the pen coming in
  penIn: 940,         // pen glides to where the note starts
  write: 1000,        // writing "Hey there! I am.."
  written: 180,       // pause after writing
  toBox: 420,         // pen moves down to the box's top-left corner
  drag: 640,          // pen drags the box out
  boxPop: 160,        // pause as the handles pop on
  toType: 340,        // pen moves to where the name starts
  caretWait: 180,     // the caret blinks before typing
  letter: 90,         // each letter, at least
  letterJitter: 60,   // up to this much more per letter, at random
  typed: 500,         // pause after the name
  penHome: 570,       // pen back to where the real cursor rests
  restIn: 850,        // the rest of the hero fades in
  toCheck: 300,       // after that, the engineer comes to check the box
};

/** Each stage's mark on <html>, read by the intro's CSS. */
const INTRO_MARKS = ["data-intro-mat", "data-intro-objects", "data-intro-drawing", "data-intro-box", "data-intro-typing"] as const;

/**
 * The hero's intro (Rahul, 24 November 2026): on the wooden desk the mat
 * drops from the top, the objects drop onto it, and his Product designer
 * cursor writes "Hey there! I am.." in his own hand (My Hand), then drags
 * out the selection box under it, clicks into it and types his name (Allo,
 * with a caret); then the rest of the hero comes in and the real cursors
 * take over. It runs only when the switch in page.tsx marked
 * <html data-intro> before the first paint (every load, when motion is
 * welcome and the address does not point at a section). Any wheel, touch,
 * click or key finishes it at once, as does leaving the page. The cursor's
 * moves are eased tweens written straight to the DOM, never React state.
 */
export function HeroIntro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return;
    const T = INTRO;
    const hero = document.getElementById("top");
    const box = hero?.querySelector<HTMLElement>(`.${styles.nameBox}`);
    const letters = [...(hero?.querySelectorAll<HTMLElement>(`#hero-name .${styles.letter}`) ?? [])];
    const caret = hero?.querySelector<HTMLElement>(`.${styles.caret}`);
    const hello = hero?.querySelector<HTMLElement>(`.${styles.hello}`);
    const marquee = hero?.querySelector<HTMLElement>(`.${styles.marquee}`);
    const pen = hero?.querySelector<HTMLElement>(`.${styles.introCursor}`);
    const real = hero?.querySelector<HTMLElement>(`.${styles.wanderA}`);
    if (!hero || !box || !letters.length || !caret || !hello || !marquee || !pen || !real || window.scrollY > 10) {
      root.removeAttribute("data-intro");
      return;
    }
    root.setAttribute("data-intro-running", "");

    let over = false;
    let frame = 0;
    const timers: number[] = [];
    const skips = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

    /** Stop this run where it is: its timers, its frame, its listeners, and
     *  any stage it had reached, so a fresh run starts clean. */
    const stop = () => {
      over = true;
      cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      skips.forEach((name) => window.removeEventListener(name, onInput));
      letters.forEach((letter) => (letter.style.opacity = ""));
      hello.style.clipPath = "";
      pen.style.opacity = "";
      marquee.style.width = "";
      marquee.style.height = "";
      INTRO_MARKS.forEach((mark) => root.removeAttribute(mark));
    };

    /** The end, or a skip: show the finished hero, the rest fading in. */
    const finish = () => {
      if (over) return;
      stop();
      root.removeAttribute("data-intro-running");
      root.setAttribute("data-intro-out", "");
      root.removeAttribute("data-intro");
      window.setTimeout(() => root.removeAttribute("data-intro-out"), T.restIn + 900);
      // The name is made: the Product engineer, now in, comes to check it.
      window.setTimeout(() => window.dispatchEvent(new Event(INSPECT)), T.restIn + T.toCheck);
    };

    // Any input skips it.
    const onInput = () => finish();
    skips.forEach((name) => window.addEventListener(name, onInput, { passive: true }));

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    /** Runs `step` with eased progress 0 to 1 over `ms`. */
    const tween = (ms: number, step: (t: number, raw: number) => void, curve = ease) =>
      new Promise<void>((resolve) => {
        const start = performance.now();
        const tick = (now: number) => {
          if (over) return resolve();
          const raw = Math.min(1, (now - start) / ms);
          step(curve(raw), raw);
          if (raw < 1) frame = requestAnimationFrame(tick);
          else resolve();
        };
        frame = requestAnimationFrame(tick);
      });

    // The pen's tip, from its own top-left: the arrow points right, its
    // tip at (21, 2.5) of the 24-unit arrow.
    const tipOf = (cursor: HTMLElement) => {
      const c = cursor.getBoundingClientRect();
      const a = cursor.querySelector("svg")!.getBoundingClientRect();
      return { x: a.left + (a.width * 21) / 24 - c.left, y: a.top + (a.height * 2.5) / 24 - c.top };
    };
    let tip = { x: 0, y: 0 };
    let at = { x: 0, y: 0 };
    const place = (x: number, y: number) => {
      at = { x, y };
      pen.style.transform = `translate3d(${(x - tip.x).toFixed(1)}px, ${(y - tip.y).toFixed(1)}px, 0)`;
    };
    const glide = (x: number, y: number, ms: number) => {
      const from = at;
      return tween(ms, (t) => place(from.x + (x - from.x) * t, from.y + (y - from.y) * t));
    };

    // The CSS parts of the storyboard: the falls and the fade.
    root.style.setProperty("--intro-mat-fall", `${T.matFall}ms`);
    root.style.setProperty("--intro-object-fall", `${T.objectFall}ms`);
    root.style.setProperty("--intro-object-gap", `${T.objectGap}ms`);
    root.style.setProperty("--intro-rest-in", `${T.restIn}ms`);

    const run = async () => {
      // Allo and the handwriting must be in before anything is measured.
      await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
      if (over) return;
      // The desk alone, for a moment, before the mat comes down.
      await wait(T.desk);
      root.setAttribute("data-intro-mat", "");
      await wait(T.toObjects);
      root.setAttribute("data-intro-objects", "");
      await wait(T.toPen);
      if (over) return;

      // Measure once the mat has landed, in the hero's own coordinates.
      const h = hero.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const r = real.querySelector("svg")!.getBoundingClientRect();
      const rest = { x: r.left + (r.width * 21) / 24 - h.left, y: r.top + (r.height * 2.5) / 24 - h.top };
      const corner = { x: b.left - h.left, y: b.top - h.top };
      const far = { x: b.right - h.left, y: b.bottom - h.top };
      const scale = b.width / box.offsetWidth || 1;
      pen.style.opacity = "0";
      tip = tipOf(pen);

      // In from the lower left, to where the note starts.
      const note = hello.getBoundingClientRect();
      const left = note.left - h.left;
      const line = note.top - h.top + note.height * 0.62;
      place(left - 150, line + 110);
      pen.style.opacity = "1";
      await glide(left, line, T.penIn);
      if (over) return;

      // Write "Hey there! I am.." first, in his hand: the ink shows just
      // behind the tip, which bobs a little as it forms the letters.
      await tween(
        T.write,
        (t, raw) => {
          place(left + note.width * t, line - Math.sin(raw * Math.PI * 14) * note.height * 0.16);
          const edge = (-5 + t * 110).toFixed(2);
          hello.style.clipPath = `polygon(-5% -40%, ${edge}% -40%, ${edge}% 140%, -5% 140%)`;
        },
        (t) => t,
      );
      if (over) return;
      hello.style.clipPath = "none";
      await wait(T.written);
      if (over) return;

      // Then down to the box's top-left corner, and drag out the box, as
      // in a design tool.
      await glide(corner.x, corner.y, T.toBox);
      if (over) return;
      root.setAttribute("data-intro-drawing", "");
      await tween(T.drag, (t) => {
        const x = corner.x + (far.x - corner.x) * t;
        const y = corner.y + (far.y - corner.y) * t;
        place(x, y);
        marquee.style.width = `${((x - corner.x) / scale).toFixed(1)}px`;
        marquee.style.height = `${((y - corner.y) / scale).toFixed(1)}px`;
      });
      if (over) return;
      root.setAttribute("data-intro-box", "");
      root.removeAttribute("data-intro-drawing");
      await wait(T.boxPop);

      // Click into the box and type the name, a caret at the next letter.
      const first = letters[0].getBoundingClientRect();
      const caretAt = (x: number) => {
        caret.style.left = `${((x - b.left) / scale).toFixed(1)}px`;
        caret.style.top = `${((first.top - b.top) / scale + first.height * 0.12).toFixed(1)}px`;
        caret.style.height = `${(first.height * 0.76).toFixed(1)}px`;
      };
      await glide(first.left - h.left + 6, first.top - h.top + first.height * 0.86, T.toType);
      if (over) return;
      caretAt(first.left);
      root.setAttribute("data-intro-typing", "");
      await wait(T.caretWait);
      for (const letter of letters) {
        if (over) return;
        letter.style.opacity = "1";
        caretAt(letter.getBoundingClientRect().right);
        await wait(T.letter + Math.random() * T.letterJitter);
      }
      await wait(T.typed);
      root.removeAttribute("data-intro-typing");
      if (over) return;

      // Back to where the real cursor rests, which then takes over.
      await glide(rest.x, rest.y, T.penHome);
      finish();
    };
    run();

    // Leaving the page (or React's development double run) stops this run
    // but does not end the intro: a fresh mount plays it from the start.
    return stop;
  }, []);

  return null;
}

/* ------------------------------------------------------------------ */
/* Resize the name box                                                  */
/* ------------------------------------------------------------------ */

/** How small and how large the name box goes, as a scale. */
const NAME_MIN = 0.6;
const NAME_MAX = 1.6;
/** How far past a limit the rubber band lets it stretch, in scale. */
const NAME_BAND = 0.6;

/**
 * The selection box round the name can be resized, as in a design tool
 * (Rahul, 24 November 2026). Drag any corner handle: the box scales evenly
 * from its centre, following the pointer's distance from the centre, and
 * the name scales with it. Past NAME_MIN or NAME_MAX it rubber bands, and on
 * release it springs back to the limit from the speed it was let go at;
 * inside them it stays where it was put. A double-click on a handle springs
 * it back to its first size. Grab it mid-spring and it stops where it is.
 *
 * Built to the fluid-interactions rules with its physics (physics.ts), no
 * library: per-frame work writes --name-scale on the box directly, never
 * React state, and pointerup, pointercancel and lostpointercapture all end
 * the drag. The scale is a transform, so nothing below the name moves. The
 * handles are a pointer toy, hidden from screen readers like before.
 */
export function ResizeHandles() {
  const scale = useRef(1);
  const frame = useRef(0);
  const drag = useRef<{
    id: number;
    box: HTMLElement;
    cx: number;
    cy: number;
    reach: number;
    start: number;
    speed: VelocityTracker;
  } | null>(null);

  const write = (box: HTMLElement, value: number) => {
    scale.current = value;
    box.style.setProperty("--name-scale", value.toFixed(4));
  };

  /** A spring from where it is, at the speed it has, to `target`. */
  const settle = (box: HTMLElement, target: number, velocity: number) => {
    cancelAnimationFrame(frame.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spring = still ? noBounce(springFromResponse(0.4, 0.9)) : springFromResponse(0.4, 0.9);
    let x = scale.current;
    let v = velocity;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      v += ((-spring.stiffness * (x - target) - spring.damping * v) / spring.mass) * dt;
      x += v * dt;
      if (Math.abs(x - target) < 0.0005 && Math.abs(v) < 0.002) {
        write(box, target);
        frame.current = 0;
        return;
      }
      write(box, x);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerDown = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.button !== 0 || drag.current) return;
    const box = event.currentTarget.parentElement;
    if (!box) return;
    // Catch it mid-spring: carry on from where it is on screen. The
    // engineer may have moved it since, so read it from the box.
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    scale.current = scaleOf(box);
    const r = box.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const speed = new VelocityTracker();
    speed.add(scale.current, 0);
    drag.current = {
      id: event.pointerId,
      box,
      cx,
      cy,
      reach: Math.max(8, Math.hypot(event.clientX - cx, event.clientY - cy)),
      start: scale.current,
      speed,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    box.dataset.resizing = "";
    event.preventDefault();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const d = drag.current;
    if (!d || event.pointerId !== d.id) return;
    const pulled = (d.start * Math.hypot(event.clientX - d.cx, event.clientY - d.cy)) / d.reach;
    write(d.box, applyRubberBand(pulled, NAME_MIN, NAME_MAX, NAME_BAND));
    d.speed.add(scale.current, 0);
  };

  const onEnd = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const d = drag.current;
    if (!d || event.pointerId !== d.id) return;
    drag.current = null;
    delete d.box.dataset.resizing;
    const velocity = d.speed.get().x;
    const target = Math.min(NAME_MAX, Math.max(NAME_MIN, scale.current));
    if (target !== scale.current) settle(d.box, target, velocity);
    callEngineer(d.box, target, true, (even) => settle(d.box, even, 0));
  };

  // Back to the first size: the engineer checks it but leaves it there.
  const onDoubleClick = (event: ReactMouseEvent<HTMLSpanElement>) => {
    const box = event.currentTarget.parentElement;
    if (!box) return;
    scale.current = scaleOf(box);
    settle(box, 1, 0);
    callEngineer(box, 1, false, () => {});
  };

  return (
    <>
      {(["tl", "tr", "bl", "br"] as const).map((corner) => (
        <span
          key={corner}
          className={styles.handle}
          data-corner={corner}
          data-tone="sky"
          data-resize=""
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onEnd}
          onPointerCancel={onEnd}
          onLostPointerCapture={onEnd}
          onDoubleClick={onDoubleClick}
        />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* The Product engineer's check                                         */
/* ------------------------------------------------------------------ */

/**
 * A designer makes the name box; an engineer checks it (Rahul, 24 November
 * 2026: the Bangalore cursor "doesn't make sense"). After the intro, and
 * after a visitor resizes the box, INSPECT goes out: the Product engineer
 * cursor (Wander with `inspects`) comes to the box, and while it reads them
 * the box's specs show (SpecMarks), measured from the box as it is.
 *
 * After a visitor's resize the engineer also fixes it (Rahul, the same
 * day: "the product engineer comes and makes it even"): if the spacing
 * beside the name is off the 8-point grid, it takes the corner handle and
 * drags the box to the nearest size where it is on it (evenScale).
 *
 * Then the designer acts on it (Rahul, the same day: "product designer
 * comes and does font weight changes"). When the check ends, CHECKED goes
 * out: if the new size wants a new weight (weightFor), the Product designer
 * cursor (Wander with `tweaks`) comes to the name, clicks into it, and moves
 * its weight there, the font tag counting with it.
 */
export const INSPECT = "interactive-inspect";
const CHECKED = "interactive-checked";

/** The loop, in ms: the engineer on the box's right edge, its slide down
 *  it, or its move to the corner handle and its drag there, and its wait
 *  before it goes back; the designer's weight change and its wait after. */
const CHECK = { hold: 1100, slide: 520, toHandle: 420, drag: 600, after: 700, weigh: 700, weighed: 600 };

/** The grid the engineer keeps the spacing on. */
const GRID = 8;

/**
 * The name's weight for the box's scale. Display type looks heavier as it
 * grows, so a designer makes it lighter; smaller type needs the weight.
 * Black (900) up to 1.15 times, ExtraBold (800) to 1.4 times, Bold (700)
 * above.
 */
function weightFor(scale: number) {
  return scale <= 1.15 ? 900 : scale <= 1.4 ? 800 : 700;
}

/** The box's scale and the name's weight, as written on the box's style
 *  (ResizeHandles and the designer write them; CSS reads them). */
const scaleOf = (box: HTMLElement) => parseFloat(box.style.getPropertyValue("--name-scale")) || 1;
const weightOf = (box: HTMLElement) => parseFloat(box.style.getPropertyValue("--name-weight")) || 900;
const setWeight = (box: HTMLElement, weight: number) => box.style.setProperty("--name-weight", weight.toFixed(1));
const setScale = (box: HTMLElement, scale: number) => box.style.setProperty("--name-scale", scale.toFixed(4));

/** The spacing beside the name on screen: from the box's left edge to the
 *  first letter, as the specs measure it. */
function gapOf(box: HTMLElement) {
  const first = box.querySelector<HTMLElement>(`#hero-name .${styles.letter}`);
  return first ? first.getBoundingClientRect().left - box.getBoundingClientRect().left : 0;
}

/** The spacing the box will have at `scale`. The border keeps its 2px on
 *  screen at any scale (it undoes the scale); the rest grows with it. */
function gapAt(box: HTMLElement, scale: number) {
  return 2 + ((gapOf(box) - 2) * scale) / scaleOf(box);
}

/**
 * The scale that puts the spacing on the grid, the nearest one inside the
 * box's limits, for a box at `scale` with `gap`; null when it is on the
 * grid already.
 */
function evenScale(scale: number, gap: number): number | null {
  const near = Math.round(gap / GRID) * GRID;
  if (Math.abs(gap - near) < 0.5) return null;
  const per = (gap - 2) / scale;
  const fits = [near, near - GRID, near + GRID]
    .map((target) => (target - 2) / per)
    .filter((s) => s >= NAME_MIN && s <= NAME_MAX)
    .sort((a, b) => Math.abs(a - scale) - Math.abs(b - scale));
  return fits[0] ?? null;
}

let specsTimer = 0;

/** Shows the specs for `ms`, or longer if they already show for longer.
 *  "font" shows the font tag alone, while the designer sets the weight. */
function showSpecs(ms: number, only?: "font") {
  const root = document.documentElement;
  root.setAttribute("data-specs", only ?? "");
  window.clearTimeout(specsTimer);
  specsTimer = window.setTimeout(() => root.removeAttribute("data-specs"), ms);
}

/**
 * After the box is resized to `scale`: show the specs until the engineer
 * is there, and call it, to put the spacing on the grid (`fix`) and check
 * it. Under reduced motion, or on a phone, no cursor travels: `settleTo`
 * takes the box to the even size at once, and the weight is set for it.
 */
function callEngineer(box: HTMLElement, scale: number, fix: boolean, settleTo: (scale: number) => void) {
  showSpecs(1600);
  if (prefersReducedMotion() || window.innerWidth < 768) {
    const even = fix ? evenScale(scale, gapAt(box, scale)) : null;
    if (even !== null) settleTo(even);
    setWeight(box, weightFor(even ?? scale));
    return;
  }
  window.dispatchEvent(new CustomEvent(INSPECT, { detail: { fix } }));
}

/**
 * The box's specs, as a design tool's handoff view draws them, in the
 * engineer's yellow: its size on the bottom edge, the font and its size on
 * the top edge, and the padding either side of the name. Every number is
 * measured from the box on the page, at its current scale, and redrawn as
 * the box is resized. The marks sit beside the box, not in it, so they keep
 * their size on screen when the box scales. They show while the box is
 * resized and while <html data-specs> is set (showSpecs).
 */
export function SpecMarks() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const wrap = node?.parentElement;
    const box = wrap?.querySelector<HTMLElement>(`.${styles.nameBox}`);
    const name = box?.querySelector<HTMLElement>("#hero-name");
    const left = node?.querySelector<HTMLElement>('[data-spec="left"]');
    const right = node?.querySelector<HTMLElement>('[data-spec="right"]');
    const size = node?.querySelector<HTMLElement>('[data-spec="size"]');
    const font = node?.querySelector<HTMLElement>('[data-spec="font"]');
    if (!node || !wrap || !box || !name || !left || !right || !size || !font) return;
    const weights: Record<string, string> = { "400": "Regular", "500": "Medium", "600": "SemiBold", "700": "Bold", "800": "ExtraBold", "900": "Black" };

    const measure = () => {
      const w = wrap.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const letters = [...name.querySelectorAll<HTMLElement>(`.${styles.letter}`)].map((l) => l.getBoundingClientRect());
      if (!letters.length || !b.width) return;
      const textLeft = Math.min(...letters.map((l) => l.left));
      const textRight = Math.max(...letters.map((l) => l.right));
      // The name's line box is one em tall, so its middle is the middle of
      // the capitals; a letter's own box also holds the font's descent.
      const line = name.getBoundingClientRect();
      const textMid = (line.top + line.bottom) / 2;
      const scale = b.width / box.offsetWidth || 1;
      const css = getComputedStyle(name);
      const px = (n: number) => `${n.toFixed(1)}px`;

      left.style.left = px(b.left - w.left);
      left.style.top = px(textMid - w.top);
      left.style.width = px(textLeft - b.left);
      left.firstElementChild!.textContent = String(Math.round(textLeft - b.left));

      right.style.left = px(textRight - w.left);
      right.style.top = px(textMid - w.top);
      right.style.width = px(b.right - textRight);
      right.firstElementChild!.textContent = String(Math.round(b.right - textRight));

      size.style.left = px(b.left - w.left + b.width / 2);
      size.style.top = px(b.bottom - w.top);
      size.textContent = `${Math.round(b.width)} × ${Math.round(b.height)}`;

      font.style.left = px(b.right - w.left - 16);
      font.style.top = px(b.top - w.top);
      // Mid-change the weight is between two names: show the nearest.
      const weight = String(Math.round(parseFloat(css.fontWeight) / 100) * 100);
      font.textContent = `Allo ${weights[weight] ?? weight} · ${Math.round(parseFloat(css.fontSize) * scale)}px`;
    };

    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    measure();
    document.fonts?.ready.then(schedule);
    // The scale is written on the box's style as it is resized.
    const changes = new MutationObserver(schedule);
    changes.observe(box, { attributes: true, attributeFilter: ["style"] });
    const sizes = new ResizeObserver(schedule);
    sizes.observe(box);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      sizes.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <span ref={ref} className={styles.specs} aria-hidden="true">
      <span className={styles.specGap} data-spec="left">
        <b />
      </span>
      <span className={styles.specGap} data-spec="right">
        <b />
      </span>
      <span className={styles.specTag} data-spec="size" />
      <span className={styles.specTag} data-spec="font" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Wander                                                               */
/* ------------------------------------------------------------------ */

/**
 * Moves its child around its spot like a teammate's cursor on a shared
 * canvas. A hand on a mouse does not float: it makes a quick stroke to a
 * point, speeding up and slowing down, along a slight arc, then rests, and
 * now and then nudges a few pixels while it rests. A cursor never turns.
 * (Rahul, 24 November 2026: the old drift, on sine waves with a sway, looked
 * odd and unreal.) `seed` keeps two cursors out of step. Still for a visitor
 * who asks for less motion, and idle off screen or in a hidden tab.
 */
export function Wander({
  children,
  className,
  seed,
  ampX = 70,
  ampY = 40,
  inspects = false,
  tweaks = false,
}: {
  children: ReactNode;
  className?: string;
  seed: number;
  ampX?: number;
  ampY?: number;
  /** The Product engineer: checks the name box's specs on INSPECT. */
  inspects?: boolean;
  /** The Product designer: sets the name's weight on CHECKED. */
  tweaks?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    let x = 0;
    let y = 0;
    let raf = 0;
    let timer = 0;
    let running = false;
    let checking = false;
    let work = 0;
    let land: (() => void) | null = null;
    let leg: {
      x0: number;
      y0: number;
      cx: number;
      cy: number;
      x1: number;
      y1: number;
      start: number;
      duration: number;
      then?: () => void;
    } | null = null;

    const place = () => {
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    /** Speeds up, then slows down, as a hand does over a short stroke. */
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

    /** One stroke to (tx, ty). `then` runs when it lands, in place of a
     *  rest; `duration` and `straight` are for the check's slide. */
    const go = (tx: number, ty: number, how: { then?: () => void; duration?: number; straight?: boolean } = {}) => {
      const dx = tx - x;
      const dy = ty - y;
      const distance = Math.hypot(dx, dy) || 1;
      // A wrist moves in an arc: bend the path a little to one side.
      const bend = how.straight ? 0 : (Math.random() * 2 - 1) * distance * 0.22;
      leg = {
        x0: x,
        y0: y,
        cx: (x + tx) / 2 - (dy / distance) * bend,
        cy: (y + ty) / 2 + (dx / distance) * bend,
        x1: tx,
        y1: ty,
        start: performance.now(),
        // Longer strokes take longer, but not in proportion.
        duration: how.duration ?? Math.min(1300, 260 + Math.sqrt(distance) * 70),
        then: how.then,
      };
      raf = requestAnimationFrame(step);
    };

    const step = (now: number) => {
      if (!leg) return;
      const t = Math.min(1, (now - leg.start) / leg.duration);
      const e = ease(t);
      const u = 1 - e;
      x = u * u * leg.x0 + 2 * u * e * leg.cx + e * e * leg.x1;
      y = u * u * leg.y0 + 2 * u * e * leg.cy + e * e * leg.y1;
      place();
      if (t < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      const then = leg.then;
      leg = null;
      if (then) then();
      else rest();
    };

    /** Rest, then either nudge a little or make the next stroke. While the
     *  hero's intro plays, it keeps resting where it is. */
    const rest = () => {
      timer = window.setTimeout(() => {
        timer = 0;
        if (!running) return;
        if (document.documentElement.hasAttribute("data-intro")) {
          rest();
          return;
        }
        if (Math.random() < 0.3) {
          go(x + (Math.random() * 2 - 1) * 8, y + (Math.random() * 2 - 1) * 6);
        } else {
          go((Math.random() * 2 - 1) * ampX, (Math.random() * 2 - 1) * ampY);
        }
      }, 600 + Math.random() * 2200);
    };

    const sync = (onScreen: boolean) => {
      const next = onScreen && !document.hidden;
      if (next === running) return;
      running = next;
      if (running) {
        timer = window.setTimeout(() => {
          timer = 0;
          rest();
        }, seed * 350);
      } else {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
        timer = 0;
        leg = null;
        checking = false;
        stopWork();
      }
    };

    /* Visits to the name box: the engineer's check and the designer's
       weight change. While on one, the cursor does not wander. */

    /** This cursor's offset that puts its tip on a point of the page. The
     *  tip is at (3, 2.5) of the 24-unit arrow, or (21, 2.5) when it points
     *  right. */
    const offsetTo = (px: number, py: number) => {
      const n = node.getBoundingClientRect();
      const a = node.querySelector("svg")?.getBoundingClientRect() ?? n;
      const right = node.querySelector('[data-point="right"]') !== null;
      const tipX = a.left + (a.width * (right ? 21 : 3)) / 24 - n.left;
      const tipY = a.top + (a.height * 2.5) / 24 - n.top;
      return [px - (n.left - x) - tipX, py - (n.top - y) - tipY] as const;
    };
    /** On screen, not on a visit, after the intro, and not on a phone,
     *  where its label would run off the screen. */
    const free = () =>
      running && !checking && !document.documentElement.hasAttribute("data-intro") && window.innerWidth >= 768;
    const leave = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      timer = 0;
      leg = null;
      checking = true;
    };
    const back = () => {
      checking = false;
      go((Math.random() * 2 - 1) * ampX, (Math.random() * 2 - 1) * ampY);
    };
    const nameBox = () => document.querySelector<HTMLElement>(`#top .${styles.nameBox}`);

    /** Runs `step` with eased progress 0 to 1 over `ms`, then `then`. The
     *  weight change and the drag use it. `stop`, if given, ends it early
     *  where it is (a visitor took the handle). */
    const animate = (ms: number, step: (e: number) => void, then: () => void, stop?: () => boolean) => {
      const start = performance.now();
      land = () => step(1);
      const tick = (now: number) => {
        if (stop?.()) {
          work = 0;
          land = null;
          then();
          return;
        }
        const t = Math.min(1, (now - start) / ms);
        step(ease(t));
        if (t < 1) {
          work = requestAnimationFrame(tick);
          return;
        }
        work = 0;
        land = null;
        then();
      };
      work = requestAnimationFrame(tick);
    };
    /** Stopped mid-change (off screen, or gone): land where it was going. */
    function stopWork() {
      if (!work) return;
      cancelAnimationFrame(work);
      work = 0;
      land?.();
      land = null;
    }

    /**
     * The engineer's check (Rahul, 24 November 2026): go to the name box's
     * right edge, where the specs show, and read them. After a visitor's
     * resize (`fix`), if the spacing is off the grid, take the bottom-right
     * handle and drag the box to the even size, the specs counting with it;
     * else slide down the edge as if reading on. Then go back and say the
     * check is done (CHECKED).
     */
    const onInspect = (event: Event) => {
      const fix = (event as CustomEvent<{ fix?: boolean } | null>).detail?.fix === true;
      const box = nameBox();
      if (!free() || !box) return;
      leave();
      const b = box.getBoundingClientRect();
      const [x1, y1] = offsetTo(b.right + 3, b.top + b.height * 0.22);
      const done = () => {
        timer = window.setTimeout(() => {
          back();
          window.dispatchEvent(new Event(CHECKED));
        }, CHECK.after);
      };
      go(x1, y1, {
        then: () => {
          const from = scaleOf(box);
          const even = fix ? evenScale(from, gapOf(box)) : null;
          showSpecs(CHECK.hold + (even === null ? CHECK.slide : CHECK.toHandle + CHECK.drag) + CHECK.after);
          timer = window.setTimeout(() => {
            const now = box.getBoundingClientRect();
            if (even === null) {
              const [x2, y2] = offsetTo(now.right + 3, now.top + now.height * 0.72);
              go(x2, y2, { duration: CHECK.slide, straight: true, then: done });
              return;
            }
            // To the corner handle, then drag it: the box scales from its
            // centre, so the corner moves, and the tip stays on it.
            const [hx, hy] = offsetTo(now.right, now.bottom);
            go(hx, hy, {
              duration: CHECK.toHandle,
              straight: true,
              then: () => {
                node.setAttribute("data-press", "");
                animate(
                  CHECK.drag,
                  (e) => {
                    setScale(box, from + (even - from) * e);
                    const corner = box.getBoundingClientRect();
                    [x, y] = offsetTo(corner.right, corner.bottom);
                    place();
                  },
                  () => {
                    node.removeAttribute("data-press");
                    done();
                  },
                  () => box.hasAttribute("data-resizing"),
                );
              },
            });
          }, CHECK.hold);
        },
      });
    };

    /**
     * The designer's change (Rahul, 24 November 2026): if the checked size
     * wants a new weight, go to the name's first letter, click into it, and
     * move the weight there while the font tag shows alone, then go back.
     */
    const onTweak = () => {
      const box = nameBox();
      const name = box?.querySelector<HTMLElement>("#hero-name");
      const first = name?.querySelector<HTMLElement>(`.${styles.letter}`);
      if (!free() || !box || !name || !first) return;
      const from = weightOf(box);
      const to = weightFor(scaleOf(box));
      if (from === to) return;
      leave();
      const f = first.getBoundingClientRect();
      const l = name.getBoundingClientRect();
      const [tx, ty] = offsetTo(f.left + 8, (l.top + l.bottom) / 2);
      go(tx, ty, {
        then: () => {
          node.setAttribute("data-press", "");
          window.setTimeout(() => node.removeAttribute("data-press"), 160);
          showSpecs(CHECK.weigh + CHECK.weighed, "font");
          animate(
            CHECK.weigh,
            (e) => setWeight(box, from + (to - from) * e),
            () => {
              timer = window.setTimeout(back, CHECK.weighed);
            },
          );
        },
      });
    };
    if (inspects) window.addEventListener(INSPECT, onInspect);
    if (tweaks) window.addEventListener(CHECKED, onTweak);

    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync(visible);
    });
    io.observe(node);
    const onVisibility = () => sync(visible);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(INSPECT, onInspect);
      window.removeEventListener(CHECKED, onTweak);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      stopWork();
    };
  }, [seed, ampX, ampY, inspects, tweaks]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Draggable                                                            */
/* ------------------------------------------------------------------ */

/**
 * Pick it up and throw it. The element follows the pointer 1:1 while held
 * (pointer capture, so a fast drag never drops it), lifts and straightens a
 * little, and on release glides on with the speed it was let go at, then
 * slows to a stop. The gesture always ends: pointerup, pointercancel and
 * lostpointercapture all release it. Any new press catches it mid-glide.
 *
 * `within` names the ancestor it stays inside (a selector for `closest`);
 * without it, the element it is placed in. Inside something turned (the
 * brush on the AI mat's palette, 26 November 2026), it still follows the
 * pointer 1:1: the move is turned back by the parent's `rotate`.
 */
export function Draggable({
  children,
  className,
  style,
  within,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  within?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = prefersReducedMotion();
    /* x and y are the move on screen. */
    let x = 0;
    let y = 0;
    /* The parent's turn, in radians, read at each press: it changes with
       the window (the palette turns only from 960px). */
    let turn = 0;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;
    let vx = 0;
    let vy = 0;
    let lastT = 0;
    let lastX = 0;
    let lastY = 0;
    let held: number | null = null;
    let glide = 0;
    /* How far the element may travel from where the layout put it: it stays
       inside its section, so a hard throw cannot lose it off the page. Read
       at each press, since the section's size changes with the window. */
    let bounds = { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity };

    /** Fastest throw, in pixels per 60 Hz frame. A jumpy pointer (or a
     *  single big move event) would otherwise launch it across the page. */
    const MAX_SPEED = 45;
    const clampSpeed = (v: number) => Math.max(-MAX_SPEED, Math.min(MAX_SPEED, v));

    const measure = () => {
      const parent = node.offsetParent as HTMLElement | null;
      const area = (within ? node.closest<HTMLElement>(within) : null) ?? parent ?? document.body;
      const rotate = parent ? getComputedStyle(parent).rotate : "none";
      turn = rotate.endsWith("deg") ? (parseFloat(rotate) * Math.PI) / 180 : 0;
      const a = area.getBoundingClientRect();
      const r = node.getBoundingClientRect();
      /* r includes the current translate; take it off to get the resting box. */
      const left = r.left - x;
      const top = r.top - y;
      bounds = {
        minX: a.left - left,
        maxX: a.right - (left + r.width),
        minY: a.top - top,
        maxY: a.bottom - (top + r.height),
      };
    };
    const place = () => {
      /* `translate` moves it in its parent's turned frame, so turn the
         screen move back by the parent's turn first. */
      const cos = Math.cos(-turn);
      const sin = Math.sin(-turn);
      const tx = x * cos - y * sin;
      const ty = x * sin + y * cos;
      node.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
    };
    const coast = () => {
      vx *= 0.92;
      vy *= 0.92;
      x += vx;
      y += vy;
      /* Meet an edge with a soft bounce, losing most of the speed. */
      if (x < bounds.minX || x > bounds.maxX) {
        x = Math.max(bounds.minX, Math.min(bounds.maxX, x));
        vx *= -0.35;
      }
      if (y < bounds.minY || y > bounds.maxY) {
        y = Math.max(bounds.minY, Math.min(bounds.maxY, y));
        vy *= -0.35;
      }
      place();
      glide = Math.hypot(vx, vy) > 0.15 ? requestAnimationFrame(coast) : 0;
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      cancelAnimationFrame(glide);
      measure();
      held = event.pointerId;
      node.setPointerCapture(held);
      startX = lastX = event.clientX;
      startY = lastY = event.clientY;
      lastT = event.timeStamp;
      originX = x;
      originY = y;
      vx = vy = 0;
      node.dataset.held = "";
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== held) return;
      x = Math.max(bounds.minX, Math.min(bounds.maxX, originX + event.clientX - startX));
      y = Math.max(bounds.minY, Math.min(bounds.maxY, originY + event.clientY - startY));
      /* At least one frame apart, so two events in the same millisecond do
         not read as an enormous speed. */
      const dt = Math.max(16.7, event.timeStamp - lastT);
      /* Speed in pixels per 60 Hz frame, smoothed so one jumpy event does
         not decide the throw. */
      vx = clampSpeed(vx * 0.6 + ((event.clientX - lastX) / dt) * 16.7 * 0.4);
      vy = clampSpeed(vy * 0.6 + ((event.clientY - lastY) / dt) * 16.7 * 0.4);
      lastX = event.clientX;
      lastY = event.clientY;
      lastT = event.timeStamp;
      place();
    };
    const end = (event: PointerEvent) => {
      if (event.pointerId !== held) return;
      held = null;
      delete node.dataset.held;
      /* A pointer that stopped before letting go has no throw left. */
      if (event.timeStamp - lastT > 80) vx = vy = 0;
      if (!still) glide = requestAnimationFrame(coast);
    };

    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", end);
    node.addEventListener("pointercancel", end);
    node.addEventListener("lostpointercapture", end);
    return () => {
      cancelAnimationFrame(glide);
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", end);
      node.removeEventListener("pointercancel", end);
      node.removeEventListener("lostpointercapture", end);
    };
  }, [within]);

  return (
    <div ref={ref} className={className} style={style} data-zoom="off">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* InView                                                               */
/* ------------------------------------------------------------------ */

/**
 * Marks its element with `data-in` the first time a fifth of it is on
 * screen, and never takes it off: entrances play once. The CSS decides what
 * entering looks like, so a section without JavaScript simply shows.
 */
export function InView({
  as: Tag = "div",
  id,
  label,
  children,
  className,
  threshold = 0.2,
}: {
  as?: "div" | "section" | "header";
  id?: string;
  /** An accessible name, for a section with no visible title. */
  label?: string;
  children: ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} id={id} aria-label={label} className={className} data-armed="" data-in={seen ? "" : undefined}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Dock                                                                 */
/* ------------------------------------------------------------------ */

export type DockSection = { id: string; label: string };

/**
 * The paper peel (PeelCorner) animates the root's old picture, the screen
 * as it was.
 * React cancels the root's part in a view transition unless <html> carries
 * its own view-transition-name inline, so this sets it for this one
 * navigation and takes it off once the lift is over; every other navigation
 * keeps React's default.
 */
function keepRootForLift() {
  const root = document.documentElement;
  root.style.viewTransitionName = "root";
  window.setTimeout(() => root.style.removeProperty("view-transition-name"), 1500);
}

/** The numbers engraved at each centimetre mark: more than any ruler
 *  shows; the plate clips the rest. */
const RULER_NUMBERS = Array.from({ length: 16 }, (_, i) => i + 1);

/**
 * The page's navigation: a steel ruler lying along the foot of the mat
 * (Rahul, 24 November 2026: the dark bar "is not setting with the whole
 * theme"; he chose the ruler). Brushed steel with engraved ticks on both
 * edges, a number at each centimetre and a hanging hole at its right end,
 * seen from straight above like the objects, its shadow down and to the
 * right like every shadow on the page.
 *
 * The sections are engraved marks; the one you are reading is filled in,
 * and a red stop clipped to the ruler's top edge slides to it on a spring.
 * You are reading the last section whose top is above a line just above
 * the middle of the screen, or the last section once the page can scroll
 * no further (Contact is shorter than that line is deep). A click scrolls
 * to it.
 *
 * Its version switch (Interactive / Minimal) came off on 25 November 2026:
 * the screen's lifted corner (PeelCorner) is the way to the minimal site.
 */
export function Dock({ sections }: { sections: readonly DockSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const stop = useRef<HTMLSpanElement>(null);
  const marks = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const pick = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const root = document.documentElement;
      let current = sections[0]?.id;
      for (const s of sections) {
        const top = document.getElementById(s.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = s.id;
      }
      const last = sections[sections.length - 1];
      if (last && window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = last.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  // The stop slides to the centre of the current mark. The first time, it
  // is placed there before it shows, so it does not slide in from the end.
  useEffect(() => {
    const place = () => {
      const node = stop.current;
      const list = marks.current;
      const mark = list?.querySelector<HTMLElement>('[aria-current="location"]');
      if (!node || !list || !mark) return;
      // The mark's place is from the list, the stop's from the ruler.
      node.style.translate = `${(list.offsetLeft + mark.offsetLeft + mark.offsetWidth / 2).toFixed(1)}px 0`;
      if (!node.hasAttribute("data-on")) requestAnimationFrame(() => node.setAttribute("data-on", ""));
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <nav className={styles.dock} aria-label="Sections">
      <span className={styles.dockSteel} aria-hidden="true">
        {RULER_NUMBERS.map((n) => (
          <span key={n} className={styles.dockNum} style={{ "--n": n } as CSSProperties}>
            {n}
          </span>
        ))}
      </span>
      <span className={styles.dockHole} aria-hidden="true" />

      <ul ref={marks} className={styles.dockSections}>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={styles.dockLink}
              aria-current={active === s.id ? "location" : undefined}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <span ref={stop} className={styles.dockStop} aria-hidden="true" />
    </nav>
  );
}

/**
 * The way to the minimal site: the screen's bottom-right corner, lifted a
 * little like the corner of a sheet of paper (Rahul, 25 November 2026: "a
 * little lift on the right bottom, so user knows they can switch from
 * there"; the ruler's Interactive / Minimal switch came off). The paper's
 * back folds over a crease, with a pale patch under it where the minimal
 * site waits. It lifts further on hover or focus, where "minimal" shows in
 * his hand, and once on its own after the page settles.
 *
 * A click peels the whole screen away from this corner: the link carries
 * the "paper-lift" type (globals.css), and the peel starts from the
 * corner's lifted shape, so it simply carries on.
 */
export function PeelCorner() {
  return (
    <Link
      href="https://www.hirahul.xyz/"
      className={styles.peel}
      title="The minimal version of my site"
      aria-label="Switch to the minimal version of my site"
      transitionTypes={["paper-lift"]}
      onNavigate={keepRootForLift}
    >
      <span className={styles.peelUnder} aria-hidden="true" />
      {/* The word sits on the flap, up and left of the pointer, where the
          pixel cursor (drawn down and right of its tip) never covers it. */}
      <span className={styles.peelFlap} aria-hidden="true">
        <span className={styles.peelWord}>minimal</span>
      </span>
    </Link>
  );
}
