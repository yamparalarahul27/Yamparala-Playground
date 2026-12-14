import styles from "./FintechFlags.module.css";

/*
 * Both flags are drawn on one 30 by 20 grid, the 3:2 box they share at
 * 18 by 12 px. The US flag keeps its own layout inside that box: 13 stripes,
 * the canton seven stripes tall and 40% of the width, and its 50 stars in
 * nine rows of six and five. At this size the stars read as a texture, as
 * they do in a small flag emoji.
 */
const STRIPE = 20 / 13;
const CANTON_H = 7 * STRIPE;
const STARS = Array.from({ length: 9 }, (_, row) =>
  (row % 2 ? [2, 4, 6, 8, 10] : [1, 3, 5, 7, 9, 11]).map((x) => [x, ((row + 1) * CANTON_H) / 10] as const),
).flat();

function UsFlag() {
  return (
    <svg viewBox="0 0 30 20" className={styles.art}>
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={i * 2 * STRIPE} width="30" height={STRIPE} fill="#b31942" />
      ))}
      <rect width="12" height={CANTON_H} fill="#0a3161" />
      {STARS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.34" fill="#fff" />
      ))}
    </svg>
  );
}

/** India Saffron, white and India Green in equal bands, with the Ashoka
 *  Chakra in navy: a ring three quarters of the white band tall, and its hub.
 *  Its 24 spokes would be finer than a pixel here, so they are left out. */
function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" className={styles.art}>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height={20 / 3} fill="#ff9933" />
      <rect y={40 / 3} width="30" height={20 / 3} fill="#138808" />
      <circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" strokeWidth="0.55" />
      <circle cx="15" cy="10" r="0.7" fill="#000080" />
    </svg>
  );
}

/**
 * The US and Indian flags, one at a time, in front of "fintech" in the
 * landing's role line (Rahul, 19 November 2026: flags, not currency symbols;
 * one visible, the other coming in from the side as they change). It began
 * the same day as a dollar and a rupee coin. How the change is drawn is in
 * FintechFlags.module.css.
 *
 * CSS only, so it sends no JavaScript and renders in a server component.
 * With reduced motion the US flag holds still. Decorative: the h1 still reads
 * as plain text.
 */
export default function FintechFlags() {
  return (
    <span className={styles.flags} aria-hidden="true">
      <span className={styles.flag}>
        <UsFlag />
      </span>
      <span className={styles.flag}>
        <IndiaFlag />
      </span>
    </span>
  );
}
