/**
 * The site's hand-drawn marks (2 November 2026), drawn after a set of icons
 * Rahul picked: a marker line with round ends, wobbling a little. Not in
 * src/components/icons: those are Phosphor copies that scripts/icons.mjs
 * writes.
 *
 * Two kinds:
 *
 * - The role marks (HiringMark, DesignerMark), over a soft sage blob that is
 *   never quite a circle, in the visitor-path modal. The glyph sits on the
 *   blob with the blob showing round it, and a line may run past the blob's
 *   edge, as in that set. The sage is the green of the modal's illustrations
 *   (Rahul chose it over the reference set's orange), from `--mark-blob` in
 *   VisitorPath.module.css. With `bare`, the same glyph with no blob, cropped
 *   close, for the role toggle.
 * - The theme marks (SunMark, MoonMark), line only, for the Settings control.
 *   Rahul asked for the theme to match the role marks without the blobs.
 *
 * Every line is `currentColor`, so a mark takes its control's text colour.
 */

type MarkProps = {
  className?: string;
  /** Pixel size; otherwise set the size with `className`. */
  size?: number;
};

type RoleMarkProps = MarkProps & {
  /** No blob, cropped close, for icon sizes. */
  bare?: boolean;
};

/* Each role mark has its own blob, and neither is a circle: Rahul wanted the
   shape left a little ambiguous, like a dab of paint. The hiring one is a
   pebble, wider than tall with a flat top; the designer one a tilted bean. */
const HIRING_BLOB =
  "M27.5 14.6C33.8 13 39.4 15.6 43.6 16.4C49.6 17.6 52.6 23.2 52 30.4C51.4 37.8 49.8 44.6 43.8 48.6C37.8 52.6 28.6 52.8 21.8 50C15.2 47.2 11.6 41.2 12.2 33.8C12.8 26.2 19.4 16.6 27.5 14.6Z";
const DESIGNER_BLOB =
  "M36.4 13C44.6 14.2 50.2 21.4 50.8 29.6C51.4 38.2 47.2 46.6 39.4 50.4C32 54 22.8 52.8 17.6 47.4C12.6 42.2 12.4 34.2 15.8 28C19.6 21 27.8 11.8 36.4 13Z";

function Blob({ d }: { d: string }) {
  return <path d={d} style={{ fill: "var(--mark-blob, #9DB398)" }} />;
}

/* Thinner than the reference set's marker, at Rahul's ask. Role marks are 2.6
   units in their box, about 2.5px in the modal and 1.3px as a bare mark at
   20px; the theme marks are 1.4 of 24, about 1.1px at 19px. Rahul asked for
   the small ones thinner still than a first, heavier version. */
function line(width: number) {
  return {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: width,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
}

/** Hiring manager: a magnifier over a page, someone reviewing work. The
 *  handle runs out past the blob. */
export function HiringMark({ className, size, bare = false }: RoleMarkProps) {
  return (
    <svg
      viewBox={bare ? "16 13 38 38" : "0 0 64 64"}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {bare ? null : <Blob d={HIRING_BLOB} />}
      <g {...line(2.6)}>
        {/* The page. Its edges stop short of the lens instead of crossing it. */}
        <path d="M31 15.4L20.7 15.6C20.2 23.9 20.2 32.4 20.5 40.6L27.6 40.8" />
        <path d="M31 15.4L37.2 21.5L37.3 26.6" />
        <path d="M31 15.6L31.2 21.3L37 21.5" />
        <path d="M24.2 25.6L31 25.4" />
        <path d="M24.2 30.6L28.6 30.5" />
        {/* The lens and its handle. */}
        <path d="M35 28.4C39.4 28.3 42.6 31.7 42.5 36C42.4 40.3 39.2 43.6 34.9 43.5C30.6 43.4 27.4 40.2 27.5 35.9C27.6 31.7 30.7 28.5 35 28.4Z" />
        <path d="M40.6 41.5L49.8 50.6" />
      </g>
    </svg>
  );
}

/** Creative designer: the vector pen-tool nib designers know from their
 *  tools, its tip trailing a short line out past the blob. */
export function DesignerMark({ className, size, bare = false }: RoleMarkProps) {
  return (
    <svg
      viewBox={bare ? "5 11 42 42" : "0 0 64 64"}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {bare ? null : <Blob d={DESIGNER_BLOB} />}
      <g {...line(2.6)}>
        <path d="M21.5 42.5C18.6 45.4 15.1 45.9 12.6 44.1C10.6 42.7 8.5 42.9 6.6 44.6" />
        <g transform="translate(21.5 42.5) rotate(45)">
          <path d="M0 0L-8.5 -13.5C-8.8 -18 -4.6 -22.2 0 -24.5C4.6 -22.2 8.8 -18 8.5 -13.5Z" />
          <path d="M0 -0.9L0 -11.3" />
          {/* The breather hole. Too small to read once the line is heavy. */}
          {bare ? null : (
            <path d="M0 -15.7C1.3 -15.7 2.2 -14.8 2.2 -13.5C2.2 -12.2 1.3 -11.3 0 -11.3C-1.3 -11.3 -2.2 -12.2 -2.2 -13.5C-2.2 -14.8 -1.3 -15.7 0 -15.7Z" />
          )}
          <path d="M-6.2 -28L6.2 -28" />
        </g>
      </g>
    </svg>
  );
}

/** Light theme: a sun, a wobbly round with rays of uneven length. */
export function SunMark({ className, size }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <g {...line(1.4)}>
        <path d="M12 7.4C14.7 7.3 16.7 9.4 16.6 12C16.5 14.7 14.5 16.7 11.9 16.6C9.3 16.5 7.3 14.5 7.4 11.9C7.5 9.4 9.5 7.5 12 7.4Z" />
        <path d="M12 2.7L12.1 4.6" />
        <path d="M11.9 19.5L12 21.3" />
        <path d="M2.7 12.1L4.5 12" />
        <path d="M19.6 11.9L21.3 12" />
        <path d="M5.3 5.4L6.5 6.6" />
        <path d="M17.5 17.4L18.6 18.6" />
        <path d="M18.7 5.3L17.5 6.6" />
        <path d="M5.4 18.6L6.6 17.4" />
      </g>
    </svg>
  );
}

/** More settings: three dots, not quite in a line. */
export function DotsMark({ className, size }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <g {...line(2.4)}>
        <path d="M5.6 12.3L5.7 12.3" />
        <path d="M12 11.8L12.1 11.8" />
        <path d="M18.4 12.2L18.5 12.2" />
      </g>
    </svg>
  );
}

/** Dark theme: a crescent moon with a small star beside it. */
export function MoonMark({ className, size }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <g {...line(1.4)}>
        <path d="M19.6 15.2C15.3 16.4 10.9 13.6 10.1 9.2C9.8 7.3 10.1 5.5 11 4C7.1 4.9 4.4 8.6 4.8 12.7C5.2 17.2 9.2 20.4 13.6 20C16.3 19.8 18.5 18.1 19.6 15.2Z" />
        <path d="M17.2 4.2L17.3 7.4" />
        <path d="M15.7 5.8L18.9 5.8" />
      </g>
    </svg>
  );
}
