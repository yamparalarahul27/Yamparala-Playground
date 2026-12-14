import type { CSSProperties } from "react";
import Link from "next/link";
import StaticImage from "@/components/ui/StaticImage";
import styles from "./interactive.module.css";

/**
 * The green cutting mat: what is printed on it, and the objects lying on it
 * (Rahul, 24 November 2026).
 *
 * The printing is still, flat and pale, behind everything else on the page:
 * the page isolates its own stack, so it sits on the mat and under the
 * content, and none of it is read out or takes a click. The mat is fixed to
 * the screen and the page scrolls over it ("as I am scrolling, mat should
 * not scroll"), so the scales and the objects are laid out for one screen.
 *
 * Cleaner since the evening of 24 November 2026 (Rahul: more real and
 * cleaner, like Atul Khola's mat): the knife cuts, the angle guides and the
 * line figures came off, the grid is calmer, and the scales run along all
 * four edges with a small number on every 200px line.
 */

/** One scale step: the grid's strong line. */
const STEP = 200;

/** The side scales are numbered down from the top, past the foot of the
 *  longest mat (a phone's work mat, about 3,300px); the mat clips the rest. */
const SIDE_MARKS = Array.from({ length: 30 }, (_, i) => i + 1);

/** The top and bottom scales count out from 0 at the centre, 10 each way,
 *  on the grid's strong lines. */
const ACROSS_MARKS = Array.from({ length: 21 }, (_, i) => i - 10);

/* Each straight scale sits in a window that stops where its mat's corner
   starts to round (--r-top, --r-bottom), so the corner never cuts through
   its ticks; the scale inside keeps its place, so its ticks stay on the
   grid. The corners carry their own ring of ticks (Corner). */
