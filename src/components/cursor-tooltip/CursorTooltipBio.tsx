"use client";

import Link from "next/link";
import type { WorkAtlasImage } from "@/lib/work-atlas";
import { createPortal } from "react-dom";
import {
  Fragment,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowRight } from "@/components/icons/ArrowRight";
import LocationIntro from "../landing/LocationIntro";
import BangaloreChip from "../landing/BangaloreChip";
import intro from "../landing/LandingIntro.module.css";
import { INTRO, at } from "../../lib/landing-intro";
import StaticImage from "../ui/StaticImage";
import styles from "./CursorTooltipBio.module.css";
import { useStampFold } from "./useStampFold";

// Proof, not definitions: each keyword surfaces concrete evidence on hover.
// A fintech hiring manager doesn't need "Web3" defined — they want the receipts.
const KEYWORD_PROOF: Record<string, string> = {
  Pubkey: "Revamped Discord verification UI on Solana",
  IslandDAO: "Solana builder community",
  "SuperTeam India": "Wins across design, research, feedback, and writing",
  Google: "UX Design Certificate",
  IBM: "Enterprise Design Thinking certificate",
  "Greed Academy": "Greed Academy graduate",
};


type ExperienceStamp = {
  company: string;
  Logo: ComponentType;
  years: string;
  count: string;
  current?: boolean;
  /** The arc, in the hand. */
  heading: string;
  /** The details' first line, with the sector. */
  role: string;
  sector: string;
  /** The metrics: in the details a hovered stamp widens to show, in the page
   *  as hidden text for search and LLMs, and on the stamp's face on a touch
   *  screen. */
  proof: string;
  /** The fold's left page, under the cover: what Rahul did there, in two
   *  short lines from the CV (cv-data.ts). Empty where nothing is recorded. */
  did: string[];
  /** The fold's right page: one number, or two, with its label, from the
   *  stamp's own metrics. */
  stats: { value: string; label: string }[];
  /** A short line under the number. */
  note?: string;
  /** The case study, where the work has one. */
  href?: string;
  /** The fold's colours; see `.stampWrap[data-tone]` in the CSS. */
  tone: "equicom" | "entytle" | "synclo" | "safegold";
};

/** What the bottom sheet shows on a touch screen: a bio keyword's proof, or
 *  a career stamp's details (by its index in EXPERIENCE_STAMPS). */
type SheetContent = { kind: "keyword"; keyword: string; proof: string } | { kind: "stamp"; stamp: number };

/**
 * A stamp's details, in the bottom sheet a tap opens on a touch screen
 * (Rahul, 5 November 2026). It holds what the fold shows with a mouse: the
 * company in its real colours, the years, the role and sector, what Rahul
 * did there, the number, and the case study where there is one, as a button.
 */
function StampDetails({ stamp, previews }: { stamp: ExperienceStamp; previews: readonly WorkAtlasImage[] }) {
  const { Logo } = stamp;
  return (
    <div data-tone={stamp.tone} data-visual={previews.length ? "" : undefined} className={`${styles.sheetStamp} ${styles.sheetCompanyGrid}`}>
      <div className={styles.sheetIdentity}>
        <span className={styles.sheetLogo}><Logo /></span>
        <p className="text-[13px] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">{stamp.years}</span> · {stamp.count}
          {stamp.current ? <span className="text-[var(--accent)]"> · Current</span> : null}
        </p>
        <p className="text-base font-semibold text-[var(--text-primary)]">
          {stamp.role} <span className="font-normal text-[var(--text-secondary)]">· {stamp.sector}</span>
        </p>
        {previews.length && stamp.did[0] ? <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{stamp.did[0]}</p> : null}
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {stamp.stats.map((stat) => (
            <p key={stat.label} className="flex flex-col gap-1">
              <span className={styles.sheetValue}>{stat.value}</span>
              <span className="text-[13px] text-[var(--text-secondary)]">{stat.label}</span>
            </p>
          ))}
        </div>
        {stamp.note ? <p className="text-[13px] text-[var(--text-secondary)]">{stamp.note}</p> : null}
        {stamp.href ? (
          <Link href={stamp.href} className={styles.sheetStudyLink}>
            {stamp.current ? "View protected work" : "Read the case study"}
            <ArrowRight size={14} weight="bold" aria-hidden />
          </Link>
        ) : null}
      </div>
      {previews.length ? (
        <div className={styles.sheetGallery} aria-label={`${stamp.company} selected work`}>
          {previews.map((image) => {
            const [width, height] = (image.ratio ?? "16 / 10").split("/").map(Number);
            return (
              <Link key={image.src} href={stamp.href ?? "/case-studies"} aria-label={`View ${image.label} in the ${stamp.company} case study`} className={styles.sheetPreview}>
                <figure>
                  <div className={styles.sheetPreviewImage}>
                    <StaticImage sources={[{ src: image.src, width }]} width={width} height={height} alt={image.alt} />
                  </div>
                  <figcaption>{image.label}</figcaption>
                </figure>
              </Link>
            );
          })}
        </div>
      ) : stamp.did.length ? (
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {stamp.did.map((line) => <li key={line}>{line}</li>)}
        </ul>
      ) : null}
    </div>
  );
}

