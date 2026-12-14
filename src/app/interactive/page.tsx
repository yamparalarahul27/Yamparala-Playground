import type { Metadata } from "next";
import { ViewTransition, type CSSProperties } from "react";
import Link from "next/link";
import { KeyReturn } from "@/components/icons/KeyReturn";
import { LinkedinLogo } from "@/components/icons/LinkedinLogo";
import { WhatsappLogo } from "@/components/icons/WhatsappLogo";
import { XLogo } from "@/components/icons/XLogo";
import { YoutubeLogo } from "@/components/icons/YoutubeLogo";
import StaticImage from "@/components/ui/StaticImage";
import EmailComposeMenu from "@/components/EmailComposeMenu";
import { rahulProfile } from "@/lib/rahul-index";
import { WHATSAPP_TARGET } from "@/lib/whatsapp-qr";
import PixelCursor from "@/components/pixel-cursor/PixelCursor";
import { DeskScroll, Dock, HeroIntro, InView, MatSettle, PeelCorner, ResizeHandles, SpecMarks, Wander, type DockSection } from "./CanvasParts";
import { allo, hand } from "./fonts";
import { MatPrint } from "./MatPrint";
import Clippy from "./Clippy";
import Reactions from "./Reactions";
import { AI_VIDEO, AiPalette, CredentialRow, RevealWords, PhotoFrame, VIDEO_DISKS } from "./Story";
import { FramedVideo } from "./FramedVideo";
import { VideoDesk } from "./VideoDesk";
import { PostcardForm } from "./Postcard";
import { RoleBadges } from "./Badges";
import styles from "./interactive.module.css";

/**
 * /interactive: the interactive version of the site, in progress.
 *
 * Rahul decided on 23 November 2026 that the site comes in two versions: the
 * minimal one at / ("Apple") and an interactive one ("Windows"). This page is
 * the base for the second. It rebuilds the structure and the interactions of
 * Bhumika's Framer portfolio (bhumikaai.framer.website, shared with Rahul for
 * this), with Rahul's own words, work and photos. None of her copy or images
 * are used. His own ideas go on top of this next.
 *
 * The page is a design canvas: a grid, a selection box round the name,
 * sticky notes, his team's faces as teammates' cursors, two labels that
 * wander like live cursors, and the visitor's cursor: a pixel character of
 * Rahul made from his photo, in two versions (PixelCursor, after the
 * personal-pixel-cursor skill; docs/patterns/personal-pixel-cursor.md), on
 * this page only. It replaced a dot and a "You" label. The rulers along the top and the
 * foot came off on 24 November 2026 (Rahul did not like them), and the top
 * is left empty. The work is a stack of folder cards that pile up as you
 * scroll. A dock along the bottom (after Atul Khola's site) jumps between
 * the sections and switches to the minimal version. It is the page's only
 * navigation: the top bar came off on 24 November 2026 (Rahul: keep the
 * dock, remove the top). Every moving part is in CanvasParts.tsx.
 *
 * Since 24 November 2026 it reads as one story as you scroll, with no
 * section titles (Rahul's order): his experience, with frames for photos
 * of his team and his previous team; leadership, with his team's faces; credibility, in a row
 * that scrolls sideways; how he works with AI; the work; a timeline of his
 * roles; his videos; Let's talk and Contact; and his socials last. The
 * story's data and parts are in Story.tsx. The old About block (bio,
 * polaroids, skill chips) came out the same day.
 *
 * Clippy, a paperclip in the corner (Clippy.tsx; Memo, a sticky note, until
 * 24 November 2026), opens Ask Rahul here, where
 * the site's floating Ask pill is off; it greets you in the empty thread.
 *
 * Copy marked PLACEHOLDER below is Rahul's facts in a draft wording; he has
 * not written it himself yet.
 *
 * One look, no Light or Dark (Rahul, 24 November 2026): the canvas is a
 * green cutting mat, after the one on Atul Khola's site, whatever the site
 * theme. Light and Dark stay on the minimal version. What is printed on the
 * mat (scales, angle guides, and six figures of past work as
 * Easter eggs) is in MatPrint.tsx. noindex and out of
 * sitemap.xml until it replaces or sits beside the home page.
 */
