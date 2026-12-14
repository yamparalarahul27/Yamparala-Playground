import type { CSSProperties } from "react";
import styles from "./EdgeBlur.module.css";

/**
 * Progressive blur fixed to the top or bottom of the viewport, so scrolling
 * content dissolves into the page instead of being cut off by the edge. Purely
 * decorative: no pointer events, hidden from assistive tech, themed through
 * --bg-color. See EdgeBlur.module.css for why it is four layers.
 */
export default function EdgeBlur({
  edge,
  size = 72,
}: {
  edge: "top" | "bottom";
  /** Height of the strip in px. */
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      data-zoom="off"
      className={`${styles.edge} ${styles[edge]}`}
      style={{ "--edge-size": `${size}px` } as CSSProperties}
    >
      <div className={styles.layer} />
      <div className={styles.layer} />
      <div className={styles.layer} />
      <div className={styles.layer} />
      <div className={styles.tint} />
    </div>
  );
}
