import styles from "./pool.module.css";

// Each target is positioned in the original artboard's coordinate system.
export type Target = [
  slug: string,
  x: number,
  y: number,
  width: number,
  height: number,
];
export function Regions({
  targets,
  screens,
}: {
  targets: Target[];
  screens: { slug: string; title: string }[];
}) {
  return targets.map(([slug, left, top, width, height], i) => (
    <a
      key={i}
      href={"#" + slug}
      className={styles.link}
      aria-label={screens.find((s) => s.slug === slug)?.title}
      style={{ left, top, width, height }}
    />
  ));
}
