"use client";

import { useEffect, useRef } from "react";
import styles from "./PixelCursor.module.css";

type State = { id: string; row: number; durations: number[]; loop: boolean; hotspotPoints: [number, number] };
type Pack = { atlas: string; framePixels: number; states: State[] };
const NATIVE = "[data-native-cursor], iframe, canvas, video, dialog[open], input[type=range]";
const EDITABLE = "textarea, input:not([type=button]):not([type=submit]):not([type=reset]):not([type=checkbox]):not([type=radio]), [contenteditable=true]";
const CURSORS: Record<string, string> = {
  text: "04-text", "vertical-text": "04-text", wait: "03-wait", progress: "03-wait",
  "not-allowed": "05-unavailable", "no-drop": "05-unavailable", help: "06-help", crosshair: "07-precision",
  pointer: "08-link", "nwse-resize": "09-resize-nwse", "nw-resize": "09-resize-nwse", "se-resize": "09-resize-nwse",
  "nesw-resize": "10-resize-nesw", "ne-resize": "10-resize-nesw", "sw-resize": "10-resize-nesw",
  "ns-resize": "11-resize-vertical", "n-resize": "11-resize-vertical", "s-resize": "11-resize-vertical", "row-resize": "11-resize-vertical",
  "ew-resize": "12-resize-horizontal", "e-resize": "12-resize-horizontal", "w-resize": "12-resize-horizontal", "col-resize": "12-resize-horizontal",
};

/** The two photo versions (docs/patterns/personal-pixel-cursor.md): 1 from
 *  the original photo, 2 from the latest one, in a maroon shirt. */
export type CursorVersion = "v1" | "v2";

const FOLDER: Record<CursorVersion, string> = { v1: "/cursors/rahul/", v2: "/cursors/rahul-v2/" };

/* The hotspots in the manifest are measured on a 56-point box. The cursor
   shows at 84 points, 1.5 times that (Rahul, 24 November 2026: "increase the
   cursor size"), so the hotspots scale by the same amount. The canvas holds
   twice the shown size, so each point is two device pixels on a Retina
   screen. */
const MEASURED = 56;
const SIZE = 84;
const SCALE = SIZE / MEASURED;
/* Room round the cursor in the canvas: as it changes state, the old pose
   fades out where it was, anchored to the pointer by its own hotspot, which
   can sit up to about 38 points from the new one's, and both are blurred. */
const PAD = 40;
const BOX = SIZE + PAD * 2;
const RATIO = 2;
const BACKING = BOX * RATIO;

/* A change of state (Rahul, 25 November 2026: "can we do it with blur and
   opacity, instead of instant?"): the old pose fades out as it blurs, the
   new one fades in as it comes into focus. BLUR is in canvas pixels. */
const BLEND_MS = 160;
const BLUR = 6;

/**
 * One lossless atlas, loaded on the first mouse movement; no assets on touch.
 *
 * Used on /interactive only (Rahul, 24 November 2026: "apply only for
 * interactive one"), so there is no site-wide preference or Settings choice
 * here: the page mounts it. The plain pointer shows on the page, and the
 * pointer stick over anything marked `data-cursor-present` (the work
 * folders), as if presenting them; `data-cursor="help"` shows the question
 * mark (Clippy, the Ask character).
 */