function Across({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div className={styles.scaleWindow} data-edge={edge}>
      <div className={styles.scaleAcross} data-edge={edge}>
        {ACROSS_MARKS.map((n) => (
          <span key={n} className={styles.scaleAcrossNum} style={{ left: `${2000 + n * STEP}px` }}>
            {Math.abs(n)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Side({ side }: { side: "left" | "right" }) {
  return (
    <div className={styles.scaleWindow} data-side={side}>
      <div className={styles.scaleSide} data-side={side}>
        {SIDE_MARKS.map((n) => (
          <span key={n} className={styles.scaleSideNum} style={{ top: `${n * STEP}px` }}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The quarter circle of each rounded corner, drawn in a box the size of
 *  the radius with the circle's centre at the box's inner corner. */
const CORNER_ARCS = {
  tl: "M0 100 A100 100 0 0 1 100 0",
  tr: "M0 0 A100 100 0 0 1 100 100",
  br: "M100 0 A100 100 0 0 1 0 100",
  bl: "M100 100 A100 100 0 0 1 0 0",
} as const;

/**
 * The scale round a rounded corner (Rahul, 24 November 2026: the corners
 * looked cut off). A dashed line on the corner's own curve, as wide as two
 * ticks are long: the mat clips its outer half, so the inner half reads as
 * ticks standing on the edge, at any radius. Its stroke and dashes keep
 * their size in screen pixels as the box grows with the radius.
 */
function Corner({ at }: { at: keyof typeof CORNER_ARCS }) {
  return (
    <span className={styles.scaleCorner} data-corner={at}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={CORNER_ARCS[at]} />
      </svg>
    </span>
  );
}

/** One mat's printing, filling the mat it sits in. `bare` leaves the
 *  objects off: the second mat (24 November 2026) has its grid and scales,
 *  and gets elements of its own later. */
export function MatPrint({ bare = false }: { bare?: boolean }) {
  return (
    <div className={styles.matPrint} aria-hidden="true">
      <Across edge="top" />
      <Across edge="bottom" />
      <Side side="left" />
      <Side side="right" />
      <Corner at="tl" />
      <Corner at="tr" />
      <Corner at="br" />
      <Corner at="bl" />

      {bare ? null : (
        <>
          {/* Round the hero like a flat lay (Rahul, 24 November 2026), in
              pairs across the name: the Bitcoin coin with the candles
              lying across it, top left, against the keychain, top right;
              Discord, lower left, level with the Superteam badge and the
              Solana pin lying across it, lower right. In each pile the top
              one comes after the one under it, so it lies on it and its
              shadow falls on it, and `order` drops it after it in the
              intro. Ethereum came off the same day: it says nothing about
              Rahul's work. */}
          <MatObject kind="bitcoin" className={styles.objBitcoin} order={0} />
          <MatObject kind="candles" className={styles.objCandles} order={2} />
          <MatObject kind="rides" className={styles.eggRides} order={1} />
          <MatObject kind="superteam" className={styles.objSuperteam} order={3} />
          <MatObject kind="solana" className={styles.objSolana} order={4} />
          <MatObject kind="discord" className={styles.objDiscord} order={5} />
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Objects on the mat                                                   */
/* ------------------------------------------------------------------ */

/**
 * Real objects lying on the mat, one for each field Rahul has worked in
 * (Rahul, 24 November 2026). Each is a photo of a metal object that he makes
 * with an image model and hands over, seen straight from above like the mat.
 * Its shadow follows its own outline (a drop shadow on the cut-out), and it
 * lies at a slight turn, as if dropped there.
 *
 * Each object is a link to its project, with no caption: it lifts a little
 * on hover, so you know you can click it. It is a shortcut for the pointer
 * only: the mat is hidden from screen readers and the object takes no
 * keyboard focus, because the same link is on the project's card in the
 * work section.
 *
 * They lie round the hero on the first mat, each turned a little, and stay
 * put on the mat while it scrolls away (Rahul, 24 November 2026: "sticky
 * on the mat").
 *
 * The line figures of each field (Fig. 01 to 06), and a drawn isometric
 * sample of Fig. 01, came off the same day, so the mat stays clean while
 * the photos come in (Rahul: "images will come"). Add an object here with
 * its file in public/portfolio/interactive/objects/, then place it in
 * interactive.module.css. The employer's product is never drawn or named,
 * nor its asset class (repo CLAUDE.md): each object stands for Rahul's own
 * work and links to it.
 */
const OBJECTS = {
  /* A gold Bitcoin coin, under the trading candles: with them it opens
     Trade Lab, his own trading product, so it reads as his own work, not
     his employer's product. It opened his Superteam page until the
     Superteam badge came (24 November 2026). */
  bitcoin: { src: "/portfolio/interactive/objects/object-bitcoin.webp", width: 432, height: 440, tilt: -14, href: "/trade-lab" },
  /* A Superteam enamel pin, the "st" mark in gold on violet, for his 11
     bounty wins as a Superteam contributor (Rahul made it with an image
     model, 24 November 2026). It opens his Superteam page. */
  superteam: { src: "/portfolio/interactive/objects/object-superteam.webp", width: 440, height: 441, tilt: 8, href: "/superteam" },
  /* A pin of three trading candles: general trading, for Trade Lab, his
     own trading product. */
  candles: { src: "/portfolio/interactive/objects/object-candles.webp", width: 301, height: 440, tilt: -10, href: "/trade-lab" },
  /* Discord and Solana pins, for Pubkey: Discord verification on Solana. */
  discord: { src: "/portfolio/interactive/objects/object-discord.webp", width: 440, height: 323, tilt: 9, href: "/pubkey" },
  solana: { src: "/portfolio/interactive/objects/object-solana.webp", width: 440, height: 380, tilt: -12, href: "/pubkey" },
  /* His Royal Enfield key and keychain, for YamDrive, the app for his
     Hunter 350. */
  rides: { src: "/portfolio/interactive/objects/object-rides-keychain.webp", width: 400, height: 464, tilt: 30, href: "/yamdrive" },
} satisfies Record<string, { src: string; width: number; height: number; tilt: number; href: string }>;

type ObjectKind = keyof typeof OBJECTS;

/** `order` is its place in the intro, where the objects drop onto the mat
 *  one after another. */
function MatObject({ kind, className, order = 0 }: { kind: ObjectKind; className: string; order?: number }) {
  const object = OBJECTS[kind];
  return (
    <figure className={`${styles.egg} ${className}`} data-object="" style={{ "--o": order } as CSSProperties}>
      <Link href={object.href} tabIndex={-1} className={styles.eggLink} draggable={false}>
        {/* The wrapper casts the shadow and the image inside it turns, so
            the shadow keeps the page's light from the upper left. */}
        <span className={styles.eggObject}>
          <StaticImage
            sources={[{ src: object.src, width: object.width }]}
            alt=""
            width={object.width}
            height={object.height}
            draggable={false}
            data-zoom="off"
            style={{ rotate: `${object.tilt}deg` }}
          />
        </span>
      </Link>
    </figure>
  );
}
