"use client";

import { useEffect, useRef, useState } from "react";
import { ASK_RAHUL_STATE_EVENT, openAskRahul, type AskRahulStateDetail } from "@/lib/ask-rahul-events";
import ClippyFace, { type ClippyMood } from "@/components/ask-rahul/ClippyFace";
import { MAT_SETTLED } from "./CanvasParts";
import styles from "./interactive.module.css";

/** Nobody has moved, scrolled or typed for this long: the clip dozes off. */
const SLEEP_AFTER_MS = 30_000;

/** How far the eyes travel toward the pointer, in the face's SVG units. */
const LOOK_RANGE = 2.4;

/**
 * The paperclip on the mat (Rahul, 24 November 2026: "I want Clippy"): it
 * opens Ask on /interactive, where the site's floating Ask pill is off. It
 * took the place of Memo, the sticky note, and keeps Memo's behaviour; only
 * the face changed (ClippyFace, our own drawing). This part decides the
 * mood and where the eyes look.
 *
 * - Asleep until the visitor first moves, scrolls, types or touches, and
 *   asleep again after SLEEP_AFTER_MS without any of that.
 * - Awake, its eyes follow the mouse.
 * - Hovered or pressed, it is happy. A click opens Ask.
 * - While Ask is open it listens, eyes toward the panel; while Ask finds an
 *   answer it thinks. AskRahul raises the panel's state as an event.
 *
 * Two places: `corner`, fixed in the mat's corner, and `talk`, large in the
 * Let's talk part, where it took the place of Bhumika's blob. Only one shows
 * at a time (Rahul, 25 November 2026: "having duplicate makes no sense"):
 * when the Contact mat brings the large one into view, the corner one flies
 * there and becomes it, and flies back when the mat leaves. Its class names
 * were .memo and friends until 25 November 2026.
 */
