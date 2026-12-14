import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import StaticImage from "@/components/ui/StaticImage";
import { indexVideos, type IndexVideo } from "@/lib/rahul-index";
import { Draggable } from "./CanvasParts";
import styles from "./interactive.module.css";

/**
 * The story /interactive tells as you scroll (Rahul, 24 November 2026), with
 * no section titles: his experience, with photos of his team and his
 * previous team; leadership, with his team; credibility, in a row that
 * scrolls sideways; how he works
 * with AI; the work; a timeline of his past roles; his videos; and his
 * socials at the end. This file holds those pieces' data and parts; the page
 * puts them in order.
 *
 * Every fact here is already on the site: the roles and dates in
 * src/lib/cv-data.ts and /wiki, the certifications and community in
 * cv-data's certifications and community, the AI stack in his own words from
 * the "How I Build Apps with AI" video's description, the videos from
 * src/lib/rahul-index.ts. The wording is a draft (PLACEHOLDER): he has not
 * reworded it yet. The employer's product is "a financial product" and is
 * never named or drawn (repo CLAUDE.md).
 *
 * The photo frames are empty on purpose: Rahul is sharing the team photos
 * (24 November 2026: "for now have frames"). The Equicomtech team photo is
 * behind the NDA gate, so it cannot load here as it is.
 */

type Tone = "yellow" | "green" | "pink" | "blue" | "orange";

const NOTE_TONE: Record<Tone, string> = {
  yellow: "var(--note-yellow)",
  green: "var(--note-green)",
  pink: "var(--note-pink)",
  blue: "var(--note-blue)",
  orange: "var(--note-orange)",
};

/* His companies were sticky notes in the first screen until 24 November
   2026 (Rahul): the timeline below lists them all, so they came off. */

/* ------------------------------------------------------------------ */
/* Words that light up as you scroll                                    */
/* ------------------------------------------------------------------ */

/**
 * A story sentence, one span a word, for the reveal in
 * interactive.module.css (.reveal .word): each word goes from faint to full
 * as the sentence scrolls up, one after another (Rahul, 24 November 2026).
 * `from` is the first word's place, for a sentence that starts with words
 * of its own (the circled "6 years"). The spaces stay plain text, so the
 * sentence wraps and reads as it did.
 */
