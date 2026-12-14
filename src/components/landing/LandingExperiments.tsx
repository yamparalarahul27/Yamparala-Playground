import Link from "next/link";
import type { CSSProperties } from "react";

import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { Play } from "@/components/icons/Play";
import { indexVideos, videoSlug } from "../../lib/rahul-index";
import { CARD_NAMES, cardOpenTypes, ExpandingCard } from "../ui/CardExpand";
import StaticImage from "../ui/StaticImage";
import RevealSection from "./RevealSection";
import styles from "./LandingExperiments.module.css";
import { EXPERIMENTS as TRY_LIST } from "@/lib/experiments";
import { MELLO_ORIGIN } from "@/lib/mello-assets";

/**
 * The landing's Playground row (shown as "Experiments" until 19 November 2026), under the three project cards.
 *
 * Rahul asked for it on 3 November 2026, the day the project row came down to
 * his three best: the small things he is trying beside the main work. Laid
 * out three across in two rows, like the project cards (Rahul, 4 November
 * 2026), with his main channel across a row of its own over them; it was
 * one row that scrolled sideways until then. On 4
 * November the cards got their pictures and links, then lost their one-line
 * descriptions and the outward arrow on the channel card: a picture and a
 * name are enough, and a click tells the rest (Rahul).
 *
 * YamVideo's tile came off on 4 November 2026: it is in "What I shipped"
 * above now (Rahul).
 *
 * Where each picture came from (sources in `portfolio-originals`):
 * - 3D room: a capture of /htmls/home-lines.html. Named "Home in lines"
 *   until 4 November 2026, when Rahul found the name odd.
 * - A finger that taps: the hand at rest on the first stage of
 *   /htmls/finger-cursor.html, the click test (Rahul, 4 November 2026). Its
 *   name is the one /experiments gives it.
 * - The Design Dispatch: the masthead of the newspaper he made at the Juspay
 *   Designathon on 24 October 2026.
 * - Work log: a replica of his real work log, drawn from two screenshots he
 *   sent. The real one is employer work, so the replica keeps the look and
 *   makes up every name and number (`worklog-replica.html` beside the PNG).
 *
 * The Design Dispatch opens the edition itself, at /htmls/design-dispatch,
 * since 4 November 2026. Work log will get a page of its own too; until then
 * its card opens nothing: not even the image zoom, which Rahul did not want
 * standing in for a page.
 * - Y Rahul · 7 Min: the Y7 mark from the channel's banner, captured from
 *   the public channel page, with its lined paper mirrored out to 4:3.
 * - Yamparala Rahul, his main channel (Rahul, 4 November 2026): no picture
 *   of its own. It is drawn like the top of a channel page he runs: his
 *   photo, name and handle, his line for the channel, and the three newest
 *   videos from /videos (`ChannelCard`). The seventh tile, so it runs across
 *   a row of its own, first, over the six (Rahul moved it to the top), and
 *   the grid stays whole at three across and at two. It opens /videos, not
 *   YouTube, and each thumbnail opens its own video there. It showed the
 *   channel's banner for a few minutes first (the original is
 *   yamparala-rahul-banner.jpg in portfolio-originals).
 * - OME-sim: his order matching engine in Rust, drawn as the match from the
 *   app's own demo, a buy and a sell at the engine, matched (`OmeMatch`).
 *   Until 4 November 2026 the match played only as the entrance and then
 *   gave way to a screenshot of the app; Rahul found the match said more
 *   about an order matching engine than the screenshot. Since 12 November
 *   2026 it shares the Work log's tile as a strip across its foot (Rahul:
 *   on its own it did not carry much), which leaves nine tiles, three even
 *   rows. The strip opens the live app in a new tab.
 *
 * The list lives here and not in src/lib/experiments.ts, because that list
 * feeds /experiments, which only holds pieces a visitor can try.
 *
 * A tile that links to a page on this site opens into it like the project
 * cards above (Rahul, 4 November 2026; see CardExpand). The Y Rahul · 7 Min
 * tile opens YouTube in a new tab, so it has no card open.
 */

