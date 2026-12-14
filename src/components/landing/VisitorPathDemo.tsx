"use client";

import VisitorPathModal, { VISITOR_PATH_DEMO_EVENT } from "./VisitorPathModal";
import styles from "./VisitorPathDemo.module.css";

/**
 * The visitor card as an entry on /experiments: the scene it opens on, and a
 * button that opens the card itself in its `demo` form, which stores nothing
 * (VisitorPathModal.tsx). Rahul moved it here on 3 November 2026; it opens the
 * home page again once the creative side, the 3D desk, is ready.
 */
export default function VisitorPathDemo() {
  return (
    <div className={styles.stage}>
      {/* Each theme's own scene. Lazy, so the hidden one is never fetched. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized file in public/, as on the landing */}
      <img src="/portfolio/Visitor%20Path/scene-light.webp" alt="" loading="lazy" className={`${styles.scene} ${styles.day}`} />
      {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized file in public/, as on the landing */}
      <img src="/portfolio/Visitor%20Path/scene-dark.webp" alt="" loading="lazy" className={`${styles.scene} ${styles.night}`} />
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(VISITOR_PATH_DEMO_EVENT))}
        className={styles.open}
      >
        Open the card
      </button>
      <VisitorPathModal demo />
    </div>
  );
}