export const metadata: Metadata = {
  title: "Yamparala Rahul · Interactive",
  description: rahulProfile.headline,
  robots: { index: false, follow: false },
};

/** The dock's sections, top to bottom. Each id is on its section below. */
const DOCK: readonly DockSection[] = [
  { id: "top", label: "home" },
  { id: "about", label: "about" },
  { id: "work", label: "work" },
  { id: "contact", label: "contact" },
];

/** The same three products the home page leads with, in the same words
 *  (src/lib/project-showcase.ts). */
const WORK = [
  {
    key: "yamdrive",
    tone: "sun",
    status: "On the App Store",
    seal: "/portfolio/interactive/seals/seal-app-store.webp",
    name: "YamDrive",
    summary: "An iPhone and Android app to track rides and bike health on my Royal Enfield Hunter 350.",
    href: "/yamdrive",
    tags: ["iOS & Android", "Automotive"],
    image: {
      sources: [
        { src: "/portfolio/YamDrive/07-hunter-350-1080.webp", width: 1080 },
        { src: "/portfolio/YamDrive/07-hunter-350.webp", width: 2000 },
      ],
      width: 2000,
      height: 1500,
      alt: "My Hunter 350 at a highway stop, with YamDrive open on the phone in front of it.",
      file: "screens.png",
    },
    /* Four of the app's screens on the print, in place of the photo of the
       bike (Rahul, 25 November 2026: "here 3-4 images of mobile screens"). */
    screens: [
      "/portfolio/YamDrive/ios-01-home-180.webp",
      "/portfolio/YamDrive/ios-03-ride-180.webp",
      "/portfolio/YamDrive/ios-04-route-map-180.webp",
      "/portfolio/YamDrive/ios-02-fuel-180.webp",
    ],
  },
  {
    key: "agentux",
    tone: "ink",
    status: "Used in-house by 3 designers",
    seal: "/portfolio/interactive/seals/seal-in-house.webp",
    name: "AgentUX",
    summary: "Mobbin stops at the screenshot. I keep the labels and reasoning beside each screen, so I find them again.",
    href: "/agentux",
    tags: ["Safari extension", "iOS"],
    /* The catalogue itself, edge to edge, as Trade Lab's terminal is (Rahul,
       25 November 2026); it was on a MacBook. The home page shows it too. */
    image: {
      sources: [
        { src: "/portfolio/AgentUX/AgentUXTabFace-1080.webp", width: 1080 },
        { src: "/portfolio/AgentUX/AgentUXTabFace.webp", width: 2139 },
      ],
      width: 2139,
      height: 1230,
      alt: "The AgentUX catalogue: a grid of labelled product screens.",
      file: "catalogue.jpg",
    },
  },
  {
    key: "trade-lab",
    tone: "blue",
    status: "Experimental",
    seal: "/portfolio/interactive/seals/seal-experimental.webp",
    name: "Trade Lab",
    summary: "I pressure-test the patterns here, outside production, before they ship.",
    href: "/trade-lab",
    tags: ["Web", "Fintech"],
    image: {
      sources: [{ src: "/portfolio/Trade Lab/futures-terminal-1080.webp", width: 1080 }],
      width: 1080,
      height: 678,
      alt: "Trade Lab's futures terminal.",
      file: "terminal.jpg",
    },
  },
] as const;

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yamparalarahul/", Icon: LinkedinLogo },
  { label: "X", href: "https://x.com/yamparalarahul1", Icon: XLogo },
  { label: "YouTube", href: "https://www.youtube.com/@yamparalarahul", Icon: YoutubeLogo },
] as const;

/** One span per letter, so CSS can stagger them in. Screen readers get the
 *  word once, from the hidden copy. */