type Experiment = {
  key: string;
  title: string;
  /** Smallest first; see StaticImage. */
  picture?: {
    sources: readonly { src: string; width: number }[];
    alt: string;
  };
  /** A second piece sharing the tile, drawn in the page as a strip across
   *  the picture's foot with a link of its own: OME-sim, on the Work log's
   *  tile. `drawn` is the strip's accessible name. */
  also?: { title: string; href: string; drawn: string };
  /** The glyph in the dashed box, while there is no picture. */
  mark?: string;
  /** A page on this site, or an outside link that opens in a new tab. */
  href?: string;
  /** A name from `CARD_NAMES`: the tile opens into its page. */
  expand?: string;
  /** Across the whole row: the main channel. */
  wide?: boolean;
  /** Drawn as the main channel (`ChannelCard`), not as a picture tile. */
  channel?: boolean;
};

const DIR = "/portfolio/Experiments";

/** An entry of /experiments' own list, by its slug. A home tile that mirrors
 *  one takes its name (and, for an outside link, its preview) from there, so
 *  the two lists cannot drift apart (5 November 2026: Bengaluru Metro's
 *  picture already read differently in each). A renamed slug stops the build. */
function tried(slug: string) {
  const entry = TRY_LIST.find((experiment) => experiment.slug === slug);
  if (!entry) throw new Error(`LandingExperiments: no experiment "${slug}" in src/lib/experiments.ts`);
  return entry;
}

/** Bengaluru Metro is an outside app, so its tile also takes the preview and
 *  the link from /experiments' entry. */
const METRO = (() => {
  const { title, href, preview } = tried("bengaluru-metro");
  if (!href || !preview) throw new Error('LandingExperiments: "bengaluru-metro" needs an href and a preview');
  return { title, href, preview };
})();

