import type { ReactNode } from "react";

/**
 * Crossfades between two icons in a fixed box.
 *
 * Replaces MorphIcon, which interpolated hand-authored polylines between two states.
 * The morph was the nicer idea and the polylines were the problem: they were drawn by
 * hand on a 24-unit grid, so they drifted from the Phosphor set the rest of the site
 * uses, and a mistake in one was invisible until someone looked closely. The copy glyph
 * shipped for months with its back sheet spiralling inward, drawing two of its four
 * legs on top of the front sheet.
 *
 * Phosphor paths cannot morph into each other: interpolation needs the same number of
 * points in the same order, and these are arcs and curves authored independently. So
 * the motion becomes a crossfade. Less clever, and it cannot be wrong about what a copy
 * icon looks like.
 *
 * Both icons render at all times and are absolutely positioned, so the box never
 * changes size and nothing beside it shifts when the state flips. The wrapper carries
 * `aria-hidden`: every caller is a button that already has its own label.
 */
export default function IconSwap({
  showAlt,
  base,
  alt,
  size,
  className = "",
}: {
  /** Which icon is showing. `false` renders `base`, `true` renders `alt`. */
  showAlt: boolean;
  base: ReactNode;
  alt: ReactNode;
  /** Matches the icon size, so the box is exactly the glyph's footprint. */
  size: number;
  className?: string;
}) {
  const layer =
    "absolute inset-0 inline-flex items-center justify-center transition-[opacity,transform] duration-200 ease-out";

  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <span className={`${layer} ${showAlt ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}>
        {base}
      </span>
      <span className={`${layer} ${showAlt ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
        {alt}
      </span>
    </span>
  );
}
