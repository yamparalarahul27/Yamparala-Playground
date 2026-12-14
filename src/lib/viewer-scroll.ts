export type ViewerScrollPosition = { x: number; y: number };

/** Restore after scroll unlock, then after portal removal and focus return. */
export function restoreViewerScroll({ x, y }: ViewerScrollPosition) {
  const restore = () => window.scrollTo({ left: x, top: y, behavior: "instant" });
  restore();
  window.requestAnimationFrame(restore);
}