const EXPERIMENTS: Experiment[] = [
  /* His main channel, first and across the whole row (Rahul, 4 November
     2026). */
  {
    key: "yamparala-rahul",
    title: "Yamparala Rahul",
    channel: true,
    /* His videos page on this site, not YouTube (Rahul): /videos holds
       the channel's videos with what each one is. */
    href: "/videos",
    wide: true,
  },
  {
    key: "mello",
    title: tried("mello").title,
    picture: { sources: [{ src: `${MELLO_ORIGIN}/portfolio/Experiments/mello-480.webp`, width: 480 }], alt: "Mello, John Phamous's pixel dog, beside his kennel" },
    href: "/mello",
  },
  {
    key: "bengaluru-metro",
    title: METRO.title,
    picture: { sources: [{ src: METRO.preview.src, width: 480 }], alt: METRO.preview.alt },
    href: METRO.href,
  },
  {
    key: "notes-signpost",
    title: tried("notes-signpost").title,
    picture: { sources: [{ src: `${DIR}/notes-signpost-480.webp`, width: 480 }], alt: "Four Notes signs on a 3D signpost beneath a lantern" },
    href: "/#notes-signpost",
  },
  {
    key: "home-in-lines",
    title: tried("home-in-lines").title,
    picture: {
      sources: [
        { src: `${DIR}/home-in-lines-320.webp`, width: 320 },
        { src: `${DIR}/home-in-lines-480.webp`, width: 480 },
        { src: `${DIR}/home-in-lines-640.webp`, width: 640 },
      ],
      alt: "The 3D room: me at the desk with two MacBooks, and my bike",
    },
    href: "/#home-in-lines",
    expand: CARD_NAMES.room3d,
  },
  {
    key: "finger-cursor",
    title: tried("finger-cursor").title,
    picture: {
      sources: [
        { src: `${DIR}/finger-cursor-320.webp`, width: 320 },
        { src: `${DIR}/finger-cursor-480.webp`, width: 480 },
        { src: `${DIR}/finger-cursor-640.webp`, width: 640 },
      ],
      alt: "A hand-drawn pointing hand, at rest",
    },
    href: "/#finger-cursor",
    expand: CARD_NAMES.fingerCursor,
  },
  {
    key: "design-dispatch",
    title: "The Design Dispatch",
    picture: {
      sources: [
        { src: `${DIR}/design-dispatch-320.webp`, width: 320 },
        { src: `${DIR}/design-dispatch-480.webp`, width: 480 },
        { src: `${DIR}/design-dispatch-640.webp`, width: 640 },
      ],
      alt: "The front page of The Design Dispatch",
    },
    /* The edition itself, brought in from his JusPay-DesignAthon folder
       (Rahul, 4 November 2026). A whole page of its own with its own
       controls, so it opens in a new tab. */
    href: "/htmls/design-dispatch/index.html",
  },
  {
    key: "worklog",
    title: "Work log · OME-sim",
    picture: {
      sources: [
        { src: `${DIR}/worklog-320.webp`, width: 320 },
        { src: `${DIR}/worklog-480.webp`, width: 480 },
        { src: `${DIR}/worklog-640.webp`, width: 640 },
      ],
      alt: "The work log's overview, with demo data",
    },
    also: {
      title: "OME-sim",
      href: "https://ome.defitriangle.xyz",
      drawn: "OME-sim, my order matching engine: a buy of 3 at $172 and a sell of 4 at $171, matched",
    },
  },
  {
    key: "y-rahul-7-min",
    title: "Y Rahul · 7 Min",
    picture: {
      sources: [
        { src: `${DIR}/y-rahul-7-min-320.webp`, width: 320 },
        { src: `${DIR}/y-rahul-7-min.webp`, width: 456 },
      ],
      alt: "The Y7 mark of Y Rahul · 7 Min, on lined paper",
    },
    href: "https://www.youtube.com/@yrahul7min",
  },
  {
    key: "dot-wave",
    title: tried("dot-wave").title,
    /* The playground in its dark theme, with larger dots so they read at
       tile size (5 November 2026). The light capture was almost white, and
       its dots vanished on a phone. */
    picture: { sources: [{ src: `${DIR}/dot-wave-dark-480.webp`, width: 480 }], alt: "A field of blue and violet dots moving in waves on a dark background" },
    href: "/#dot-wave",
  },
];

/** The homepage is a selection; the full catalogue stays on /experiments. */
const HOME_EXPERIMENTS = ["mello", "bengaluru-metro", "design-dispatch"].map((key) => {
  const entry = EXPERIMENTS.find((item) => item.key === key);
  if (!entry) throw new Error(`Missing homepage experiment: ${key}`);
  return entry;
});

/** An outside link, or a standalone page under public/htmls with controls of
 *  its own: these open in a new tab, not in place of the home page. */
const opensNewTab = (href?: string) => !!href && (href.startsWith("http") || href.startsWith("/htmls/"));

/**
 * The extra pieces a tile's entrance draws over its picture (Rahul, 4 November
 * 2026; the motion is in the module). Hidden from screen readers, and shown
 * only while the entrance plays.
 */

/* The 3D room starts as a line drawing of itself, then fills with colour.
   The lines are the picture's own edges, traced and drawn pale blue on its
   navy (home-in-lines-lines.png in portfolio-originals). */
const ROOM_LINES = "/portfolio/Experiments/home-in-lines-lines-640.webp";

/* The Work log's bars, measured on worklog-480.webp (480 x 360): each of the
   nine weekly bars' slot, as % of the picture, and the three horizontal
   bars' rows. A strip in the panel's colour covers each and shrinks away, so
   the real bar grows into view. */
const WEEK_BAR_LEFTS = [52.1, 57.0, 61.9, 66.9, 71.7, 76.6, 81.5, 86.5, 91.4];
const PR_BAR_TOPS = [62.2, 65.4, 68.6];