export default function PixelCursor({ version = "v1" }: { version?: CursorVersion }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    if (!canvas || !fine.matches) return;
    const folder = FOLDER[version];
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    let disposed = false, loading = false, visible = false;
    let pack: Pack | null = null;
    let atlas: HTMLImageElement | null = null;
    let x = 0, y = 0, frame = 0, stateStart = 0, happyUntil = 0;
    let current: State | undefined;
    // The state it is changing from, while the change lasts.
    let previous: State | undefined;
    let previousStart = 0, swapAt = 0;
    const canBlur = "filter" in ctx;
    let target: HTMLElement | SVGElement | null = null;
    let savedCursor = "", savedPriority = "";
    // The pointer stick over the work folders, the plain pointer elsewhere.
    let present = false;
    const delightedId = () => (present ? "14-presenter-delighted" : "02-delighted");

    function restore() {
      if (target) {
        if (savedCursor) target.style.setProperty("cursor", savedCursor, savedPriority);
        else target.style.removeProperty("cursor");
      }
      target = null;
    }
    function hide() {
      visible = false;
      previous = undefined;
      canvas!.style.visibility = "hidden";
      restore();
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function select(element: Element) {
      restore();
      if (!pack || !atlas || !fine.matches || document.hidden || document.fullscreenElement || document.pointerLockElement || element.closest(NATIVE)) return false;
      if (!(element instanceof HTMLElement || element instanceof SVGElement)) return false;
      const native = getComputedStyle(element).cursor;
      if (["none", "grab", "grabbing", "move", "zoom-in", "zoom-out", "copy", "alias", "cell"].includes(native)) return false;
      present = element.closest("[data-cursor-present]") !== null;
      let id = CURSORS[native] || (present ? "13-presenter-normal" : "01-normal");
      if (element.closest(":disabled, [aria-disabled=true], [inert]")) id = "05-unavailable";
      else if (element.closest("[aria-busy=true]")) id = "03-wait";
      else if (element.closest(EDITABLE)) id = "04-text";
      else if (element.closest("[data-cursor=help], abbr[title]")) id = "06-help";
      else if (element.closest("a[href], button, [role=button], [role=link], summary, label[for]")) id = "08-link";
      // While presenting, the stick stays over the folders' words too: each
      // folder is a list item, which would otherwise read as text throughout.
      else if (native === "auto" && !present && element.closest("p, h1, h2, h3, h4, h5, h6, li, blockquote, code")) id = "04-text";
      if (performance.now() < happyUntil && id !== "04-text" && id !== "05-unavailable") id = delightedId();
      const next = pack.states.find(s => s.id === id);
      if (!next) return false;
      if (current?.id !== id) {
        const now = performance.now();
        if (current && visible) { previous = current; previousStart = stateStart; swapAt = now; }
        current = next;
        stateStart = now;
      }
      target = element;
      savedCursor = target.style.getPropertyValue("cursor");
      savedPriority = target.style.getPropertyPriority("cursor");
      // Only the actual hit element loses its native cursor, and only after
      // the complete atlas loaded. Cleanup restores the original inline value.
      target.style.setProperty("cursor", "none", "important");
      return true;
    }
    /** Which of a state's six poses shows, this far into it. */
    function poseOf(state: State, start: number, now: number) {
      const total = state.durations.reduce((a, b) => a + b, 0);
      const elapsed = Math.max(0, now - start);
      let remaining = state.loop ? elapsed % total : Math.min(elapsed, total - 1);
      let pose = 0;
      if (!motion.matches) {
        while (pose < 5 && remaining >= state.durations[pose]) remaining -= state.durations[pose++];
      }
      return pose;
    }
    /** One pose, faded and blurred, offset (in points) from the current. */
    function paint(state: State, start: number, now: number, alpha: number, blur: number, dx = 0, dy = 0) {
      const size = pack!.framePixels;
      ctx!.globalAlpha = alpha;
      if (canBlur) ctx!.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
      ctx!.drawImage(
        atlas!,
        poseOf(state, start, now) * size, state.row * size, size, size,
        (PAD + dx) * RATIO, (PAD + dy) * RATIO, SIZE * RATIO, SIZE * RATIO,
      );
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || !current || !pack || !atlas) return;
      if (!target?.isConnected) { hide(); return; }
      ctx!.clearRect(0, 0, BACKING, BACKING);
      ctx!.imageSmoothingEnabled = false;
      const [hx, hy] = current.hotspotPoints;
      const change = previous && !motion.matches ? Math.min(1, (now - swapAt) / BLEND_MS) : 1;
      if (previous && change < 1) {
        // Eased out: most of the change happens at once, then it settles.
        const p = 1 - (1 - change) ** 2;
        const [px, py] = previous.hotspotPoints;
        paint(previous, previousStart, now, 1 - p, BLUR * p, (hx - px) * SCALE, (hy - py) * SCALE);
        paint(current, stateStart, now, p, BLUR * (1 - p));
      } else {
        previous = undefined;
        paint(current, stateStart, now, 1, 0);
      }
      ctx!.globalAlpha = 1;
      if (canBlur) ctx!.filter = "none";
      canvas!.style.transform = `translate3d(${x - hx * SCALE - PAD}px, ${y - hy * SCALE - PAD}px, 0)`;
      canvas!.style.visibility = "visible";
      canvas!.dataset.state = current.id;
      if (now >= happyUntil && happyUntil) {
        happyUntil = 0;
        const under = document.elementFromPoint(x, y);
        if (!under || !select(under)) { hide(); return; }
      }
      if (!motion.matches || happyUntil || previous) frame = requestAnimationFrame(draw);
    }
    function show() {
      const under = document.elementFromPoint(x, y);
      if (!under || !select(under)) { hide(); return; }
      visible = true;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    async function load() {
      if (loading) return;
      loading = true;
      try {
        const response = await fetch(`${folder}web-manifest.json`, { signal: abort.signal });
        if (!response.ok) throw new Error("Cursor manifest unavailable");
        const data = await response.json() as Pack;
        if (data.states.length !== 14 || !data.atlas.startsWith(folder)) throw new Error("Invalid cursor assets");
        const image = new Image();
        image.src = data.atlas;
        await image.decode();
        if (disposed) return;
        pack = data;
        atlas = image;
        if (document.hasFocus()) show();
      } catch { hide(); /* Native cursor remains the fallback. */ }
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") { hide(); return; }
      x = event.clientX; y = event.clientY;
      if (pack && atlas) show(); else void load();
    };
    const click = (event: MouseEvent) => {
      if (!visible || !event.isTrusted || current?.id === "04-text" || current?.id === "05-unavailable") return;
      happyUntil = performance.now() + (pack?.states.find(s => s.id === delightedId())?.durations.reduce((a, b) => a + b, 0) || 750);
      show();
    };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    const key = (event: KeyboardEvent) => { if (event.key === "Tab" || event.key === "Escape") hide(); };
    const scroll = () => { if (visible) show(); };
    const visibility = () => { if (document.hidden) hide(); };
    const mediaChange = () => { if (!fine.matches) hide(); else if (visible) show(); };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    document.addEventListener("scroll", scroll, { passive: true, capture: true });
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("blur", hide);
    fine.addEventListener("change", mediaChange);
    motion.addEventListener("change", mediaChange);
    return () => {
      disposed = true;
      abort.abort(); hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
      document.removeEventListener("scroll", scroll, true);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("blur", hide);
      fine.removeEventListener("change", mediaChange);
      motion.removeEventListener("change", mediaChange);
    };
  }, [version]);

  return <canvas ref={ref} width={BACKING} height={BACKING} className={styles.cursor} style={{ width: BOX, height: BOX }} aria-hidden="true" data-personal-cursor />;
}
