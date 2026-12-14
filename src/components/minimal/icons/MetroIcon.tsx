import type { SVGProps } from "react";
import geometry from "./geometry.json";

export type MetroIconName = keyof typeof geometry;
export type MetroIconProps = Omit<
  SVGProps<SVGSVGElement>,
  "children" | "name"
> & {
  size?: number | string;
};

/** Shared optical sizes. Numeric legacy requests snap to the family scale. */
export function metroIconSize(size: number | string): number | string {
  if (typeof size === "string") return size;
  if (size <= 16) return 16;
  if (size <= 22) return 20;
  if (size <= 28) return 24;
  return 32;
}

/** Original YamDs drawings: optical centring, filled navigation symbols and independent rings. */
export function MetroIcon({
  name,
  size = 20,
  style,
  ...props
}: MetroIconProps & { name: MetroIconName }) {
  const glyph = geometry[name];
  const solid = "solid" in glyph && glyph.solid;
  const ring = "ring" in glyph ? glyph.ring : null;
  const pathTransform = "transform" in glyph ? glyph.transform : undefined;
  const fillRule =
    "fillRule" in glyph ? (glyph.fillRule as "evenodd") : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={metroIconSize(size)}
      height={metroIconSize(size)}
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={2}
      aria-hidden="true"
      focusable="false"
      data-metro-icon={name}
      style={{ width: metroIconSize(size), height: metroIconSize(size), ...style }}
      {...props}
    >
      {ring && (
        <circle
          cx={12}
          cy={12}
          r={ring.radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={ring.stroke}
        />
      )}
      <path d={glyph.path} transform={pathTransform} fillRule={fillRule} />
    </svg>
  );
}