function EquicomtechLogo() {
  return <span className={`${styles.companyLogo} ${styles.equicomtechLogo}`} />;
}

function EntytleLogo() {
  return <span className={`${styles.companyLogo} ${styles.entytleLogo}`} />;
}

function SyncloLogo() {
  return <span className={`${styles.companyLogo} ${styles.syncloLogo}`} />;
}

/* The internships were at several companies; SafeGold is the one still
   running, so its mark stands for them (Rahul, 3 November 2026). Its own
   tile, gold and white on green, made into a one-ink mask with the mark and
   the wordmark side by side, like the other three. */
function SafeGoldLogo() {
  return <span className={`${styles.companyLogo} ${styles.safegoldLogo}`} />;
}

// The "stamp" cards, in a row under the bio's first paragraph. Until 3 November 2026 they
// opened only on a hover or a tap on "6 years"; Rahul brought them out onto the
// page, where a recruiter sees the career without looking for it, and cut the
// bio's line about Equicomtech's NDA work, which the first stamp already says.
// The same day the year moved to the top of each stamp, present first, and the
// internships, a footnote under the set until then, got a fourth stamp.
// Option B grouping: current Equicomtech ← Entytle ← Detrix/Synclo (one company,
// web3→healthcare pivot) ← the internships; the 1-month Pubkey contract is
// folded out. Ordered newest → oldest so the CURRENT role is seen first,
// on the left, and z-stacked on top — the strongest signal.
// `count` is the tenure; the lean is derived from position in the render.
// NOTE: durations are approximate — confirm exact tenures with Rahul.
//
// On 4 November 2026 Rahul restructured each stamp to read in order: the
// company, its years (range, then length), then the arc. The role, sector and
// metrics moved off the stamp into a note on hover, and the ranges now run
// oldest year first. Entytle reads 4 products, as its case study and the CV
// say; the stamp said 3 until then.
// Later that day they moved inside the stamp, and the stamp became a fold:
// on hover its cover opens like the iPhone Duo, onto what he did there and
// one number (useStampFold.ts; the experiment is /htmls/stamp-fold.html).
const EXPERIENCE_STAMPS: ExperienceStamp[] = [
  {
    company: "Equicomtech",
    Logo: EquicomtechLogo,
    years: "2025 – Now",
    count: "1 yr",
    current: true,
    heading: "Leadership arc",
    role: "Design Lead",
    /* "Fintech", not the asset class: Rahul's employer work is described as
       a financial product (company policy, 23 October 2026). */
    sector: "Fintech",
    proof: "Built the design team, 0 to 4 · product under NDA",
    did: ["Hired 3 designers from about 1,800 applications", "Built and run the design system"],
    stats: [{ value: "0 → 4", label: "design team" }],
    note: "Product under NDA",
    href: "/equicom",
    tone: "equicom",
  },
  {
    company: "Entytle",
    Logo: EntytleLogo,
    years: "2022 – 2024",
    count: "2 yrs",
    heading: "Productivity arc",
    role: "UX Designer",
    sector: "B2B SaaS",
    proof: "Sole designer across four products and a dashboard",
    did: ["Sole designer on desktop and mobile", "Health Check: inspections on a phone in the field"],
    stats: [{ value: "4", label: "products and a dashboard" }],
    href: "/entytle",
    tone: "entytle",
  },
  {
    company: "Detrix / Synclo",
    Logo: SyncloLogo,
    years: "2020 – 2022",
    count: "2 yrs",
    heading: "Grinding arc",
    role: "UI/UX Designer",
    sector: "Web3 · Healthcare",
    proof: "4 OPD products · adopted by 3 hospitals",
    did: ["A cross-chain wallet and an NFT platform", "Then healthcare: QMS for predictive diagnosis"],
    stats: [{ value: "3", label: "hospitals adopted its 4 OPD products" }],
    href: "/synclo",
    tone: "synclo",
  },
  {
    company: "SafeGold and other internships",
    Logo: SafeGoldLogo,
    years: "2019 – 2020",
    count: "1 yr",
    heading: "Learning arc",
    role: "Internships",
    sector: "Graphic · Web",
    proof: "12+ commercial websites · 40+ graphics",
    /* Nothing recorded yet on what he did there (4 November 2026); the
       numbers carry it until Rahul gives the lines. */
    did: [],
    stats: [
      { value: "12+", label: "commercial websites" },
      { value: "40+", label: "graphics" },
    ],
    tone: "safegold",
  },
];