export default function Clippy({ variant = "corner" }: { variant?: "corner" | "talk" }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [awake, setAwake] = useState(false);
  const [hover, setHover] = useState(false);
  const [panel, setPanel] = useState<AskRahulStateDetail>({ open: false, busy: false });

  // Awake on any activity; asleep after a quiet spell.
  useEffect(() => {
    let timer = 0;
    const onActivity = () => {
      setAwake(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setAwake(false), SLEEP_AFTER_MS);
    };
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
    events.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));
    return () => {
      events.forEach((name) => window.removeEventListener(name, onActivity));
      window.clearTimeout(timer);
    };
  }, []);

  // The Ask panel's state.
  useEffect(() => {
    const onState = (event: Event) => setPanel((event as CustomEvent<AskRahulStateDetail>).detail);
    window.addEventListener(ASK_RAHUL_STATE_EVENT, onState);
    return () => window.removeEventListener(ASK_RAHUL_STATE_EVENT, onState);
  }, []);

  // Only one Clippy: the corner one flies into the Contact mat's place when
  // that comes into view, and back to the corner when it leaves. Shown and
  // hidden by data attributes, so the moves never re-render either one.
  //
  // The flight (Rahul, 25 November 2026: "a smoother curve ... a non-linear
  // motion"): along a gentle arc, not a straight line, eased in and out,
  // leaning a little into the turn. It aims at where its place is on every
  // frame, so a fast scroll, which moves that place, cannot leave it short
  // and then jumping up. Turned back mid-flight, it turns from where it is.
  //
  // The handover (Rahul: "when it comes up, there is glitch"): the two clips
  // are not drawn in the same proportions (the large one's name tag is
  // smaller for its size), so the flier lines up and scales by the face, not
  // the whole button, and the two crossfade, once the faces lie exactly on
  // each other, instead of swapping at once: after the flight in, and before
  // the flight out.
  useEffect(() => {
    const corner = ref.current;
    const talk = document.querySelector<HTMLElement>("[data-clippy-talk]");
    const cornerFace = corner?.querySelector("svg");
    const talkFace = talk?.querySelector("svg");
    if (variant !== "corner" || !corner || !talk || !cornerFace || !talkFace) return;

    type Spot = { x: number; y: number; s: number };
    const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    /** The crossfade at the large clip's end, after the flight in and before
     *  the flight out, while the two faces lie exactly on each other. */
    const BLEND_MS = 160;
    const place = ({ x, y, s }: Spot, lean = 0) => {
      corner.style.transform = `translate(${x}px, ${y}px) scale(${s}) rotate(${lean}deg)`;
    };
    /** How much of the large clip shows over the flier, 0 to 1. */
    const blend = (share: number) => {
      if (share <= 0) {
        delete talk.dataset.here;
        talk.style.opacity = "";
        corner.style.opacity = "";
        return;
      }
      talk.dataset.here = "";
      talk.style.opacity = share >= 1 ? "" : share.toFixed(3);
      corner.style.opacity = share >= 1 ? "0" : (1 - share).toFixed(3);
    };
    /** The eyes: the clip taking over looks where the other one looked. */
    const lookFrom = (from: HTMLElement, into: HTMLElement) => {
      for (const name of ["--look-x", "--look-y"]) into.style.setProperty(name, from.style.getPropertyValue(name));
    };

    let at: "corner" | "talk" = "corner";
    /** Where the flying clip is now, as an offset from its corner. */
    let now: Spot = { x: 0, y: 0, s: 1 };
    let frame = 0;

    // The corner face's centre and width, with no flight applied. The flier
    // turns and scales about that centre, so its face lands on the other's.
    const home = () => {
      const held = corner.style.transform;
      corner.style.transform = "";
      const button = corner.getBoundingClientRect();
      const face = cornerFace.getBoundingClientRect();
      corner.style.transform = held;
      const x = face.left + face.width / 2;
      const y = face.top + face.height / 2;
      corner.style.transformOrigin = `${x - button.left}px ${y - button.top}px`;
      return { x, y, w: face.width };
    };
    // The large clip's face, as an offset from the corner's: read live.
    const talkSpot = (from: { x: number; y: number; w: number }): Spot => {
      const face = talkFace.getBoundingClientRect();
      return { x: face.left + face.width / 2 - from.x, y: face.top + face.height / 2 - from.y, s: face.width / from.w };
    };

    const move = (to: "corner" | "talk") => {
      if (to === at) return;
      at = to;
      cancelAnimationFrame(frame);
      const base = home();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Leaving from the place itself (or from a handover under way): start
      // on the large clip's face, with as much of it showing as shows now.
      const shown = talk.dataset.here === undefined ? 0 : Number(talk.style.opacity || 1);
      if (to === "corner" && shown > 0) {
        now = talkSpot(base);
        lookFrom(talk, corner);
      }
      delete corner.dataset.away;
      const start = { ...now };
      const target = () => (to === "talk" ? talkSpot(base) : { x: 0, y: 0, s: 1 });
      let looked = false;
      const land = () => {
        blend(to === "talk" ? 1 : 0);
        if (to === "talk") corner.dataset.away = "";
        corner.style.opacity = "";
        now = to === "talk" ? target() : { x: 0, y: 0, s: 1 };
        corner.style.transform = "";
        frame = 0;
      };
      if (still) return land();

      const first = target();
      const distance = Math.hypot(first.x - start.x, first.y - start.y);
      const flightMs = Math.min(900, Math.max(520, distance * 0.9));
      // Out: the crossfade first, then the flight. In: the flight, then it.
      const fadeFirst = to === "corner" && shown > 0;
      const total = flightMs + BLEND_MS;
      const t0 = performance.now();
      const step = (time: number) => {
        const elapsed = Math.min(total, time - t0);
        const flown = fadeFirst ? elapsed - BLEND_MS : elapsed;
        const t = Math.min(1, Math.max(0, flown / flightMs));
        const e = easeInOut(t);
        const end = target();
        // A quadratic arc: its bend sits off the middle of the straight line,
        // to the left of the way it travels, a quarter of the way across.
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const bend = { x: start.x + dx / 2 + dy * 0.25, y: start.y + dy / 2 - dx * 0.25 };
        const u = 1 - e;
        now = {
          x: u * u * start.x + 2 * u * e * bend.x + e * e * end.x,
          y: u * u * start.y + 2 * u * e * bend.y + e * e * end.y,
          s: start.s + (end.s - start.s) * e,
        };
        // A slight lean into the turn, gone by the time it lands.
        place(now, Math.sin(Math.PI * t) * (dx >= 0 ? 6 : -6));
        // The handover at the large clip's end of the flight.
        if (to === "talk") {
          const share = (elapsed - flightMs) / BLEND_MS;
          if (share > 0 && !looked) {
            lookFrom(corner, talk);
            looked = true;
          }
          blend(share);
        } else {
          blend(fadeFirst ? shown * (1 - elapsed / BLEND_MS) : 0);
        }
        if (elapsed < total) frame = requestAnimationFrame(step);
        else land();
      };
      place(now);
      blend(to === "corner" ? shown : 0);
      frame = requestAnimationFrame(step);
    };

    // In once the Contact mat has come to rest (MatSettle; Rahul, 26
    // November 2026: a fast scroll set off its flight mid-scroll, and that
    // felt like a glitch), not as the mat scrolls past. Back as soon as the
    // mat starts to leave: when it fills less than four fifths of the
    // screen. A fast scroll can bring several changes at once: the last one
    // is where it is. Until then it flew in once most of the large clip
    // showed.
    const mat = talk.closest<HTMLElement>("[data-mat]") ?? talk;
    const onSettled = (event: Event) => {
      if ((event as CustomEvent<HTMLElement>).detail === mat) move("talk");
    };
    window.addEventListener(MAT_SETTLED, onSettled);
    if (mat.hasAttribute("data-current")) move("talk");
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const view = entry?.rootBounds?.height || window.innerHeight;
        if (entry && entry.intersectionRect.height < view * 0.8) move("corner");
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(mat);
    return () => {
      window.removeEventListener(MAT_SETTLED, onSettled);
      io.disconnect();
      cancelAnimationFrame(frame);
      corner.style.transform = "";
      corner.style.opacity = "";
      talk.style.opacity = "";
    };
  }, [variant]);

  const openRef = useRef(false);

  // While the panel is open, the clip looks toward it, on the right.
  useEffect(() => {
    openRef.current = panel.open;
    const node = ref.current;
    if (!node || !panel.open) return;
    node.style.setProperty("--look-x", "2");
    node.style.setProperty("--look-y", "-0.6");
  }, [panel.open]);

  // The eyes follow the mouse, once a frame at most. Set as CSS variables on
  // the button, so following the pointer never re-renders.
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const place = () => {
      raf = 0;
      if (openRef.current) return;
      const box = node.getBoundingClientRect();
      const dx = px - (box.left + box.width / 2);
      const dy = py - (box.top + box.height / 2);
      const length = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, length / 240);
      node.style.setProperty("--look-x", ((dx / length) * LOOK_RANGE * reach).toFixed(2));
      node.style.setProperty("--look-y", ((dy / length) * LOOK_RANGE * reach).toFixed(2));
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      if (!raf) raf = requestAnimationFrame(place);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const mood: ClippyMood = panel.busy
    ? "think"
    : panel.open
      ? "listen"
      : hover
        ? "happy"
        : awake
          ? "rest"
          : "sleep";

  return (
    <button
      ref={ref}
      type="button"
      className={variant === "talk" ? styles.clippyTalk : styles.clippy}
      data-clippy-talk={variant === "talk" ? "" : undefined}
      aria-label="Clippy: ask about Rahul's work"
      aria-haspopup="dialog"
      // The pixel cursor shows its question mark over the clip.
      data-cursor="help"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={() => {
        setAwake(true);
        openAskRahul();
      }}
    >
      <ClippyFace mood={mood} className={styles.clippyFace} />
      <span className={styles.clippyName} aria-hidden="true">
        Clippy
      </span>
    </button>
  );
}