function Letters({ text, className }: { text: string; className?: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={className}>
        {Array.from(text).map((ch, i) => (
          <span key={i} className={styles.letter} style={{ "--i": i } as CSSProperties}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * The intro's switch, run before the first paint (Rahul, 24 November 2026).
 * It plays on every load of the page (Rahul, the same evening: "it will be
 * coming for every refresh"), unless motion is unwelcome or the address
 * points at a section. It marks <html data-intro>, which hides what the
 * intro brings in. If the page's script has not started the intro within 4
 * seconds (a slow connection), it gives up and shows the finished hero.
 */
const INTRO_SWITCH = `(function(){try{var d=document.documentElement;var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(calm||location.hash)return;d.setAttribute("data-intro","");d.setAttribute("data-intro-played","");setTimeout(function(){if(!d.hasAttribute("data-intro-running"))d.removeAttribute("data-intro")},4000)}catch(e){}})();`;

/** A Figma-style pointer, tip at the top-left of its box. */
/** A cursor arrow. It points up and to the left, or, with `toRight`, up and
 *  to the right: the shape itself is mirrored, not the element, so its
 *  shadow still falls down and to the right. */
function Pointer({ className, toRight = false }: { className?: string; toRight?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={toRight ? "M21 2.5 3 9.6l7.6 2.6 3.2 7.6L21 2.5Z" : "M3 2.5 21 9.6l-7.6 2.6-3.2 7.6L3 2.5Z"} />
    </svg>
  );
}

/** A steel paperclip, standing on its end: in from the inner leg, round
 *  the small top turn, down and round the bottom turn, up the outer leg and
 *  round the big top turn. A dark edge under a light core reads as wire. */
function Paperclip() {
  const wire = "M9 46V14a4 4 0 0 1 8 0v38a6 6 0 0 1-12 0V10a7 7 0 0 1 14 0v30";
  return (
    <svg className={styles.paperclip} viewBox="0 0 24 64" aria-hidden="true">
      <path className={styles.paperclipEdge} d={wire} />
      <path className={styles.paperclipCore} d={wire} />
    </svg>
  );
}

export default function InteractivePage() {
  return (
    <>
    {/* The paper peel (Rahul, 25 November 2026): when the lifted corner's
        link (PeelCorner) is followed, this marker leaves with the
        "paper-lift" type, which has React start a view transition;
        globals.css then peels the screen's picture away from the bottom-right
        corner like a sheet of paper, the minimal home underneath. On any
        other navigation it does nothing. */}
    <ViewTransition exit={{ "paper-lift": "paper-lift-cue", default: "none" }} default="none">
      <span className={styles.liftCue} aria-hidden="true" />
    </ViewTransition>
    {/* The pixel cursor of Rahul (24 November 2026), outside the page's own
        stack so it draws above the Ask panel too. Version 2, from his latest
        photo, at his pick. */}
    <PixelCursor version="v2" />
    <div className={`${styles.page} ${allo.variable} ${hand.variable}`}>
      {/* Decides, before the first paint, whether the hero's intro plays
          (HeroIntro in CanvasParts.tsx), so nothing it brings in flashes
          first. */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SWITCH }} />
      <main>
        {/* Green mats on a still wooden desk (Rahul, 24 November 2026,
            after pukha.world; seven of them since 25 November). The first
            carries the hero; as it scrolls away it shrinks back into the
            desk, and the next comes straight up behind it. The scroll drives
            the shrink (DeskScroll in CanvasParts.tsx). */}
        <div className={styles.matOne} data-mat-one="">
          <MatPrint />

        {/* ---------------------------------------------------------- Hero */}
        <section id="top" className={styles.hero} aria-labelledby="hero-name">
          {/* The live clock (his time in Bangalore) came off on 24 November
              2026 (Rahul). */}

          {/* The three lines under it came off on 24 November 2026 (Rahul:
              they "don't make sense"). */}
          <p className={styles.hello}>Hey there! I am..</p>

          <div className={styles.nameWrap}>
            {/* The sticky notes "Designing since 2020" and "A team of four"
                came off on 24 November 2026 (Rahul), to keep the name
                clean; the story below says both. */}
            <div className={styles.nameBox}>
              {/* Drag a corner to resize the box and the name with it. */}
              <ResizeHandles />
              {/* The rectangle the cursor drags out in the intro. */}
              <span className={styles.marquee} aria-hidden="true" />
              {/* His name in Allo, typed into the box in the intro (Rahul, 24
                  November 2026); the caret shows where the next letter
                  goes. */}
              <h1 id="hero-name" className={styles.name}>
                <span className="sr-only">Yamparala </span>
                <Letters text="RAHUL" />
              </h1>
              <span className={styles.caret} aria-hidden="true" />
            </div>
            {/* What the Product engineer reads when it checks the box. */}
            <SpecMarks />
          </div>

          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            <Letters text="Design lead at Equicomtech" />
          </p>

          {/* His companies came off the first screen on 24 November 2026
              (Rahul): the timeline lower down lists them all. */}

          {/* The Product designer cursor as it draws the box and writes the
              name in the intro; it hands over to the real one after. */}
          <span className={styles.introCursor} aria-hidden="true">
            <span className={styles.cursorTag} data-tone="rose" data-point="right">
              <Pointer className={styles.cursorArrow} toRight />
              <span className={styles.cursorLabel}>Product designer</span>
            </span>
          </span>

          {/* Two teammates' cursors on the canvas, as a design tool draws
              them: the arrow, with a name label under its tip. The Product
              designer made the name box; the Product engineer checks its
              specs once it is made and after each resize, and then the
              designer sets the name's weight for the new size. */}
          <Wander className={styles.wanderA} seed={1} ampX={40} ampY={24} tweaks>
            {/* Left of the name, so it points right, at the box (Rahul, 24
                November 2026). */}
            <span className={styles.cursorTag} data-tone="rose" data-point="right">
              <Pointer className={styles.cursorArrow} toRight />
              <span className={styles.cursorLabel}>Product designer</span>
            </span>
          </Wander>
          {/* By "fintech products" when it is not checking (Rahul, 24
              November 2026: it said "Bangalore" until then); it moves less up
              and down, so its label stays clear of the button below. */}
          <Wander className={styles.wanderB} seed={4} ampX={40} ampY={14} inspects>
            <span className={styles.cursorTag} data-tone="sun">
              <Pointer className={styles.cursorArrow} />
              <span className={styles.cursorLabel}>Product engineer</span>
            </span>
          </Wander>

          <h2 className={styles.headline}>
            I design{" "}
            <svg className={`${styles.inlineIcon} ${styles.spin}`} viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="13" fill="none" stroke="var(--leaf)" strokeWidth="3" />
              <circle cx="16" cy="16" r="7.5" fill="none" stroke="var(--leaf)" strokeWidth="3" />
              <circle cx="16" cy="16" r="2.6" fill="var(--leaf)" />
            </svg>{" "}
            and build
            <br />
            fintech products{" "}
            <svg className={`${styles.inlineIcon} ${styles.spinSlow}`} viewBox="0 0 32 32" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <ellipse key={i} cx="16" cy="7.5" rx="4" ry="6.5" fill="var(--rose)" transform={`rotate(${i * 45} 16 16)`} />
              ))}
              <circle cx="16" cy="16" r="4" fill="#fff" />
            </svg>
            .
          </h2>

          {/* The main call to action, a wide key on the mat (Rahul, 24
              November 2026): the same keycap as the socials, long like a
              space bar, with a return mark and where it goes. It sinks
              when pressed. */}
          <a href={WHATSAPP_TARGET} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            <span className={styles.ctaCap}>
              <span className={styles.ctaLabel}>Start a conversation</span>{" "}
              <span className={styles.ctaFoot}>
                <span className={styles.ctaVia}>
                  <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
                  via WhatsApp
                </span>
                <KeyReturn size={22} weight="bold" aria-hidden="true" className={styles.ctaReturn} />
              </span>
            </span>
          </a>
        </section>
        </div>

        {/* The rest of the page, on six more mats (Rahul, 25 November 2026),
            one for each part of the story, in his order: team and
            credibility, work, building with AI, the timeline, videos, and
            contact with the socials. Each is one screen, like the first, with
            its grid and scales printed on it and its content fitted to it
            (Rahul, 25 November 2026: "each section mat will be constant like
            Home"). Each lies on the desk with a strip of wood above it, and
            shrinks back into the desk as it scrolls away, as the first does
            (DeskScroll in CanvasParts.tsx). */}
        {/* ======================================== Mat 2: team and credibility */}
        <div className={styles.mat} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* ---------------------------------------------------- Experience */}
        <InView as="section" id="about" className={styles.about} threshold={0.1}>
          {/* PLACEHOLDER copy: his facts, draft wording. "6 years" is circled
              by a hand-drawn line that draws once the words are lit, when
              the mat comes to rest (Rahul, 24 November 2026: the wave that
              was here meant nothing). */}
          <p className={`${styles.storyText} ${styles.reveal}`}>
            <span className={`${styles.ring} ${styles.word}`} style={{ "--i": 0 } as CSSProperties}>
              6 years
              <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M24 30 C60 8, 150 4, 186 26 C206 40, 196 78, 150 90 C104 100, 30 96, 12 70 C-2 48, 18 22, 70 12" />
              </svg>
            </span>{" "}
            <RevealWords
              from={1}
              text="of designing products: Web3 dapps at Detrix, healthcare at Synclo, B2B SaaS at Entytle, Discord verification at Pubkey, and now a financial product at Equicomtech, where I lead design."
            />
          </p>
          <div className={styles.frames}>
            {/* Two photos of Rahul's current team (25 November 2026): a team
                lunch and a bowling outing, cropped and cleaned from his phone
                shots; the sources are not in the repo. */}
            <PhotoFrame
              caption="team lunch"
              tilt={-4}
              photo={{
                src: "/portfolio/interactive/team/team-lunch.webp",
                width: 840,
                height: 480,
                alt: "My team at a team lunch, a group photo outside the restaurant.",
              }}
            />
            <PhotoFrame
              caption="team bowling"
              tilt={3}
              photo={{
                src: "/portfolio/interactive/team/team-bowling.webp",
                width: 770,
                height: 440,
                alt: "My team out bowling, a group photo.",
              }}
            />
          </div>
        </InView>

        {/* The Leadership part (his three designers' faces, "I hired three
            designers. Now we are a team of four." and a polaroid of the
            four of them) came off on 24 November 2026 (Rahul). */}

        {/* --------------------------------------------------- Credibility */}
        <div className={styles.rowSection}>
          <CredentialRow />
        </div>
        </div>

        {/* ======================================== Mat 3: work */}
        {/* On a wide screen the folders settle into their row once the mat
            comes to rest (MatSettle). */}
        <div className={styles.mat} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* ---------------------------------------------------------- Work */}
        {/* The cursor holds a pointer stick here, presenting the work. */}
        <section id="work" className={styles.work} aria-labelledby="work-title" data-cursor-present="">
          <InView className={styles.workIntro}>
            {/* PLACEHOLDER copy, draft wording (25 November 2026): it was
                "explore my work!" over "Featured works" on two lines, with a
                scribbled underline and a note, "Three products I designed
                and built myself.", which Rahul took off. */}
            <p className={styles.workLabel}>designed and built by me</p>
            {/* Plain since 24 November 2026: the letters used to flicker on
                like a sign, which Rahul found too much. On one line. */}
            <h2 id="work-title" className={styles.workTitle}>
              Things I made
            </h2>
          </InView>

          <ol className={styles.stack} data-folders="">
            {WORK.map((project, i) => (
              <li key={project.key} className={styles.card} data-tone={project.tone} style={{ "--i": i } as CSSProperties}>
                <div className={styles.tab} aria-hidden="true">
                  {i > 0 ? <span className={styles.tabSlant} data-side="left" /> : null}
                  {/* The tab's label names the file, in his hand, with a band of
                      the project's colour (Rahul, 25 November 2026: "Project
                      01" said nothing). */}
                  <span className={styles.tabLabel}>
                    <span className={styles.tabSticker}>
                      <span className={styles.tabNum}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.tabName}>· {project.name}</span>
                    </span>
                  </span>
                  <span className={styles.tabSlant} data-side="right" />
                </div>
                {/* The papers inside: they rise above the front when the
                    folder opens. */}
                <span className={styles.cardPapers} aria-hidden="true" />
                <article className={styles.cardBody}>
                  <div className={styles.cardText}>
                    {/* The status, for screen readers: on screen it is the wax
                        seal on the print. */}
                    <p className="sr-only">{project.status}</p>
                    {/* The folder is the link: the title's link spans the
                        whole front, which opens a little on hover. The note
                        says so where there is no hover. */}
                    <h3 className={styles.cardTitle}>
                      <Link href={project.href} className={styles.cardOpen}>
                        <span className="sr-only">Open </span>
                        {project.name}
                      </Link>
                      <span className={styles.openNote} aria-hidden="true">
                        open the file
                        <svg viewBox="0 0 40 16">
                          <path d="M2 10c8-3 18-4 30-2M26 3l7 5-7 5" />
                        </svg>
                      </span>
                    </h3>
                    <p className={styles.cardSummary}>{project.summary}</p>
                    <ul className={styles.cardTags} aria-label="Tags">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  {/* The photo as a print, held to the folder with a paperclip,
                      its file name written under it in his hand (Rahul, 24
                      November 2026, from his kraft folder references). */}
                  <span className={styles.cardShot} aria-hidden="true">
                    <span className={styles.shotPhoto}>
                      {"screens" in project ? (
                        <span className={styles.shotScreens}>
                          {project.screens.map((screen) => (
                            <StaticImage
                              key={screen}
                              sources={[{ src: screen, width: 180 }]}
                              alt=""
                              width={180}
                              height={391}
                              sizes="80px"
                              data-zoom="off"
                            />
                          ))}
                        </span>
                      ) : (
                        <StaticImage
                          sources={project.image.sources}
                          alt={project.image.alt}
                          width={project.image.width}
                          height={project.image.height}
                          sizes="(min-width: 768px) 340px, 88vw"
                          data-zoom="off"
                        />
                      )}
                    </span>
                    <span className={styles.shotCaption}>{project.image.file}</span>
                    <Paperclip />
                    {/* The status as a wax seal pressed on the print's corner
                        (Rahul, 25 November 2026): the App Store for YamDrive,
                        his company's mark for AgentUX, used there in-house,
                        and candlesticks for Trade Lab. It was an ink stamp. */}
                    <StaticImage
                      sources={[{ src: project.seal, width: 200 }]}
                      alt=""
                      width={200}
                      height={200}
                      sizes="84px"
                      data-zoom="off"
                      className={styles.cardSeal}
                    />
                  </span>
                </article>
              </li>
            ))}
          </ol>
        </section>
        </div>

        {/* ======================================== Mat 4: building with AI */}
        <div className={styles.mat} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* ------------------------------------------------------------ AI */}
        <section className={styles.ai} aria-labelledby="ai-label">
          {/* His line (Rahul, 26 November 2026). */}
          <p id="ai-label" className={styles.handLabel}>
            AI makes it exist, I make it crafted
          </p>
          {/* The video as a painting, and the palette of the tools it was
              made with beside it, its edge under the frame (Rahul,
              26 November 2026). */}
          <div className={styles.aiScene}>
            {AI_VIDEO ? <FramedVideo id={AI_VIDEO.youtubeId} title={AI_VIDEO.title} year={AI_VIDEO.year} /> : null}
            <AiPalette />
          </div>
        </section>
        </div>

        {/* ======================================== Mat 5: timeline */}
        <div className={`${styles.mat} ${styles.matRoles}`} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* ------------------------------------------------------ Timeline */}
        {/* A badge for each role, newest first, hanging from the top of the
            mat in a row that scrolls sideways (25 November 2026). */}
        <RoleBadges />
        </div>

        {/* ======================================== Mat 6: videos */}
        <div className={styles.mat} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* -------------------------------------------------------- Videos */}
        <section className={styles.videos} aria-labelledby="videos-label">
          {/* PLACEHOLDER copy: a hand-written lead-in, draft wording. */}
          <p id="videos-label" className={styles.handLabel}>
            I also make videos
          </p>
          <VideoDesk disks={VIDEO_DISKS} />
        </section>
        </div>

        {/* ======================================== Mat 7: contact and socials */}
        <div className={styles.mat} data-mat="">
          <div className={styles.matSurface} data-mat-surface="">
            <MatPrint bare />
          </div>

        {/* ----------------------------------------------------- Let's talk */}
        <section id="contact" className={styles.talk} aria-labelledby="talk-title">
          {/* The paperclip, large, in place of Bhumika's blob: a click opens
              Ask. */}
          <Clippy variant="talk" />
          <div className={styles.talkText}>
            <h2 id="talk-title" className={styles.talkTitle}>
              Let&apos;s talk
            </h2>
            {/* PLACEHOLDER copy: his facts, draft wording. */}
            <p>
              I lead a design team of four and build what I design. Send me a postcard about a project, a role, or
              anything else.
            </p>
          </div>
        </section>

        {/* -------------------------------------------------------- Contact */}
        {/* A comment slip lying on an old mailed postcard (Rahul, 25 November
            2026: "a proper postcard like old days when people send mail",
            and the comment "like an invoice slip where you have option for
            stamping"). In view, Bhumika's swirl draws itself in on the
            postcard's stamp. */}
        <InView as="section" label="Contact" className={styles.contact} threshold={0.3}>
          {/* The slip: Rahul's note, printed, with the other ways to reach
              him and four rubber stamps. Press one, and it is stamped on the
              visitor's postcard behind, and goes with it (25 November 2026). */}
          <div className={styles.slip}>
            <figure className={styles.comment}>
              <figcaption className={styles.commentHead}>Message</figcaption>
              <div className={styles.commentRow}>
                <StaticImage
                  sources={[{ src: "/headshot-128.webp", width: 128 }]}
                  alt=""
                  width={32}
                  height={32}
                  sizes="32px"
                  data-zoom="off"
                  className={styles.commentFace}
                />
                <div>
                  <p className={styles.commentName}>Rahul</p>
                  {/* Mirrors hireProfile.openTo in src/lib/rahul-index.ts. */}
                  <p className={styles.commentText}>
                    Open to Senior Product Designer and Design Lead roles in fintech. Bangalore, or remote-friendly.
                  </p>
                  {/* Moved from the postcard, now the visitor's to write. */}
                  <p className={styles.slipOther}>
                    Or{" "}
                    <a href={WHATSAPP_TARGET} target="_blank" rel="noopener noreferrer" className={styles.slipLink}>
                      message me on WhatsApp
                    </a>
                    , or{" "}
                    <EmailComposeMenu
                      email={rahulProfile.email}
                      triggerClassName={styles.slipLink}
                      wrapperClassName={styles.postEmailWrap}
                      opens="up"
                    >
                      email me
                    </EmailComposeMenu>
                    .
                  </p>
                </div>
              </div>
              <p className={styles.slipHint}>Add a stamp to your card:</p>
              <Reactions />
            </figure>
          </div>

          {/* The postcard, written by the visitor to Rahul (PostcardForm,
              25 November 2026): the message on the left, their name, email
              and PIN on the right, and POST IT. The postcard lies straight: a turned parent would
              hold the email menu's phone sheet (position: fixed) inside. */}
          <PostcardForm />
        </InView>

        {/* ------------------------------------------------------- Socials */}
        {/* Keycaps (Rahul, 24 November 2026: "let's make them as buttons,
            keyboard buttons"): each link a key that presses down. */}
        <nav className={styles.keys} aria-label="Elsewhere">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={styles.key}>
              <span className={styles.keyCap}>
                <Icon size={22} weight="fill" aria-hidden="true" />
                <span className={styles.keyLegend}>{label}</span>
              </span>
            </a>
          ))}
        </nav>
        </div>
      </main>
      <DeskScroll />
      <MatSettle />
      <HeroIntro />
      <Dock sections={DOCK} />
      <PeelCorner />
      <Clippy />
    </div>
    </>
  );
}
