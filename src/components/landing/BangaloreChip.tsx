"use client";

import { useCallback, useEffect, useRef } from "react";
import { BLOSSOM_EVENT, BLOSSOM_GONE_EVENT, growBlossomTree, removeBlossomTree } from "./blossom-tree";
import styles from "./BangaloreChip.module.css";

/** Petals in one shower, and the most that may fall at once, so rapid clicks
 *  thicken the shower without piling up hundreds of nodes. */
const SHOWER = 32;
const MAX_ALIVE = 96;
/** How long hover stays off after a tree has sunk away, so a mouse passing
 *  back and forth over the chip does not keep growing trees. */
const HOVER_REST_MS = 2500;
/** The petals that land stay on the ground until the tree sinks away; this
 *  is the longest they stay if it never says so. */
const CARPET_MAX_MS = 30000;
/** How long the petals on the ground take to fade when they go. */
const SWEEP_MS = 900;
/** Bangalore's pink trumpet trees (Tabebuia rosea), the city's "cherry
 *  blossoms", run from a pale pink to a lilac pink. */
const PINKS = ["#f9c6d6", "#f5a3bf", "#ef87ab", "#f2b5d0", "#e39bc6"];
/** Keyframes along each fall. Enough points that the sine sway reads as a
 *  curve under linear interpolation. */
const STEPS = 12;

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

/**
 * The controls a falling petal can land on and stay: anything marked
 * `data-petal-rest`, today the home dock's Ask Rahul pill, theme pill and
 * menu pill (Rahul, 19 November 2026: they block the petals). Read once per
 * shower. Returns where on screen a petal at `x` would come to rest, and the
 * slope there in degrees, or null if it misses them all. Each control is a
 * rounded box: flat on top, curving down at its rounded ends. A petal that
 * would land on the steep last fifth of a curve slides off to the ground.
 */
function restingSurfaces() {
  const boxes = [...document.querySelectorAll<HTMLElement>("[data-petal-rest]")].flatMap((el) => {
    if (el.closest('[aria-hidden="true"]')) return [];
    const r = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (!r.width || !r.height || style.visibility === "hidden" || Number(style.opacity) < 0.5) return [];
    const radius = Math.min(r.height / 2, parseFloat(style.borderTopLeftRadius) || 0);
    return [{ left: r.left, right: r.right, top: r.top, radius }];
  });
  return (x: number) => {
    for (const box of boxes) {
      if (x < box.left || x > box.right) continue;
      const { radius: rad } = box;
      const intoLeft = box.left + rad - x;
      const intoRight = x - (box.right - rad);
      const dx = Math.max(intoLeft, intoRight, 0);
      if (dx > rad * 0.8) continue;
      const rise = Math.sqrt(rad * rad - dx * dx);
      // Down to the left on the left end, down to the right on the right.
      const slope = (Math.atan2(dx, rise) * 180) / Math.PI * (intoLeft > 0 ? -1 : 1);
      return { y: box.top + rad - rise, slope };
    }
    return null;
  };
}

/**
 * Vidhana Soudha, the state legislature in Bangalore, as a 2:1 silhouette in
 * `currentColor`: the onion dome on its stepped drum, the two side domes, the
 * pillared portico and the steps in front of it. Drawn for 22px wide, where
 * only the outline survives.
 */
function VidhanaSoudha() {
  return (
    <svg
      viewBox="0 0 40 20"
      width={22}
      height={11}
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="19.6" y="0" width="0.8" height="2.4" />
      <path d="M17.3 7.4C16.1 5.9 16.5 4.3 18.1 3.3C19 2.8 19.6 2.5 20 2C20.4 2.5 21 2.8 21.9 3.3C23.5 4.3 23.9 5.9 22.7 7.4Z" />
      <rect x="16.6" y="7.4" width="6.8" height="1" />
      <rect x="15.4" y="8.4" width="9.2" height="0.9" />
      <rect x="7.8" y="5.6" width="0.4" height="1.4" />
      <path d="M6.9 9.2C6.2 8.4 6.5 7.6 7.4 7.1C7.7 6.9 7.9 6.8 8 6.6C8.1 6.8 8.3 6.9 8.6 7.1C9.5 7.6 9.8 8.4 9.1 9.2Z" />
      <rect x="6.4" y="9.2" width="3.2" height="1.2" />
      <rect x="31.8" y="5.6" width="0.4" height="1.4" />
      <path d="M30.9 9.2C30.2 8.4 30.5 7.6 31.4 7.1C31.7 6.9 31.9 6.8 32 6.6C32.1 6.8 32.3 6.9 32.6 7.1C33.5 7.6 33.8 8.4 33.1 9.2Z" />
      <rect x="30.4" y="9.2" width="3.2" height="1.2" />
      <rect x="13.6" y="9.3" width="12.8" height="1.4" />
      <path
        fillRule="evenodd"
        d="M3 10.4H37V16.6H3Z M15.8 11.9H17V16.6H15.8Z M18.2 11.9H19.4V16.6H18.2Z M20.6 11.9H21.8V16.6H20.6Z M23 11.9H24.2V16.6H23Z"
      />
      <path d="M13.4 16.6H26.6L28 18H12Z" />
      <rect x="1" y="18" width="38" height="1.6" />
    </svg>
  );
}