// Mirrors the original per-paragraph highlight lists so highlighting stays
// faithful (e.g. "Equicomtech" is only emphasised in the first paragraph).
const HIGHLIGHTS_PER_PARAGRAPH: readonly (readonly string[])[] = [
  ["Bangalore", "6 years"],
  ["Pubkey", "Solana", "IslandDAO", "SuperTeam India", "Greed Academy", "Google", "IBM"],
];

const highlightClassName =
  "font-semibold text-[var(--text-primary)] underline decoration-[var(--accent)] decoration-1 underline-offset-4 cursor-default whitespace-nowrap";

// Solana has no separate proof tooltip; its logo marks the keyword.
const plainKeywordClassName = "font-semibold text-[var(--text-primary)] whitespace-nowrap";

/* A keyword with a logo has no underline: the logo already marks it, and the
   two together read as one thing too many (Rahul, 3 November 2026). Its hover
   works as before. */
const logoKeywordClassName = "font-semibold text-[var(--text-primary)] cursor-default whitespace-nowrap";

/* Each organisation's own mark, small before its name (3 November 2026, at
   Rahul's ask). Files in public/logos: Pubkey's, Solana's gradient
   logomark from its brand page, IslandDAO's palm (dark ink for Light, mint
   for Dark, as islanddao.org serves them), Superteam India's chapter mark
   from superteam.fun, and for Google and IBM the certificate badges the CV
   shows, at 64px. */
/* `large` for the marks with fine detail inside them, the two badges and
   Superteam India's tile with its flag, which read as specks at the text's
   own size (Rahul, 3 November 2026). */
const KEYWORD_LOGOS: Record<string, { src: string; night?: string; large?: boolean }> = {
  Pubkey: { src: "/logos/Pubkey.svg" },
  Solana: { src: "/logos/Solana.svg" },
  IslandDAO: { src: "/logos/islanddao-dark.webp", night: "/logos/islanddao-light.webp" },
  "SuperTeam India": { src: "/logos/superteam-india.webp", large: true },
  "Greed Academy": { src: "/logos/greed-academy.webp" },
  Google: { src: "/logos/googleuxdesign-64.webp", large: true },
  IBM: { src: "/logos/ibm-64.webp", large: true },
};

/* The certificate itself, above the words, in the hover for Google and IBM
   (Rahul, 3 November 2026): the badges the CV shows, full size, drawn at
   96px tall. */
const KEYWORD_CERTIFICATES: Record<string, { src: string; natural: number; width: number; height: number }> = {
  Google: { src: "/logos/googleuxdesign.webp", natural: 525, width: 96, height: 96 },
  IBM: { src: "/logos/ibm.webp", natural: 468, width: 88, height: 96 },
};

function CertificateBadge({ keyword, className = "" }: { keyword: string; className?: string }) {
  const cert = KEYWORD_CERTIFICATES[keyword];
  if (!cert) return null;
  return (
    <StaticImage
      sources={[{ src: cert.src, width: cert.natural }]}
      alt=""
      width={cert.width}
      height={cert.height}
      data-zoom="off"
      style={{ width: cert.width, height: cert.height }}
      className={`block object-contain ${className}`}
    />
  );
}

/* Superteam Earn's own three numbers, from the profile snapshot on
   /superteam (1 October 2026), as a small card in the hover for Superteam
   India, the way Google and IBM show their certificates (Rahul, 4 November
   2026). Update them with that snapshot. */
const SUPERTEAM_STATS = [
  { value: "$2,630", label: "Earned" },
  { value: "11", label: "Won" },
  { value: "48", label: "Submissions" },
] as const;