export function RevealWords({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span className={styles.word} style={{ "--i": from + i } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}

/* ------------------------------------------------------------------ */
/* Photo frames                                                       */
/* ------------------------------------------------------------------ */

/**
 * A polaroid you can pick up and throw. With a photo it is a wide print,
 * as group photos need (Rahul's team photos, 25 November 2026), the photo
 * at its own shape; without one it waits, square, with "Photo soon".
 */
export function PhotoFrame({
  caption,
  tilt,
  photo,
}: {
  caption: string;
  tilt: number;
  photo?: { src: string; width: number; height: number; alt: string };
}) {
  return (
    <Draggable
      className={photo ? `${styles.frame} ${styles.frameWide}` : styles.frame}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      <div className={styles.polaroidSlotA}>
        {photo ? (
          <div className={styles.photoSlot} style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
            {/* No zoom on click: the print is picked up and thrown. */}
            <StaticImage
              sources={[{ src: photo.src, width: photo.width }]}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 768px) 420px, 88vw"
              draggable={false}
              data-zoom="off"
            />
          </div>
        ) : (
          <div className={styles.photoSlot}>Photo soon</div>
        )}
        <span className={styles.polaroidCaption}>{caption}</span>
      </div>
    </Draggable>
  );
}

/* ------------------------------------------------------------------ */
/* Credibility                                                          */
/* ------------------------------------------------------------------ */

type Credential = {
  by: string;
  what: string;
  logo: string;
  tone: Tone;
  href?: string;
};

/** cv-data's certifications and community, and the two bounty places from
 *  /wiki and the video library. */
const CREDENTIALS: readonly Credential[] = [
  { by: "Google", what: "UX Design Certificate", logo: "/logos/googleuxdesign.webp", tone: "yellow" },
  { by: "IBM", what: "Enterprise Design Thinking Practitioner", logo: "/logos/ibm.webp", tone: "blue" },
  { by: "Greed Academy", what: "Graduate", logo: "/logos/greed-academy.webp", tone: "pink" },
  { by: "Superteam India", what: "11 bounty wins, 2,630 USD", logo: "/logos/superteam-india.webp", tone: "green", href: "/superteam" },
  { by: "Deriverse", what: "2nd place: trading analytics dashboard", logo: "/logos/Deriverse.svg", tone: "orange", href: "/deriverse" },
  { by: "Trepa", what: "3rd place: landing page", logo: "/logos/superteam/trepa.webp", tone: "yellow" },
  { by: "IslandDAO", what: "Member", logo: "/logos/islanddao-light.webp", tone: "blue" },
];

function CredentialBody({ c }: { c: Credential }) {
  return (
    <>
      <StaticImage
        sources={[{ src: c.logo, width: 128 }]}
        alt=""
        width={128}
        height={128}
        sizes="40px"
        data-zoom="off"
        className={styles.credentialLogo}
      />
      <span className={styles.credentialWhat}>{c.what}</span>
      <span className={styles.credentialBy}>
        {c.by}
        {c.href ? <ArrowUpRight size={12} weight="bold" aria-hidden="true" /> : null}
      </span>
    </>
  );
}

export function CredentialRow() {
  return (
    <ul className={`${styles.row} ${styles.credentials}`} aria-label="Certifications and recognition">
      {CREDENTIALS.map((c, i) => (
        <li
          key={c.by}
          className={styles.credential}
          style={{ "--tone": NOTE_TONE[c.tone], "--tilt": `${i % 2 ? 1.2 : -1.2}deg` } as CSSProperties}
        >
          {c.href ? (
            <Link href={c.href} className={styles.credentialInner}>
              <CredentialBody c={c} />
            </Link>
          ) : (
            <div className={styles.credentialInner}>
              <CredentialBody c={c} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* How he works with AI                                                 */
/* ------------------------------------------------------------------ */

/** In his words, from the "How I Build Apps with AI" video: "Codex for
 *  iteration, Claude for building, HTML for interactive prototypes, React
 *  Native with Expo, and Supabase." `short` is the name written on the
 *  palette, where there is room for one word.
 *
 *  `well` is where the tool's paint sits on the walnut palette, in percent
 *  of the trimmed picture (ai-palette-*.webp, 1456 by 970), and how far that
 *  well is turned, measured on the picture: the five wells run up the
 *  palette's edge from the lower left. */
const AI_STACK = [
  { name: "Codex", short: "Codex", use: "for iteration", logo: "/logos/openai.svg", brand: "codex", well: [11.54, 36.91, -40] },
  { name: "Claude", short: "Claude", use: "for building", logo: "/logos/claude.svg", brand: "claude", well: [24.86, 21.44, -25] },
  { name: "HTML", short: "HTML", use: "for interactive prototypes", logo: "/logos/html5.svg", brand: "html", well: [40.66, 13.71, -12] },
  { name: "React Native with Expo", short: "Expo", use: null, logo: "/logos/expo.svg", brand: "expo", well: [57.07, 10.72, 0] },
  { name: "Supabase", short: "Supabase", use: null, logo: "/logos/supabase.svg", brand: "supabase", well: [73.63, 14.43, 10] },
] as const;

/**
 * His stack as paint on a palette (Rahul, 26 November 2026: "have Claude,
 * Codex, HTML, Expo and Supabase in the circle in there"): each tool a dab
 * of paint in its own colour, in a well of a walnut palette, with its logo
 * on the paint and its name written above the well, and a brush laid
 * across it. The palette is a picture Codex made
 * (Yamparala-UX/output/imagegen/wooden-oval-palette.png, not in git); the
 * paint is drawn in CSS, so each colour is the brand's own. The colours are
 * .paint[data-brand] in interactive.module.css.
 */
export function AiPalette() {
  return (
    <div className={styles.palette}>
      <StaticImage
        sources={[
          { src: "/portfolio/interactive/objects/ai-palette-500.webp", width: 500 },
          { src: "/portfolio/interactive/objects/ai-palette-1000.webp", width: 1000 },
        ]}
        alt=""
        width={1000}
        height={666}
        sizes="(max-width: 959px) 80vw, 320px"
        data-zoom="off"
        className={styles.paletteWood}
      />
      <ol className={styles.paints} aria-label="My stack, in order">
        {AI_STACK.map((step) => (
          <li
            key={step.name}
            className={styles.paint}
            data-brand={step.brand}
            style={{ "--x": `${step.well[0]}%`, "--y": `${step.well[1]}%`, "--tilt": `${step.well[2]}deg` } as CSSProperties}
          >
            <span className={styles.paintDab}>
              <StaticImage
                sources={[{ src: step.logo, width: 64 }]}
                alt=""
                width={64}
                height={64}
                sizes="20px"
                data-zoom="off"
                className={styles.paintLogo}
              />
            </span>
            <span className={styles.paintName}>
              <span aria-hidden="true">{step.short}</span>
              <span className="sr-only">
                {step.name}
                {step.use ? `, ${step.use}` : ""}
              </span>
            </span>
          </li>
        ))}
      </ol>
      {/* The brush can be picked up and thrown anywhere on the mat, as the
          polaroids can (Rahul, 26 November 2026). */}
      <Draggable className={styles.paletteBrush} within="[data-mat]">
        <StaticImage
          sources={[
            { src: "/portfolio/interactive/objects/ai-brush-400.webp", width: 400 },
            { src: "/portfolio/interactive/objects/ai-brush-800.webp", width: 800 },
          ]}
          alt=""
          width={800}
          height={67}
          sizes="(max-width: 959px) 74vw, 300px"
          draggable={false}
          data-zoom="off"
        />
      </Draggable>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Videos                                                               */
/* ------------------------------------------------------------------ */

type Video = IndexVideo & { youtubeId: string };

function byId(id: string): Video | null {
  const video = indexVideos.find((v) => v.youtubeId === id);
  return video?.youtubeId ? (video as Video) : null;
}

/** The AI video hangs in a frame above the stack (FramedVideo.tsx); the
 *  floppy disks hold builds, studies and a lesson. All public; the two
 *  private uploads are left out. */
export const AI_VIDEO = byId("ycu7hHKoQ3s");

const VIDEO_PICKS = ["7xo3gkYr2AU", "odKifzz8NbI", "dBYo17Dq6Pg", "6O_q03-c8Bw", "eUlojMVdp9A", "G3xJdH6XPDE"];
const VIDEOS = VIDEO_PICKS.map(byId).filter((v): v is Video => v !== null);

/** The videos for the desk's floppy disks (VideoDesk.tsx), first in the
 *  drive: only the ids and titles, so the video library stays on the
 *  server. */
export const VIDEO_DISKS = VIDEOS.map((video) => ({ id: video.youtubeId, title: video.title }));