/**
 * The "Bangalore" sign-off chip. A click lets a shower of pink petals fall
 * over the whole page, the way the trumpet trees shed over the city's roads
 * each spring. Decorative only: the petals take no pointer events and the
 * screen reader hears nothing of them.
 *
 * The petals live in one fixed layer appended to <body>, outside React, and
 * each one runs a single Web Animations API animation (transform and opacity
 * only, so the compositor does the work). With reduced motion the click does
 * nothing beyond its sound.
 *
 * Since 19 November 2026 the petals do not fade out mid-fall: they land on
 * the bottom edge of the screen and stay there, tipped over as thin slivers,
 * a loose pink band like the petals on Bangalore's roads (Rahul: "stay on
 * the asphalt"). They sit under the dock, except those that fall onto one of
 * its pills (data-petal-rest, see restingSurfaces): those land on the pill's
 * top edge and stay there. When the tree sinks away they fade
 * together and the layer goes; it also goes when the chip unmounts on a
 * route change, or after CARPET_MAX_MS if no tree ever says it has gone.
 *
 * Since 12 November 2026 the click also grows a pixel blossom tree, which
 * sways, sheds and then sinks away (blossom-tree.ts; Rahul trying it out).
 * The chip asks for it with an event: on the home page the tree grows beside
 * the name (NameBlossom), and where nothing answers, in the page's
 * bottom-left corner.
 *
 * With a mouse, hovering anywhere on the chip, mark or word, does what a
 * click does (Rahul, 19 November 2026), and so does hovering anywhere in a
 * section around it marked `data-blossom-zone` (the home page's intro, same
 * day). Once a tree is up, by hover or by
 * click, hover does nothing more until the tree has sunk away and another
 * HOVER_REST_MS have passed, so the chip never repeats itself at someone
 * who is only moving the mouse. A click still works at any time, and on a
 * tree that is up it shakes it, as before. Touch is unchanged: a tap.
 */