/* `bare` inside the bubble, which is a card already. */
function SuperteamCard({ bare = false, className = "" }: { bare?: boolean; className?: string }) {
  return (
    <span className={`${styles.statsCard} ${bare ? styles.statsCardBare : ""} ${className}`}>
      <span className={styles.statsHead}>
        <StaticImage
          sources={[{ src: "/logos/superteam-india.webp", width: 64 }]}
          alt=""
          width={16}
          height={16}
          data-zoom="off"
        />
        Superteam Earn
      </span>
      <span className={styles.statsRow}>
        {SUPERTEAM_STATS.map((stat) => (
          <span key={stat.label} className={styles.stat}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

/* The picture above a keyword's words, where it has one: a certificate, or
   Superteam's numbers. */
function KeywordVisual({ keyword, bare, className }: { keyword: string; bare?: boolean; className?: string }) {
  if (keyword === "SuperTeam India") return <SuperteamCard bare={bare} className={className} />;
  return <CertificateBadge keyword={keyword} className={className} />;
}

const hasKeywordVisual = (keyword: string) => keyword === "SuperTeam India" || keyword in KEYWORD_CERTIFICATES;

/* What a keyword's bubble holds: its picture, where it has one, over its
   proof. */
function keywordContent(keyword: string, proof: string): ReactNode {
  if (!hasKeywordVisual(keyword)) return renderProof(proof);
  return (
    <span className="flex flex-col items-center gap-1.5 py-1">
      <KeywordVisual keyword={keyword} bare />
      {renderProof(proof)}
    </span>
  );
}

/* `delay`, where given, makes the mark grow in from its centre at that time
   in the landing's entrance (landing-intro.ts): the bio's words come first
   and its logos after them. */
function KeywordLogo({ name, delay }: { name: string; delay?: number }) {
  const logo = KEYWORD_LOGOS[name];
  if (!logo) return null;
  const mark = (src: string, className = "") => (
    <StaticImage
      sources={[{ src, width: 64 }]}
      alt=""
      width={16}
      height={16}
      loading="lazy"
      data-zoom="off"
      className={`${styles.keywordLogo} ${logo.large ? styles.keywordLogoLarge : ""} ${delay !== undefined ? intro.pop : ""} ${className}`}
      style={delay !== undefined ? at(delay) : undefined}
    />
  );
  return logo.night ? (
    <>
      {mark(logo.src, styles.logoDay)}
      {mark(logo.night, styles.logoNight)}
    </>
  ) : (
    mark(logo.src)
  );
}

// Career-chain proofs are authored with "→" separators in the data above.
// Render swaps those text arrows for a real Phosphor icon so the tooltip uses
// an icon, not a glyph; non-chain proofs render as plain text unchanged.
function renderProof(text: string): ReactNode {
  if (!text.includes("→")) return text;
  return (
    <span className="inline-flex items-center gap-1.5">
      {text.split("→").map((segment, i) => (
        <span key={`${segment}-${i}`} className="inline-flex items-center gap-1.5">
          {i > 0 && (
            <ArrowRight size={12} weight="bold" aria-hidden className="shrink-0 text-[var(--accent)]" />
          )}
          {segment.trim()}
        </span>
      ))}
    </span>
  );
}

/* The card under a keyword (Rahul, 4 November 2026): centred on the word,
   10px below it, with a notch that points up at the word's middle. It flips
   above the word when the window has no room below. Clamped to the window,
   so the notch is placed from the word, not from the card. It replaced a
   note in the right margin with a curved line to the word, and a bubble that
   followed the cursor. */
function anchoredPlacement(rect: DOMRect, dims: { w: number; h: number }) {
  const MARGIN = 8;
  const GAP = 10;
  const NOTCH_INSET = 14;
  const centred = rect.left + rect.width / 2 - dims.w / 2;
  const x = Math.max(MARGIN, Math.min(centred, window.innerWidth - dims.w - MARGIN));
  const below = rect.bottom + GAP;
  const side: "below" | "above" = below + dims.h <= window.innerHeight - MARGIN ? "below" : "above";
  const y = side === "below" ? below : rect.top - dims.h - GAP;
  const notchX = Math.max(NOTCH_INSET, Math.min(rect.left + rect.width / 2 - x, dims.w - NOTCH_INSET));
  return { transform: `translate3d(${x}px, ${y}px, 0)`, notchX, side };
}

type Active = { content: ReactNode; label: string; rect: DOMRect } | null;
export default function CursorTooltipBio({ paragraphs, workPreviews, afterIntro, hideIntro = false }: {
  paragraphs: readonly string[];
  workPreviews: Record<string, readonly WorkAtlasImage[]>;
  afterIntro?: ReactNode;
  hideIntro?: boolean;
}) {
  const [active, setActive] = useState<Active>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  /* Pointer type decides hover versus tap. The card itself is the same on
     every screen. */
  const [coarse, setCoarse] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const hideTimer = useRef<number | null>(null);
  const stampRowRef = useRef<HTMLDivElement>(null);
  const fold = useStampFold(EXPERIENCE_STAMPS.length);

  /* On a touch screen a tap opens a bottom sheet, not the card (Rahul, 4
     November 2026): the card sat under the thumb and over the next lines,
     and the certificate and the numbers were small at that size. The sheet
     is the one the resume modal and the email menu use (`.email-sheet` in
     globals.css), so it opens and closes the same way. */
  const [sheet, setSheet] = useState<SheetContent | null>(null);
  const [sheetClosing, setSheetClosing] = useState(false);
  const sheetTimer = useRef<number | null>(null);
  const sheetPanelRef = useRef<HTMLDivElement>(null);
  /* Swipe down to close (Rahul, 4 November 2026): the grabber promises it,
     so the sheet has no visible close button. The drag moves a wrapper round
     `.email-sheet`, because that sheet's own slide-in keeps its transform
     once it ends and would override a drag set on the sheet itself. */
  const sheetDragRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; dy: number; t: number; v: number; active: boolean } | null>(null);

  const visible = active !== null;

  useEffect(() => {
    const cp = window.matchMedia("(pointer: coarse)");
    const sync = () => setCoarse(cp.matches);
    sync();
    cp.addEventListener("change", sync);
    return () => cp.removeEventListener("change", sync);
  }, []);

  /* Under 640px the stamps are the phone's small, straight row (the CSS),
     and they act as on a phone whatever the pointer: no hover fold, and a
     click opens the details sheet. With a mouse in a narrow window the fold
     still opened, on stamps not drawn for it (Rahul, 5 November 2026). */
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const stampSheet = coarse || narrow;

  // Measure the new content and morph the box to fit it.
  useLayoutEffect(() => {
    if (!active || !innerRef.current) return;
    setDims({ w: innerRef.current.offsetWidth, h: innerRef.current.offsetHeight });
  }, [active]);

  /* With a mouse, fetch the two certificates once the page has settled, so
     the first hover on Google or IBM shows its badge at once. */
  useEffect(() => {
    if (coarse) return;
    const timer = window.setTimeout(() => {
      Object.values(KEYWORD_CERTIFICATES).forEach((cert) => {
        new Image().src = cert.src;
      });
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [coarse]);

  useEffect(() => {
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
      if (sheetTimer.current) clearTimeout(sheetTimer.current);
    };
  }, []);

  const showKeyword = (keyword: string, proof: string, target: HTMLElement) => {
    if (coarse) return;
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    setActive({ content: keywordContent(keyword, proof), label: proof, rect: target.getBoundingClientRect() });
  };

  // Short grace period so moving between adjacent keywords morphs directly
  // instead of collapsing to zero and growing back.
  const hideKeyword = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setActive(null), 90);
  };

  const openSheet = (next: SheetContent) => {
    if (sheetTimer.current !== null) {
      clearTimeout(sheetTimer.current);
      sheetTimer.current = null;
    }
    setSheetClosing(false);
    setSheet(next);
  };

  /* Play the sheet's exit, then unmount it: the same 280ms the resume modal
     waits for `.email-sheet[data-closing]`. Reduced motion skips the wait,
     since the CSS exit is suppressed there too. */
  const closeSheet = () => {
    if (sheetTimer.current !== null) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSheetClosing(true);
    sheetTimer.current = window.setTimeout(
      () => {
        sheetTimer.current = null;
        setSheet(null);
        setSheetClosing(false);
      },
      instant ? 0 : 280,
    );
  };

  // While the sheet is open: Escape closes it, the page under it does not
  // scroll, and focus moves into the sheet, so a screen reader starts there.
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSheet();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetPanelRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [sheet]);

  // A press outside a trigger and the card, or a scroll, closes the open
  // card, since the anchored rect would otherwise go stale.
  useEffect(() => {
    if (!active) return;
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("[data-tooltip-trigger]")) return; // let the tap's toggle handle it
      if (boxRef.current?.contains(t)) return;
      setActive(null);
    };
    const onScroll = () => setActive(null);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, [active]);


  /* `popLogos`: the paragraph's logos grow in one after another, after its
     words (the bio, in the landing's entrance). */
  const renderParagraph = (text: string, highlights: readonly string[], popLogos = false) => {
    if (highlights.length === 0) return text;

    const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
    let logoTurn = 0;
    const logoDelay = (name: string) =>
      popLogos && KEYWORD_LOGOS[name] ? INTRO.logos + logoTurn++ * INTRO.logoStep : undefined;

    return parts.map((rawPart, index) => {
      /* Reveal the comma with the city while retaining its final inline space. */
      const part =
        parts[index - 1] === "Bangalore" && rawPart.startsWith(", ") ? rawPart.slice(2)
          : parts[index + 1] === "Greed Academy" && rawPart.endsWith(" a ") ? rawPart.slice(0, -2)
          : rawPart;
      // "6 years" is special — it opens the career stamps instead of the
      // cursor-following text tooltip the other keywords use.
      // "6 years" has no proof of its own: the stamps under the bio are its
      // proof. Hovering it lifts them a little, so the words point at them.
      if (part === "6 years") {
        return (
          <span
            key={`${part}-${index}`}
            className={highlightClassName}
            data-highlight
            onPointerEnter={() => stampRowRef.current?.setAttribute("data-pointing", "")}
            onPointerLeave={() => stampRowRef.current?.removeAttribute("data-pointing")}
          >
            {part}
          </span>
        );
      }

      // Solana: gradient treatment only, no proof tooltip.
      // The city: Vidhana Soudha and the word, and a click drops blossoms.
      // Reveal it on its turn without moving the surrounding words.
      if (part === "Bangalore") {
        const comma = parts[index + 1]?.startsWith(", ") ? ",\u00A0" : "";
        return (
          <span key={`${part}-${index}`} className={intro.cityReveal} style={at(INTRO.city)}>
            <BangaloreChip inline />
            {comma}
          </span>
        );
      }

      // Names with a logo and no proof of their own: no hover.
      if (part === "Solana") {
        return (
          <span key={`${part}-${index}`} className="whitespace-nowrap" translate="no">
          <KeywordLogo name={part} delay={logoDelay(part)} />
            <span className={plainKeywordClassName} data-highlight>
              {part}
            </span>
          </span>
        );
      }

      // The logo and the word stay on one line together, and either one opens
      // the tooltip: the hover is on the pair, not the word alone (Rahul, 3
      // November 2026).
      return highlights.includes(part) ? (
        <span
          key={`${part}-${index}`}
          className="whitespace-nowrap"
          data-tooltip-trigger
          onPointerEnter={(e) => {
            if (!coarse) showKeyword(part, KEYWORD_PROOF[part] ?? part, e.currentTarget);
          }}
          onPointerLeave={() => {
            if (!coarse) hideKeyword();
          }}
          onClick={() => {
            if (coarse || narrow) openSheet({ kind: "keyword", keyword: part, proof: KEYWORD_PROOF[part] ?? part });
          }}
        >
          {part === "Greed Academy" && parts[index - 1]?.endsWith(" a ") ? "a\u00a0" : null}
          <KeywordLogo name={part} delay={logoDelay(part)} />
          <span
            className={KEYWORD_LOGOS[part] ? logoKeywordClassName : highlightClassName}
            data-highlight
          >
            {part}
          </span>
        </span>
      ) : part ? (
        <span key={`${part}-${index}`} data-bio-copy>
          {part}
        </span>
      ) : null;
    });
  };

  /* The last bubble shown, kept while it fades out, so it fades where it
     was, with its words. Until 4 November 2026 the anchored position and the
     words went with `active` the moment it cleared, and in a narrow window
     the fading bubble slid to the window's top-left corner (Rahul). */
  const [lastActive, setLastActive] = useState<Active>(null);
  // React's pattern for a value from an earlier render: set during render,
  // guarded, rather than in an effect that renders twice.
  if (active && active !== lastActive) setLastActive(active);
  const bubble = active ?? lastActive;

  const placement = bubble ? anchoredPlacement(bubble.rect, dims) : undefined;

  const experienceCards = (
    /* my-4: more room above and below the row than the column's own gap
       (Rahul, 4 November 2026). */
    <div
      className="my-4 w-full max-w-3xl"
    >
      <div ref={stampRowRef} className={styles.experienceStack} style={{ "--stamp-count": EXPERIENCE_STAMPS.length } as CSSProperties}>
        {EXPERIENCE_STAMPS.map((stamp, i) => {
          const { Logo } = stamp;
          /* The two left stamps open to the right and the two right stamps
             to the left, so every fold opens toward the middle of the row. */
          const side = i < EXPERIENCE_STAMPS.length / 2 ? "right" : "left";
          const bodyClassName = `${styles.stampBody} block text-center no-underline ${
            stamp.href
              ? "active:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)]"
              : "cursor-default"
          }`;
          /* A fan, evenly from -3deg on the first stamp to 3deg on the last. */
          const tilt = -3 + (6 * i) / (EXPERIENCE_STAMPS.length - 1);
          const cardStyle = {
            "--card-depth": EXPERIENCE_STAMPS.length - i,
            "--card-tilt": `${tilt.toFixed(2)}deg`,
          } as CSSProperties;
          const cta = stamp.href ? (
            <span className={styles.stampCta}>
              Read the case study
              <ArrowRight size={11} weight="bold" aria-hidden />
            </span>
          ) : null;

          /* Each stamp is folded in two, like the iPhone Duo shut (Rahul, 4
             November 2026; tuned in /htmls/stamp-fold.html). The cover is the
             stamp face: company, years, arc. On hover it lifts at its free
             edge and lays down on the other side of the hinge. Under it is the
             left page, what he did there; on its inside is the right page, the
             number. Both inside pages are in the company's colours from the
             start. On a touch screen, which has no hover, the fold stays shut
             and the metrics show on the cover. */
          const body = (
            <>
              <span className={`${styles.stampPage} ${styles.stampInside}`} aria-hidden>
                <span className={styles.logoSlot}>
                  <Logo />
                </span>
                <span className={styles.insideRole}>{stamp.role}</span>
                <span className={styles.insideSector}>{stamp.sector}</span>
                {stamp.did.length ? (
                  <span className={styles.insideDid}>
                    {stamp.did.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                ) : null}
                <span className={styles.foldCast} />
              </span>
              <span className={styles.stampLeaf}>
                <span className={`${styles.stampPage} ${styles.leafSide} ${styles.stampCover}`}>
                  <span className={styles.logoSlot} aria-hidden>
                    <Logo />
                  </span>
                  <span className="mt-2 flex flex-col items-center gap-0.5">
                    <span className="text-lg font-bold tracking-normal text-[var(--text-primary)]">
                      {stamp.years}
                    </span>
                    <span className={`${styles.stampCount} font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]`}>
                      {stamp.count}
                      {stamp.current ? <span className="text-[var(--accent)]"> · Current</span> : null}
                    </span>
                  </span>
                  <span className={`${styles.stampHeading} mt-3`}>{stamp.heading}</span>
                  {/* The metrics as text in the page, for search and LLMs;
                      seen only on a touch screen. */}
                  <span
                    className={`${styles.experienceProof} mx-auto mt-2 max-w-[12rem] text-balance text-[11px] leading-[1.45] text-[var(--text-secondary)]`}
                  >
                    {stamp.proof}
                  </span>
                  {cta}
                  <span className={styles.foldShade} />
                </span>
                <span
                  className={`${styles.stampPage} ${styles.leafSide} ${styles.stampNumbers}`}
                  aria-hidden
                >
                  <span className={styles.foldShade} />
                  <span className={styles.numbersYears}>{stamp.years}</span>
                  {stamp.stats.map((stat) => (
                    <span key={stat.label} className={styles.numbersStat}>
                      <span className={styles.numbersValue}>{stat.value}</span>
                      <span className={styles.numbersLabel}>{stat.label}</span>
                    </span>
                  ))}
                  {stamp.note ? <span className={styles.numbersNote}>{stamp.note}</span> : null}
                  {cta}
                </span>
              </span>
            </>
          );

          const label = `${stamp.company}, ${stamp.role}, ${stamp.years}. ${stamp.proof}`;
          /* On a touch screen a tap opens the stamp's details in the bottom
             sheet, and the stamp's face stays simple (Rahul, 5 November
             2026): the fold needs a hover a phone does not have, and the
             details on the face were small. With a mouse the stamp is the
             link to its case study, as before. */
          const showDetails = () => openSheet({ kind: "stamp", stamp: i });

          const card = stamp.href ? (
            <Link
              href={stamp.href}
              aria-label={stampSheet ? `${label} Show the details.` : `${label} Read the case study.`}
              aria-haspopup={stampSheet ? "dialog" : undefined}
              className={bodyClassName}
              onClick={(e) => {
                if (!stampSheet) return;
                e.preventDefault();
                showDetails();
              }}
            >
              {body}
            </Link>
          ) : stampSheet ? (
            <div
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`${label} Show the details.`}
              className={`${bodyClassName} active:scale-[1.03]`}
              onClick={showDetails}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                showDetails();
              }}
            >
              {body}
            </div>
          ) : (
            <div className={bodyClassName} aria-label={label}>
              {body}
            </div>
          );

          return (
            <div
              key={stamp.company}
              ref={fold.ref(i)}
              data-side={side}
              data-tone={stamp.tone}
              /* Two from the left, two from the right, the outer pair first. */
              className={`${styles.stampWrap} ${side === "right" ? intro.fromLeft : intro.fromRight}`}
              style={{
                ...cardStyle,
                ...at(INTRO.stamps + (i === 0 || i === EXPERIENCE_STAMPS.length - 1 ? 0 : INTRO.stampStep)),
              }}
              /* A mouse opens the fold; a touch screen keeps it shut. The
                 keyboard opens it too, on a visible focus. */
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !narrow) fold.open(i);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") fold.shut(i);
              }}
              onFocus={(e) => {
                if (!narrow && e.target.matches(":focus-visible")) fold.open(i);
              }}
              onBlur={() => fold.shut(i)}
            >
              {card}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <div className="relative z-[1] flex flex-col gap-6">
        {/* The landing can show shipped work after the short intro, before
            the career history. Keep one bio instance for shared interactions. */}
        {paragraphs.map((text, i) => (
          <Fragment key={text}>
            {!(hideIntro && i === 0) && <p
              className="animate-enter self-start max-w-xl text-left text-[15px] leading-7 text-balance text-[var(--text-secondary)]"
              style={at(i === 0 ? INTRO.line : INTRO.bio)}
            >
              {i === 0 && text.includes(", with ") ? (
                <LocationIntro>
                  <span className="inline-block whitespace-nowrap">
                    {renderParagraph(text.split(", with ")[0] + ",", HIGHLIGHTS_PER_PARAGRAPH[0])}
                  </span>{" "}
                  <span className="inline-block max-w-full text-balance">
                    {renderParagraph("with " + text.split(", with ")[1], HIGHLIGHTS_PER_PARAGRAPH[0])}
                  </span>
                </LocationIntro>
              ) : renderParagraph(text, HIGHLIGHTS_PER_PARAGRAPH[i] ?? [], i === 1)}
            </p>}
            {i === 0 ? afterIntro : null}
            {i === paragraphs.length - 1 ? experienceCards : null}
          </Fragment>
        ))}
      </div>

      {/* The card under a keyword. The outer box is placed and carries the
          notch; the inner one clips the content while it resizes from one
          keyword's card to the next. */}
      <div
        ref={boxRef}
        aria-hidden
        data-visible={visible ? "true" : "false"}
        data-side={placement?.side}
        className={`${styles.keywordCard} pointer-events-none fixed left-0 top-0 z-50 will-change-transform`}
        style={{ transform: placement?.transform, "--notch-x": `${placement?.notchX ?? 0}px` } as CSSProperties}
      >
        <div
          className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] text-[var(--text-primary)]"
          style={{
            // The size stays as it fades out, so it fades in place rather
            // than shrinking into its corner.
            width: bubble ? dims.w : 0,
            height: bubble ? dims.h : 0,
            transition: "width 280ms cubic-bezier(0.22,1,0.36,1), height 280ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <span
            ref={innerRef}
            key={bubble?.label ?? "empty"}
            className="inline-block whitespace-nowrap px-3 py-2 text-[12px] font-medium animate-enter"
          >
            {bubble?.content ?? ""}
          </span>
        </div>
      </div>

      {sheet &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={sheet.kind === "keyword" ? sheet.keyword : EXPERIENCE_STAMPS[sheet.stamp].company}
            className={styles.sheetDialog}
          >
            <div
              onClick={closeSheet}
              data-closing={sheetClosing ? "" : undefined}
              className="email-scrim absolute inset-0 bg-black/40"
              aria-hidden="true"
            />
            <div
              ref={sheetDragRef}
              className={styles.sheetFrame}
              data-kind={sheet.kind}
              data-visual={sheet.kind === "stamp" && workPreviews[EXPERIENCE_STAMPS[sheet.stamp].tone]?.length ? "" : undefined}
              onPointerDown={(e) => {
                // Only the phone handle drags; the content remains free to scroll.
                if (!(e.target instanceof Element) || !e.target.closest("[data-sheet-handle]") || window.matchMedia("(min-width: 640px)").matches) return;
                drag.current = { startY: e.clientY, dy: 0, t: e.timeStamp, v: 0, active: false };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d) return;
                const dy = Math.max(0, e.clientY - d.startY);
                if (!d.active) {
                  if (dy < 8) return;
                  d.active = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  e.currentTarget.style.transition = "none";
                }
                d.v = (dy - d.dy) / Math.max(1, e.timeStamp - d.t);
                d.dy = dy;
                d.t = e.timeStamp;
                e.currentTarget.style.transform = `translateY(${dy}px)`;
              }}
              onPointerUp={(e) => {
                const d = drag.current;
                drag.current = null;
                if (!d?.active) return;
                const el = e.currentTarget;
                // Past 80px, or a quick flick, closes it; less springs back.
                if (d.dy > 80 || d.v > 0.5) {
                  el.style.transition = "transform 220ms cubic-bezier(0.4,0,1,1)";
                  el.style.transform = "translateY(100%)";
                  closeSheet();
                } else {
                  el.style.transition = "transform 220ms cubic-bezier(0.22,1,0.36,1)";
                  el.style.transform = "";
                }
              }}
              onLostPointerCapture={(e) => {
                if (!drag.current) return;
                drag.current = null;
                e.currentTarget.style.transition = "transform 220ms cubic-bezier(0.22,1,0.36,1)";
                e.currentTarget.style.transform = "";
              }}
              onPointerCancel={(e) => {
                drag.current = null;
                e.currentTarget.style.transition = "transform 220ms cubic-bezier(0.22,1,0.36,1)";
                e.currentTarget.style.transform = "";
              }}
            >
              <div
                ref={sheetPanelRef}
                tabIndex={-1}
                data-closing={sheetClosing ? "" : undefined}
                className={`email-sheet ${styles.sheetPanel}`}
              >
                <div className={styles.sheetHeader}>
                  <div data-sheet-handle aria-hidden className={styles.sheetHandle}><span /></div>
                  <button type="button" onClick={closeSheet} className={styles.sheetClose}>Close</button>
                </div>
                {sheet.kind === "keyword" ? (
                  <>
                    <span className="text-base font-semibold text-[var(--text-primary)]">
                      <KeywordLogo name={sheet.keyword} />
                      {sheet.keyword}
                    </span>
                    {hasKeywordVisual(sheet.keyword) ? (
                      <div className="flex justify-center py-1">
                        <KeywordVisual keyword={sheet.keyword} />
                      </div>
                    ) : null}
                    <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{sheet.proof}.</p>
                  </>
                ) : (
                  <StampDetails stamp={EXPERIENCE_STAMPS[sheet.stamp]} previews={workPreviews[EXPERIENCE_STAMPS[sheet.stamp].tone] ?? []} />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
