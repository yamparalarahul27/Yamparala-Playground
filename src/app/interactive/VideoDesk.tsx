"use client";

import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import YouTubePlayer from "@/components/YouTubePlayer";
import styles from "./interactive.module.css";

/** One video, as the page hands it over: only what the desk shows. */
export type Disk = { id: string; title: string };

/** The disks' shells, in the order of the floppy prompt Rahul has. */
const SHELLS = ["#2d60ed", "#1d1e20", "#c8352b", "#e0a82e", "#7fcfb0", "#c9cbc8"];

/** Each disk lies at its own small turn, as if dropped there. */
const TILTS = [-4, 3, -2, 5, -3, 2];

/** The rainbow logo's bands, top to bottom, as on the first Macintosh. */
const LOGO_BANDS = [
  { fill: "#5ebd3e", y: 0 },
  { fill: "#ffb900", y: 45 },
  { fill: "#f78200", y: 59 },
  { fill: "#e23838", y: 73 },
  { fill: "#973999", y: 87 },
  { fill: "#009cdf", y: 101 },
];

/** The small rainbow apple at the foot of the case, at its left, drawn
 *  here (an outline of the shape, not Apple's file). Rahul asked for it on
 *  25 November 2026, knowing it is Apple's mark. */
function MacLogo() {
  const clip = useId();
  return (
    <svg className={styles.macLogo} viewBox="0 0 100 120">
      <clipPath id={clip}>
        <path d="M50 34C58 28 72 26 82 34C85 36 87 39 88 42C80 47 76 55 76 63C76 73 82 80 90 83C87 93 80 105 72 110C66 114 60 112 55 110C52 109 48 109 45 110C40 112 34 114 28 110C18 103 8 86 8 68C8 48 18 32 32 31C40 30 45 32 50 34Z" />
        <path d="M51 28C50 18 58 8 70 6C70 17 62 26 51 28Z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {LOGO_BANDS.map((band, i) => (
          <rect key={band.fill} x="0" y={band.y} width="100" height={(LOGO_BANDS[i + 1]?.y ?? 120) - band.y} fill={band.fill} />
        ))}
      </g>
    </svg>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ─────────────────────────────────────────────────────────
 * THE DISK CHANGE (Rahul, 25 November 2026: "move the floppy disk, insert
 * it inside the Mac and then it will start playing"). From the click:
 *
 *      0ms   the picked disk lifts off the desk and straightens; the
 *            other disks close up where it lay
 *      0ms   the disk in the drive slides out of the slot
 *    270ms   ...and drifts to its place in the pile, which opens for it
 *            (720ms in all)
 *    160ms   the picked disk glides over, square under the slot
 *    740ms   it pushes up into the slot; what has gone in is hidden
 *    780ms   the screen folds to a line
 *   1150ms   the Mac takes it with a small knock, the screen opens on
 *            the new video, and it plays
 *
 * The disk in the drive is never in the pile (Rahul: an empty place there
 * looked wrong). It shows at the slot instead: its edge stays out of it, in
 * its own colour ("any way to show which floppy is added? maybe with
 * colour"), and the motion ends and starts on exactly that edge.
 *
 * The disks that move are copies flying over the desk (.diskFlights), so a
 * phone's sideways row, which clips its own overflow, cannot cut them off.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  eject: 720, // the disk coming out and going to the pile
  insert: 1150, // the picked disk, from the desk into the slot
  lift: 0.14, // share of the insert spent lifting off the desk
  atSlot: 0.64, // share of the insert when it is square under the slot
  closeUp: 420, // the other disks sliding together or apart
  screenOff: 780, // when the screen folds to a line
  screenFold: 300,
  screenOpen: 460,
};

const EASE_OUT = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const EASE_IN_OUT = "cubic-bezier(0.45, 0, 0.25, 1)";
const EASE_IN = "cubic-bezier(0.5, 0, 0.75, 0)";

/** How much of a disk in the drive stays out of the slot, as a share of
 *  the slot's height; .macSlot::after draws the same edge. */
const STICK_OUT = 1.5;

/** The disk's outline with its cut corner (as .floppy draws it), and the
 *  same outline with its top edge moved down to `top` (a percentage): the
 *  part above the slot's line is the part that has gone in. */
const outline = (top = 0) => `polygon(0 ${top}%, 91% ${top}%, 100% ${Math.max(top, 7)}%, 100% 100%, 0 100%)`;

type Pose = { x: number; y: number; r: number; s: number };
const pose = ({ x, y, r, s }: Pose) => `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;

/** A copy of a disk, laid over it in the flights layer, with where it lies
 *  and the poses that take it home, square under the slot, and into the
 *  drive (its edge still out). */
function flight(layer: HTMLElement, disk: HTMLButtonElement, slot: DOMRect) {
  const li = disk.parentElement as HTMLElement;
  const tilt = parseFloat(getComputedStyle(li).rotate) || 0;
  const box = layer.getBoundingClientRect();
  const at = disk.getBoundingClientRect();
  const w = disk.offsetWidth;
  const h = disk.offsetHeight;
  const cx = at.left + at.width / 2;
  const cy = at.top + at.height / 2;

  const wrap = document.createElement("div");
  wrap.className = styles.diskFlight;
  wrap.style.left = `${cx - box.left - w / 2}px`;
  wrap.style.top = `${cy - box.top - h / 2}px`;
  wrap.style.width = `${w}px`;
  wrap.style.setProperty("--shell", li.style.getPropertyValue("--shell"));
  const copy = disk.cloneNode(true) as HTMLElement;
  copy.removeAttribute("aria-label");
  copy.style.removeProperty("visibility");
  copy.tabIndex = -1;
  wrap.append(copy);
  layer.append(wrap);

  // Square under the slot and a little narrower than it, its top edge on
  // the slot's line; in the drive, moved up until only its edge is out.
  const s = (slot.width * 0.94) / w;
  const out = slot.height * STICK_OUT;
  const atSlot: Pose = { x: slot.left + slot.width / 2 - cx, y: slot.top + slot.height / 2 + (h * s) / 2 - cy, r: 0, s };
  return {
    wrap,
    copy,
    home: { x: 0, y: 0, r: tilt, s: 1 } as Pose,
    lifted: { x: 0, y: -8, r: tilt / 2, s: 1.05 } as Pose,
    atSlot,
    inside: { ...atSlot, y: atSlot.y - (h * s - out) } as Pose,
    /** The outline when in the drive: all but its edge gone in. */
    gone: outline((1 - out / (h * s)) * 100),
  };
}

/**
 * The videos on the desk (Rahul, 25 November 2026): an old computer whose
 * screen plays a video, and the videos as floppy disks beside it, each with
 * its title on the label in his hand. The first disk is in the drive. Pick
 * another and it goes into the slot and plays; the one that was in comes
 * back out to the pile. The player is the site's own (YouTubePlayer): a
 * poster until a play, then the privacy-mode player, which loads only then.
 *
 * Both are drawn in CSS: the computer after the first Macintosh (Rahul's
 * reference photo, 25 November 2026), with its rainbow logo and without its
 * name. A photo of Rahul's can replace either drawing later.
 */
export function VideoDesk({ disks }: { disks: Disk[] }) {
  const first = disks[0]?.id ?? "";
  /** The video on the screen: the disk in the drive. */
  const [inId, setInId] = useState(first);
  /** The disk out of the pile: the one in the drive, or on its way there. */
  const [away, setAway] = useState(first);
  const [started, setStarted] = useState(false);
  const macRef = useRef<HTMLDivElement>(null);
  const displayRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const diskRefs = useRef(new Map<string, HTMLButtonElement>());
  /** Set by a click for the layout effect: where the disks lay before the
   *  pile changed, which disk is coming out, and the slot. */
  const change = useRef<{ before: Map<string, DOMRect>; out: string; slot: DOMRect } | null>(null);
  /** The picked disk's copy, held in the drive until the screen changes. */
  const goingIn = useRef<HTMLElement | null>(null);
  /** The screen folded to a line, held until it opens on the new video. */
  const screenOff = useRef<Animation | null>(null);

  // The pile has changed: the disks that moved slide to their new places,
  // and the disk that was in the drive comes out and flies to its own.
  useLayoutEffect(() => {
    const c = change.current;
    change.current = null;
    const layer = layerRef.current;
    if (!c || !layer) return;
    diskRefs.current.forEach((disk, id) => {
      if (id === away || id === c.out) return;
      const was = c.before.get(id);
      const now = disk.parentElement?.getBoundingClientRect();
      if (!was || !now) return;
      const dx = was.left - now.left;
      const dy = was.top - now.top;
      if (Math.abs(dx) + Math.abs(dy) < 1) return;
      disk.parentElement?.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], {
        duration: TIMING.closeUp,
        easing: EASE_OUT,
      });
    });
    const disk = diskRefs.current.get(c.out);
    if (!disk) return;
    const out = flight(layer, disk, c.slot);
    disk.style.visibility = "hidden";
    const timing = { duration: TIMING.eject };
    const fly = out.wrap.animate(
      [
        { transform: pose(out.inside), easing: EASE_OUT },
        { transform: pose(out.atSlot), offset: 0.38, easing: EASE_IN_OUT },
        { transform: pose(out.home) },
      ],
      timing,
    );
    out.copy.animate([{ clipPath: out.gone, easing: EASE_OUT }, { clipPath: outline(), offset: 0.38 }, { clipPath: outline() }], timing);
    fly.onfinish = () => {
      out.wrap.remove();
      disk.style.removeProperty("visibility");
    };
  }, [away]);

  // The new disk is in: its copy gives way to its edge at the slot, and the
  // screen opens on the new video.
  useLayoutEffect(() => {
    goingIn.current?.remove();
    goingIn.current = null;
    const off = screenOff.current;
    screenOff.current = null;
    if (!off) return;
    off.cancel();
    displayRef.current?.animate(
      [
        { transform: "scaleY(0.012)", opacity: 0.5 },
        { transform: "scaleY(0.012)", opacity: 1, offset: 0.25, easing: EASE_OUT },
        { transform: "none", opacity: 1 },
      ],
      { duration: TIMING.screenOpen },
    );
  }, [inId]);

  const current = disks.find((disk) => disk.id === inId) ?? disks[0];
  if (!current) return null;
  const shellOf = (id: string) => SHELLS[Math.max(0, disks.findIndex((disk) => disk.id === id)) % SHELLS.length];
  /** Between a click and the new disk going in, the drive is empty. */
  const changing = away !== inId;

  const insert = (id: string) => {
    if (id === away || changing) return;
    const disk = diskRefs.current.get(id);
    const layer = layerRef.current;
    const slotEl = slotRef.current;
    if (!disk || !layer || !slotEl || reducedMotion()) {
      setAway(id);
      setInId(id);
      setStarted(true);
      return;
    }
    const slot = slotEl.getBoundingClientRect();
    const before = new Map<string, DOMRect>();
    diskRefs.current.forEach((d, key) => {
      if (d.parentElement) before.set(key, d.parentElement.getBoundingClientRect());
    });

    // The picked disk: off the desk, over to the slot, and in.
    const go = flight(layer, disk, slot);
    goingIn.current = go.wrap;
    const timing = { duration: TIMING.insert, fill: "forwards" as const };
    const travel = go.wrap.animate(
      [
        { transform: pose(go.home), easing: EASE_OUT },
        { transform: pose(go.lifted), offset: TIMING.lift, easing: EASE_IN_OUT },
        { transform: pose(go.atSlot), offset: TIMING.atSlot, easing: EASE_IN },
        { transform: pose(go.inside) },
      ],
      timing,
    );
    go.copy.animate(
      [{ clipPath: outline() }, { clipPath: outline(), offset: TIMING.atSlot, easing: EASE_IN }, { clipPath: go.gone }],
      timing,
    );

    // The screen folds to a line as the disk goes in.
    screenOff.current =
      displayRef.current?.animate([{ transform: "none" }, { transform: "scaleY(0.012)" }], {
        duration: TIMING.screenFold,
        delay: TIMING.screenOff,
        easing: "cubic-bezier(0.55, 0, 1, 0.45)",
        fill: "forwards",
      }) ?? null;

    // In: a small knock, and it plays.
    travel.onfinish = () => {
      macRef.current?.animate([{ translate: "0 0" }, { translate: "0 2px" }, { translate: "0 0" }], {
        duration: 180,
        easing: "ease-out",
      });
      setInId(id);
      setStarted(true);
    };

    // The pile changes now: the picked disk leaves it and the one in the
    // drive joins it (the layout effect above moves them).
    change.current = { before, out: away, slot };
    setAway(id);
  };

  return (
    <div className={styles.videoDesk}>
      <div ref={macRef} className={styles.mac} style={{ "--in-shell": shellOf(inId) } as CSSProperties}>
        {/* The case, after the first Macintosh (Rahul's reference, 25
            November 2026): the deep recess round the screen, the rainbow
            logo at the lower left, the slot and its eject hole, the groove
            above the foot and the port in it. */}
        <span className={styles.macBody} aria-hidden="true">
          <span className={styles.macRecess} />
          <MacLogo />
          <span className={styles.macEject} />
          <span className={styles.macPort} />
        </span>
        <div className={styles.macScreen}>
          {/* The video fills the lit screen (Rahul: "the video will be
              proper filled up"): its poster edge to edge; once it plays,
              YouTube fits it inside with all its controls. */}
          <div ref={displayRef} className={styles.macDisplay}>
            <YouTubePlayer
              youtubeId={current.id}
              title={current.title}
              started={started}
              onStart={() => setStarted(true)}
            />
          </div>
          <p className="sr-only" aria-live="polite">
            Now playing: {current.title}
          </p>
        </div>
        {/* The slot, with the edge of the disk in the drive showing in its
            colour; empty while disks change. */}
        <span ref={slotRef} className={styles.macSlot} data-empty={changing ? "" : undefined} aria-hidden="true" />
      </div>

      <div className={styles.disks}>
        <ul
          className={styles.diskPile}
          aria-label="My videos, on floppy disks"
          style={{ "--cols": disks.length - 1 <= 4 ? 2 : 3 } as CSSProperties}
        >
          {disks.map((disk, i) => (
            <li
              key={disk.id}
              data-away={disk.id === away ? "" : undefined}
              style={{ "--shell": SHELLS[i % SHELLS.length], "--tilt": `${TILTS[i % TILTS.length]}deg` } as CSSProperties}
            >
              <button
                ref={(el) => {
                  if (!el) return;
                  diskRefs.current.set(disk.id, el);
                  return () => {
                    diskRefs.current.delete(disk.id);
                  };
                }}
                type="button"
                className={styles.floppy}
                onClick={() => insert(disk.id)}
                aria-label={`Play ${disk.title}`}
              >
                <span className={styles.floppyShutter} aria-hidden="true" />
                <span className={styles.floppyLabel}>
                  <span>{disk.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Link href="/videos" className={styles.diskMore}>
          All my videos
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </Link>
      </div>

      {/* The disks in flight: copies over the desk, gone once they land. */}
      <div ref={layerRef} className={styles.diskFlights} aria-hidden="true" />
    </div>
  );
}