export default function BangaloreChip({ inline = false }: { inline?: boolean }) {
  const button = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement | null>(null);
  const alive = useRef(0);
  const hoverReady = useRef(true);
  const rest = useRef<number | undefined>(undefined);
  const carpet = useRef<number | undefined>(undefined);

  /** Clears the petals on the ground: the whole layer fades out at once. */
  const sweep = useCallback(() => {
    window.clearTimeout(carpet.current);
    const host = layer.current;
    if (!host) return;
    layer.current = null;
    alive.current = 0;
    const fade = host.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SWEEP_MS, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => host.remove();
  }, []);

  const shower = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hoverReady.current = false;
    const claimed = !window.dispatchEvent(new Event(BLOSSOM_EVENT, { cancelable: true }));
    if (!claimed) growBlossomTree();
    const count = Math.min(SHOWER, MAX_ALIVE - alive.current);
    if (count <= 0) return;

    if (!layer.current) {
      const el = document.createElement("div");
      el.className = styles.layer;
      el.setAttribute("aria-hidden", "true");
      document.body.append(el);
      layer.current = el;
    }
    const host = layer.current;
    const width = window.innerWidth;
    const height = window.innerHeight;
    // If the tree never says it has gone, the ground is cleared anyway.
    window.clearTimeout(carpet.current);
    carpet.current = window.setTimeout(sweep, CARPET_MAX_MS);
    const surfaceAt = restingSurfaces();

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      const size = 8 + Math.random() * 8;
      const tall = size * 0.78;
      petal.className = styles.petal;
      petal.style.width = `${size}px`;
      petal.style.height = `${tall}px`;
      petal.style.background = `linear-gradient(135deg, ${pick(PINKS)}, ${pick(PINKS)})`;
      host.append(petal);
      alive.current += 1;

      // A light breeze from the right, a sway either side of it, a slow spin
      // and a flutter about the petal's own axis.
      const startX = Math.random() * (width + 120) - 20;
      const drift = -(30 + Math.random() * 110);
      const sway = 18 + Math.random() * 34;
      const phase = Math.random() * Math.PI * 2;
      const turn = Math.random() * 360;
      // It comes to rest lying down: turned near flat, then tipped 72 degrees
      // about its own axis, so it shows as a thin sliver on the ground. The
      // spin and the flutter are chosen to finish there.
      const spun = turn + (Math.random() < 0.5 ? -1 : 1) * (120 + Math.random() * 300);
      const flutter = (1 + Math.floor(Math.random() * 2)) * 360 + 72;
      const endX = startX + drift + Math.sin(phase + Math.PI * 2.5) * sway;
      // Where it lands: on a dock control if it falls onto one (its top
      // edge, tilted with the curve there), or else 2 to 12px above the
      // bottom edge, in a loose band. `gap` is from the screen's bottom edge
      // to the petal's box. On a control the box sits a third of its height
      // below the edge, which puts the tipped sliver, drawn at the box's
      // middle, on the edge; what dips below is behind the control.
      const surface = surfaceAt(endX + size / 2);
      const gap = surface ? height - surface.y - tall * 0.34 : 2 + Math.random() * 10;
      const tilt = surface ? surface.slope + (Math.random() - 0.5) * 16 : (Math.random() - 0.5) * 40;
      const lie = Math.round(spun / 180) * 180 + tilt;
      const spin = lie - turn;
      const ground = height - tall - gap;

      const frames: Keyframe[] = [];
      for (let k = 0; k <= STEPS; k += 1) {
        const t = k / STEPS;
        const x = startX + drift * t + Math.sin(phase + t * Math.PI * 2.5) * sway;
        const y = -24 + (ground + 24) * t;
        frames.push({
          offset: t,
          transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(turn + spin * t).toFixed(1)}deg) rotateX(${(flutter * t).toFixed(1)}deg)`,
          opacity: k === 0 ? 0 : 1,
          // The last stretch slows, so it settles rather than stops.
          ...(k === STEPS - 1 ? { easing: "cubic-bezier(.2, .7, .4, 1)" } : null),
        });
      }

      const animation = petal.animate(frames, {
        duration: 5200 + Math.random() * 3200,
        delay: Math.random() * 1600,
        easing: "linear",
        fill: "backwards",
      });
      // Landed: it stays where it fell, held from the bottom edge rather than
      // the top, so it stays on the ground if the window's height changes.
      animation.onfinish = () => {
        petal.style.top = "auto";
        petal.style.bottom = `${gap.toFixed(1)}px`;
        petal.style.transform = `translate3d(${endX.toFixed(1)}px, 0, 0) rotate(${lie.toFixed(1)}deg) rotateX(${flutter}deg)`;
        petal.style.opacity = "1";
      };
      animation.oncancel = () => petal.remove();
    }
  }, [sweep]);

  useEffect(() => {
    // When the tree has sunk away, the petals on the ground go with it, and
    // hover may start the next season after a short rest.
    const onGone = () => {
      sweep();
      window.clearTimeout(rest.current);
      rest.current = window.setTimeout(() => {
        hoverReady.current = true;
      }, HOVER_REST_MS);
    };
    window.addEventListener(BLOSSOM_GONE_EVENT, onGone);
    // Hovering anywhere in the section the chip sits in (the home page's
    // intro, marked data-blossom-zone) counts as hovering the chip.
    const zone = button.current?.parentElement?.closest<HTMLElement>("[data-blossom-zone]");
    const onZone = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && hoverReady.current) shower();
    };
    zone?.addEventListener("pointerenter", onZone);
    return () => {
      window.removeEventListener(BLOSSOM_GONE_EVENT, onGone);
      zone?.removeEventListener("pointerenter", onZone);
      window.clearTimeout(rest.current);
      window.clearTimeout(carpet.current);
      layer.current?.remove();
      layer.current = null;
      alive.current = 0;
      removeBlossomTree();
    };
  }, [shower, sweep]);

  const onHover = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !hoverReady.current) return;
    shower();
  };

  return (
    <button
      ref={button}
      type="button"
      onClick={shower}
      onPointerEnter={onHover}
      data-ui-sound="whoosh"
      aria-label="Bangalore. Make pink blossoms fall."
      className={
        inline
          ? /* In the bio's first line, set like its keywords, the landmark
               before the name (3 November 2026: Rahul moved it up from the
               footer, so the line says where he is). The invisible
               ::before adds 8px above and below, so a finger gets 44px to
               tap, not the line's 28px (5 November 2026). */
            "relative inline-flex items-baseline gap-1 whitespace-nowrap font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] before:absolute before:-inset-x-1 before:-inset-y-2 before:content-['']"
          : "inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] px-3 py-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.05] hover:text-[var(--text-primary)] transition"
      }
    >
      <VidhanaSoudha />
      Bangalore
    </button>
  );
}
