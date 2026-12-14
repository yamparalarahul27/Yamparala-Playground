import type { CSSProperties } from "react";
import styles from "./ClippyFace.module.css";

/** Corners of the legal pad lying on the desk, seen in perspective: the far
 *  edge (top) is shorter and higher, the near edge longer and lower, and
 *  the pad lies a little turned. */
const FAR_LEFT = [12, 36] as const;
const FAR_RIGHT = [54, 34] as const;
const NEAR_LEFT = [2, 61] as const;
const NEAR_RIGHT = [63, 58] as const;

const lerp = (a: readonly [number, number], b: readonly [number, number], t: number) =>
  [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as const;

/** A line across the pad at depth `t` (0 far, 1 near), from `from` to `to`
 *  of its width, so it always ends inside the pad's edges. */
function across(t: number, from = 0.03, to = 0.97) {
  const left = lerp(FAR_LEFT, NEAR_LEFT, t);
  const right = lerp(FAR_RIGHT, NEAR_RIGHT, t);
  const [x1, y1] = lerp(left, right, from);
  const [x2, y2] = lerp(left, right, to);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/** A line down the pad at `s` of its width (0 left, 1 right), from below
 *  the gummed top (BINDING) to the near edge. */
function down(s: number) {
  const top = (t: number) => lerp(lerp(FAR_LEFT, NEAR_LEFT, t), lerp(FAR_RIGHT, NEAR_RIGHT, t), s);
  const [x1, y1] = top(0.09);
  const [x2, y2] = top(1);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/** The ruled lines, closer together toward the far edge, as perspective
 *  draws them. */
const RULES = Array.from({ length: 8 }, (_, i) => across(0.16 + ((i + 1) / 9) ** 1.15 * 0.8)).join(" ");

/** The legal pad's double margin line, in from the left edge. */
const MARGIN = `${down(0.15)} ${down(0.175)}`;

const PAD = `M${FAR_LEFT.join(" ")} L${FAR_RIGHT.join(" ")} L${NEAR_RIGHT.join(" ")} L${NEAR_LEFT.join(" ")} Z`;

/** The pad's gummed top: a band along the far edge. */
const BINDING = (() => {
  const [a, b] = [FAR_LEFT, FAR_RIGHT];
  const c = lerp(FAR_RIGHT, NEAR_RIGHT, 0.09);
  const d = lerp(FAR_LEFT, NEAR_LEFT, 0.09);
  return `M${a.join(" ")} L${b.join(" ")} L${c[0].toFixed(2)} ${c[1].toFixed(2)} L${d[0].toFixed(2)} ${d[1].toFixed(2)} Z`;
})();

/**
 * The paperclip that opens Ask on /interactive (Rahul, 24 November 2026: "I
 * want Clippy", then "like this, with some perspective"). Our own drawing,
 * in the spirit of the old Office assistant, not Microsoft's artwork: a
 * steel wire clip standing on a yellow legal pad that lies in perspective,
 * with big eyes set across the wire, tapered eyebrows that do the acting,
 * and a soft contact shadow at his foot. Redrawn the same day (Rahul: "it
 * looks very odd"): steel like the ruler and the folders' paperclips, not
 * lavender; the eyes across the clip, not off its corner; lids for happy
 * and sleep; a true perspective pad whose lines stop at its edges. It takes
 * the place of Memo, a sticky note (24 November 2026), and keeps its five
 * moods. It lives beside Ask, since both the page (Clippy.tsx on
 * /interactive) and the Ask panel's greeting show it (25 November 2026:
 * Rahul chose Clippy over Memo everywhere).
 *
 * - rest: a slow sway and a blink every few seconds
 * - listen: still, eyes toward the panel (the panel is open)
 * - think: eyebrows up, three dots step in (finding an answer)
 * - happy: eyebrows jump, lower lids rise in a smile, a small hop
 * - sleep: lids shut, the clip leans, two z's drift up
 *
 * The pupils follow `--look-x` and `--look-y` (SVG units, about -2.5 to
 * 2.5) when the caller sets them. Under reduced motion it holds still.
 */
export type ClippyMood = "rest" | "listen" | "think" | "happy" | "sleep";

export default function ClippyFace({
  mood = "rest",
  className,
  style,
}: {
  mood?: ClippyMood;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${styles.face}${className ? ` ${className}` : ""}`}
      data-mood={mood}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="clippy-wire" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#f6f8fa" />
          <stop offset="0.5" stopColor="#c2c8cf" />
          <stop offset="1" stopColor="#87909a" />
        </linearGradient>
        <linearGradient id="clippy-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe39a" />
          <stop offset="1" stopColor="#f7eeb4" />
        </linearGradient>
        <radialGradient id="clippy-eye" cx="0.42" cy="0.36" r="0.7">
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d3d7e0" />
        </radialGradient>
        <filter id="clippy-soft" x="-40%" y="-200%" width="180%" height="500%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      {/* The legal pad, lying on the desk in perspective. */}
      <g className={styles.pad}>
        <path className={styles.paper} d={PAD} />
        <path className={styles.binding} d={BINDING} />
        <path className={styles.rules} d={RULES} />
        <path className={styles.margin} d={MARGIN} />
      </g>

      <g className={styles.body}>
        {/* The clip and his face, a little smaller than the box, so he
            stands on the pad, not at its near edge. */}
        <g transform="matrix(0.86 0 0 0.86 4.48 0)">
          {/* Where his foot meets the paper. */}
          <ellipse className={styles.shadow} cx="32.6" cy="58.4" rx="10.5" ry="2" filter="url(#clippy-soft)" />

          {/* The clip: one steel wire bent three times, a dark edge under a
              light core, with a shine along it from the light at the upper
              left. */}
          <g className={styles.wire}>
            <path className={styles.wireEdge} d={WIRE} />
            <path className={styles.wireCore} d={WIRE} />
            <path className={styles.wireShine} d={WIRE} transform="translate(-0.5 -0.45)" />
          </g>

          <g className={styles.brows}>
            <path d="M22 15.4 C23.8 11.4 28.6 10.4 31.6 12.6 C28.5 12.1 25.2 12.8 22 15.4 Z" />
            <path d="M32.4 12.6 C35.4 10.4 40.2 11.4 42 15.4 C38.8 12.8 35.5 12.1 32.4 12.6 Z" />
          </g>

          {/* Open: whites and pupils, which follow the pointer. */}
          <g className={styles.eyesOpen}>
            <ellipse className={styles.white} cx="27.2" cy="20.8" rx="4.8" ry="5.4" />
            <ellipse className={styles.white} cx="36.8" cy="20.8" rx="4.8" ry="5.4" />
            <g className={styles.pupils}>
              <ellipse cx="28.1" cy="21.6" rx="2.3" ry="2.7" />
              <ellipse cx="35.9" cy="21.6" rx="2.3" ry="2.7" />
              <circle className={styles.glint} cx="27.3" cy="20.5" r="0.75" />
              <circle className={styles.glint} cx="35.1" cy="20.5" r="0.75" />
            </g>
          </g>

          {/* Happy: the lower lids rise in a smile. */}
          <g className={styles.eyesHappy}>
            <ellipse className={styles.white} cx="27.2" cy="20.8" rx="4.8" ry="5.4" />
            <ellipse className={styles.white} cx="36.8" cy="20.8" rx="4.8" ry="5.4" />
            <path
              className={styles.lid}
              d="M22.4 20.8 A4.8 5.4 0 0 0 32 20.8 Q27.2 15.2 22.4 20.8 Z M32 20.8 A4.8 5.4 0 0 0 41.6 20.8 Q36.8 15.2 32 20.8 Z"
            />
            <path className={styles.lash} d="M22.4 20.8 Q27.2 15.2 32 20.8 M32 20.8 Q36.8 15.2 41.6 20.8" />
          </g>

          {/* Asleep: the upper lids come down. */}
          <g className={styles.eyesShut}>
            <ellipse className={styles.white} cx="27.2" cy="20.8" rx="4.8" ry="5.4" />
            <ellipse className={styles.white} cx="36.8" cy="20.8" rx="4.8" ry="5.4" />
            <path
              className={styles.lid}
              d="M22.4 20.8 A4.8 5.4 0 0 1 32 20.8 Q27.2 25.6 22.4 20.8 Z M32 20.8 A4.8 5.4 0 0 1 41.6 20.8 Q36.8 25.6 32 20.8 Z"
            />
            <path className={styles.lash} d="M22.4 20.8 Q27.2 25.6 32 20.8 M32 20.8 Q36.8 25.6 41.6 20.8" />
          </g>

          <g className={styles.dots}>
            <circle cx="46.5" cy="10" r="1.5" />
            <circle cx="51" cy="6.8" r="1.5" />
            <circle cx="55.5" cy="3.6" r="1.5" />
          </g>
        </g>
      </g>

      <g className={styles.zz}>
        <text x="47" y="9">z</text>
        <text x="53" y="2.5">z</text>
      </g>
    </svg>
  );
}

/** A gem clip, standing: in from the inner end, round the small bottom
 *  turn, up and over the top turn, down the long side and round the big
 *  bottom turn, then up the outer side, which ends below the top turn. */
const WIRE = "M28.6 30 V45 A3.4 3.4 0 0 0 35.4 45 V14 A6.7 6.7 0 0 0 22 14 V48 A10 10 0 0 0 42 48 V23";
