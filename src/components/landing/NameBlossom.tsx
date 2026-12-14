"use client";

import { useEffect, useRef, useState } from "react";

import { BLOSSOM_EVENT, mountBlossomTree, type BlossomTree } from "./blossom-tree";
import styles from "./NameBlossom.module.css";

/**
 * The blossom tree's place on the home page: right of the name and role
 * (Rahul, 12 November 2026: from there, not the page's bottom corner). From
 * md up it stands in the hero's right corner instead, beside the QR and on
 * the same line (Rahul, 19 November 2026); that placement is CSS only, in
 * NameBlossom.module.css, and what follows describes the narrower layout.
 *
 * A slot after the title that is closed until the Bangalore chip is clicked.
 * It then opens to the tree's width, so the centred name and photo slide a
 * little left, and the tree grows in it from the line the photo stands on.
 * When the tree has sunk away, the slot closes and the name slides back.
 *
 * The chip asks for a tree with a cancelable event; this claims it, so the
 * chip does not also grow one in the corner. Clicking the tree shakes it.
 */
export default function NameBlossom() {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const tree = useRef<BlossomTree | null>(null);
  const [up, setUp] = useState(false);

  useEffect(() => {
    const onGrow = (event: Event) => {
      if (!canvas.current) return;
      event.preventDefault();
      tree.current ??= mountBlossomTree(canvas.current, { onGone: () => setUp(false) });
      setUp(true);
      tree.current.grow();
    };
    window.addEventListener(BLOSSOM_EVENT, onGrow);
    return () => {
      window.removeEventListener(BLOSSOM_EVENT, onGrow);
      tree.current?.destroy();
      tree.current = null;
    };
  }, []);

  return (
    <span className={styles.slot} data-up={up || undefined} aria-hidden="true">
      <canvas ref={canvas} className={styles.tree} onPointerDown={() => tree.current?.shake()} />
    </span>
  );
}