function Entrance({ item }: { item: Experiment }) {
  if (item.key === "home-in-lines") {
    return (
      <span
        className={styles.lines}
        aria-hidden
        style={{ "--lines": `url("${ROOM_LINES}")` } as CSSProperties}
      />
    );
  }
  if (item.key === "design-dispatch" && item.picture) {
    /* The right half of the front page, folded over the left half, as a
       flap with two faces: the page itself, and the back of the sheet in
       the edition's paper. It unfolds about the centre crease. */
    const page = item.picture.sources[1]?.src ?? item.picture.sources[0].src;
    return (
      <span
        className={styles.flap}
        aria-hidden
        style={{ "--page": `url("${encodeURI(page)}")` } as CSSProperties}
      >
        <span className={styles.flapFront} />
        <span className={styles.flapBack} />
      </span>
    );
  }
  if (item.key === "worklog") {
    return (
      <span className={styles.bars} aria-hidden>
        {WEEK_BAR_LEFTS.map((left, n) => (
          <span
            key={`w${n}`}
            className={styles.weekBar}
            style={{ left: `${left}%`, "--n": n } as CSSProperties}
          />
        ))}
        {PR_BAR_TOPS.map((top, n) => (
          <span
            key={`p${n}`}
            className={styles.prBar}
            style={{ top: `${top}%`, "--n": n } as CSSProperties}
          />
        ))}
      </span>
    );
  }
  if (item.key === "y-rahul-7-min") {
    return <span className={styles.play} aria-hidden />;
  }
  return null;
}

/* OME-sim's tile: the match from the app's own demo, buy 3 at $172 against
   sell 4 at $171, at the engine. At rest it shows them matched; the
   entrance brings the two in from either side and flashes the engine green
   as they match. */
function OmeMatch() {
  return (
    <span className={styles.orders} aria-hidden>
      <span className={styles.buy}>
        BUY 3<span className={styles.price}> @ $172</span>
      </span>
      <span className={styles.engine}>OME</span>
      <span className={styles.sell}>
        SELL 4<span className={styles.price}> @ $171</span>
      </span>
    </span>
  );
}

/* The main channel's three newest videos, from the list /videos shows, so
   the tile follows that page. All three, and the four after them, are on
   @yamparalarahul (checked against YouTube, 4 November 2026). */
const CHANNEL_VIDEOS = indexVideos.filter((video) => video.youtubeId).slice(0, 3);

/* The main channel, drawn like the top of a channel page: his photo, name
   and handle, his line for the channel (Rahul's words, 4 November 2026), and
   the newest videos. The name is the tile's link to /videos and covers the
   whole card; each thumbnail sits above it and opens its own video there. */
function ChannelCard() {
  return (
    <div className={`${styles.card} ${styles.linked} ${styles.channel}`}>
      <div className={styles.channelHead}>
        <StaticImage
          sources={[{ src: "/headshot-128.webp", width: 128 }]}
          alt=""
          width={128}
          height={128}
          data-zoom="off"
          className={styles.channelPhoto}
        />
        <div className={styles.channelWho}>
          <Link href="/videos" className={styles.channelName}>
            Yamparala Rahul<span className="sr-only">: my videos</span>
          </Link>
          <span className={styles.channelHandle}>
            <span className={styles.ytMark} aria-hidden />
            @yamparalarahul
          </span>
        </div>
        <p className={styles.channelLine}>
          My main channel. Videos on what I am working on, what I am learning, and design and tech.
        </p>
      </div>
      <ul className={styles.thumbs}>
        {CHANNEL_VIDEOS.map((video, n) => (
          <li key={video.youtubeId} style={{ "--n": n } as CSSProperties}>
            <Link href={`/videos?v=${videoSlug(video)}`} className={styles.thumb}>
              <span className={styles.thumbFrame}>
                {/* YouTube's own 480 x 360 frame; the 16:9 box crops its
                    letterbox bars. */}
                <StaticImage
                  sources={[{ src: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`, width: 480 }]}
                  alt=""
                  width={480}
                  height={360}
                  data-zoom="off"
                />
                <span className={styles.thumbPlay} aria-hidden>
                  <Play size={16} weight="fill" />
                </span>
              </span>
              <span className={styles.thumbTitle}>{video.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CardBody({ item }: { item: Experiment }) {
  const external = opensNewTab(item.href);
  return (
    <>
      {item.picture ? (
        <span className={`${styles.box} ${styles.picture}`}>
          <StaticImage
            sources={item.picture.sources}
            alt={item.picture.alt}
            width={480}
            height={360}
            /* A third of the 60rem column, less the gaps, from 1024px; a
               third or a half of the window below. */
            sizes="(min-width: 1024px) 310px, (min-width: 640px) 31vw, 46vw"
            data-zoom="off"
          />
          <Entrance item={item} />
          {item.also ? (
            <a
              href={item.also.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.alsoStrip}
              aria-label={`${item.also.drawn} (opens in a new tab)`}
            >
              <OmeMatch />
            </a>
          ) : null}
        </span>
      ) : (
        <span className={styles.box} aria-hidden>
          {item.mark}
        </span>
      )}
      <span className={styles.title}>{item.title}</span>
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </>
  );
}

export default function LandingExperiments() {
  return (
    <RevealSection className={styles.section} aria-labelledby="experiments-heading">
      {/* A header of its own shape (Rahul, 4 November 2026): the name on the
          left, a link to /experiments on the right. With "What I shipped"
          moved under its panel, two centred headings sat one over the other
          and the two sections read as one. A line under the name ("Small
          things I am trying beside the main work") said what the row is, so
          nobody took these for shipped products; it came off on 19 November
          2026, when the name became "Playground", which says it (Rahul). */}
      <div className={styles.header}>
        <div>
          <h2 id="experiments-heading" className={styles.heading}>
            Playground
          </h2>
        </div>
        <Link href="/" className={styles.seeAll}>
          See all<span className="sr-only"> in the Playground</span>
        </Link>
      </div>
      {/* The AI card, the channel and the tiles each come in as they reach
          the screen (`data-reveal`, RevealSection.tsx), not with the header. */}
      <Link href="/md" className={styles.aiAgreement} data-reveal>
        <span className={styles.aiMark} aria-hidden title="Codex and Claude">
          <span className={styles.aiCodex} />
          <StaticImage sources={[{ src: "/logos/claude.svg", width: 24 }]} alt="" width={24} height={24} data-zoom="off" />
        </span>
        <span className={styles.aiCopy}>
          <span className={styles.aiTitle}>How I work with AI</span>
          <span className={styles.aiDescription}>My working agreement with AI agents.</span>
        </span>
        <ArrowUpRight size={18} className={styles.aiArrow} aria-hidden />
      </Link>
      <div className={styles.channelFeature} data-reveal><ChannelCard /></div>
      <ul className={`${styles.row} ${styles.shortStrip}`} aria-label="Selected experiments" data-reveal>
        {HOME_EXPERIMENTS.map((item, i) => (
          <li
            key={item.key}
            data-key={item.key}
            className={item.wide ? styles.wide : undefined}
            style={{ "--i": i } as CSSProperties}
          >
            {item.channel ? (
              <ChannelCard />
            ) : opensNewTab(item.href) ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.card} ${styles.linked}`}
              >
                <CardBody item={item} />
              </a>
            ) : item.href && item.expand ? (
              <ExpandingCard name={item.expand} tile>
                <Link
                  href={item.href}
                  transitionTypes={cardOpenTypes(item.expand)}
                  className={`${styles.card} ${styles.linked}`}
                >
                  <CardBody item={item} />
                </Link>
              </ExpandingCard>
            ) : item.href ? (
              <Link href={item.href} className={`${styles.card} ${styles.linked}`}>
                <CardBody item={item} />
              </Link>
            ) : (
              <div className={styles.card}>
                <CardBody item={item} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </RevealSection>
  );
}
