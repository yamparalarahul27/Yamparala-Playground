"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight } from "@/components/minimal/icons/contextual";
import { CaretLeft } from "@/components/minimal/icons/contextual";
import { CaretRight } from "@/components/minimal/icons/contextual";
import { Play } from "@/components/minimal/icons/contextual";
import { X } from "@/components/minimal/icons/contextual";
import R2VideoPlayer from "./R2VideoPlayer";
import RailControls from "./ui/RailControls";
import { useHydrated } from "../lib/use-hydrated";
import { useScrollRail } from "../lib/use-scroll-rail";

type Clip = {
  title: string;
  description: string;
  r2Url: string;
  /** Optional native "W / H" — used by both the preview cards and the
   * lightbox player so the clip sits at its true ratio with a blurred
   * backdrop filling the letter/pillarbox area. */
  aspectRatio?: string;
  /** Optional internal route to a full case-study page; rendered as a
   * "See full case →" link in the lightbox under the description. */
  detailHref?: string;
  detailLabel?: string;
  /** Seconds to freeze for the preview card, when 0.5s is not representative. */
  posterTime?: number;
  /** Work the clip builds on, rendered under the description in the lightbox. */
  credit?: {
    name: string;
    links: readonly { label: string; href: string }[];
  };
};

const FRAME_ASPECT = 16 / 9;
const FADE_MS = 180;

function parseAspect(ratio: string | undefined): { value: number; css: string } {
  if (ratio) {
    const [wStr, hStr] = ratio.split("/").map((s) => s.trim());
    const w = Number.parseFloat(wStr);
    const h = Number.parseFloat(hStr);
    if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
      return { value: w / h, css: `${w} / ${h}` };
    }
  }
  return { value: FRAME_ASPECT, css: "16 / 9" };
}

// `wide` sizes the cards up (475px at lg) for full-viewport tracks — the
// page provides the actual breakout wrapper. Off by default: the old exchange pages keeps
// the in-column layout.
//
// `full` is for a rail of one. A fixed card width is right when cards sit beside
// each other and the next one should peek in, and wrong when there is nothing to
// peek at: /experiments/gallery-wall hangs a single clip, and at 475px in a 768px
// column it read as a thumbnail of the thing rather than the thing. `full` lets
// that one card take the column. It supersedes `wide`, and there is deliberately
// no bleed variant: at 100vw the 16:9 frame is 814px tall on a 1512x813 screen,
// and a clip whose subject is a wall you take in at a glance should not be taller
// than the glance.
export default function AgentUxVideoCarousel({
  clips,
  wide = false,
  full = false,
  controlsClassName = "",
  controlsColumnClassName,
  trackClassName = "",
  controlsTarget,
}: {
  clips: Clip[];
  wide?: boolean;
  full?: boolean;
  /** The id of an element to draw the previous and next arrows in, such as
   *  a slot beside the section's heading (/agentux, 17 November 2026). They
   *  stay wired to this rail. Left empty, they sit above the rail. */
  controlsTarget?: string;
  /** Extra classes for the scroll track: for a rail that scrolls the full
   *  window width, the padding that keeps its first card on the text column. */
  trackClassName?: string;
  /**
   * Extra classes for the control row above the rail. Exists because the control
   * row wants to sit on the reading column while the rail bleeds past it, and only
   * the call site knows how it bleeds: the two `railBreakout` pages start flush with
   * the text column (so `max-w-[42rem]` lands the arrows level with the heading),
   * while the centred `100vw` wrappers start at the viewport padding instead and
   * need different handling. Left empty, the row spans its wrapper as before.
   */
  controlsClassName?: string;
  /** The page's reading-column width; see RailControls. Defaults to the AgentUX
   *  module's 42rem, which is right for every rail inside /agentux. */
  controlsColumnClassName?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  // Rail bookkeeping (overflow, which end, paging) is shared with the deep-dive
  // rail on /agentux via useScrollRail.
  const {
    ref: scrollerRef,
    hasOverflow,
    atStart,
    atEnd,
    scrollByPage,
  } = useScrollRail<HTMLDivElement>();
  const dialogRef = useRef<HTMLDivElement>(null);
  // The card that opened the lightbox — focus returns here on close so keyboard
  // nav resumes in place instead of jumping to the top of the page.
  const triggerRef = useRef<HTMLElement | null>(null);
  // scrollLeft captured on pointer-down, so a card's onClick can tell a tap
  // apart from a swipe and not open the lightbox mid-scroll (iPad).
  const dragStartLeft = useRef(0);
  const mounted = useHydrated();
  // The slot the arrows draw in, when the page gives one (`controlsTarget`).
  // It is the server page's own element, so it is in the document by the
  // time the page has hydrated.
  const controlsSlot = mounted && controlsTarget ? document.getElementById(controlsTarget) : null;

  // Close resets the transition lock in the same update — otherwise the next
  // open would briefly render with opacity-0.
  const closeLightbox = useCallback(() => {
    setActive(null);
    setIsTransitioning(false);
  }, []);

  const stepActive = useCallback((dir: 1 | -1) => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      setActive((p) => (p === null ? null : (p + dir + clips.length) % clips.length));
      // Wait one frame after the index swap so the new video mounts under opacity-0
      // before we fade it back in.
      requestAnimationFrame(() => setIsTransitioning(false));
    }, FADE_MS);
  }, [clips.length]);

  // Lightbox: lock scroll + close on Escape / step on Arrow keys / trap Tab
  // within the dialog while open.
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepActive(-1);
      else if (e.key === "ArrowRight") stepActive(1);
      else if (e.key === "Tab") {
        // Keep focus inside the dialog — otherwise Tab walks the page behind
        // the overlay, where the close / prev / next controls are unreachable.
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;
        if (!dialog.contains(activeEl)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && activeEl === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, stepActive, closeLightbox]);

  // Move focus into the dialog on open and restore it to the triggering card on
  // close. Keyed on open/closed (not the active index) so stepping between clips
  // with the arrows doesn't yank focus around.
  const isOpen = active !== null;
  useEffect(() => {
    if (!isOpen) return;
    const restoreTo = triggerRef.current;
    dialogRef.current?.focus();
    return () => {
      restoreTo?.focus?.();
    };
  }, [isOpen]);

  // Only play the blurred backdrop videos for cards currently in view. Decoding
  // every card's backdrop at once — each scaled + heavily blurred — stutters the
  // swipe on iPad; gating to visible cards keeps the scroll smooth.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const vids = Array.from(
      root.querySelectorAll<HTMLVideoElement>("video[data-sp-bg]"),
    );
    if (typeof IntersectionObserver === "undefined") {
      vids.forEach((v) => void v.play().catch(() => {}));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) void v.play().catch(() => {});
          else v.pause();
        }
      },
      { root, rootMargin: "0px 100px", threshold: 0.1 },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
    // scrollerRef comes from useScrollRail now, so it has to be declared. It is a
    // useRef object, stable for the component's life, so this does not re-run.
  }, [clips, scrollerRef]);

  const activeClip = active === null ? null : clips[active];

  return (
    <div className="relative">
      {controlsTarget ? (
        controlsSlot && hasOverflow
          ? createPortal(
              <RailControls atStart={atStart} atEnd={atEnd} onScroll={scrollByPage} label="clips" columnClassName="" />,
              controlsSlot,
            )
          : null
      ) : hasOverflow ? (
        <RailControls
          atStart={atStart}
          atEnd={atEnd}
          onScroll={scrollByPage}
          label="clips"
          className={`mb-3 ${controlsClassName}`}
          columnClassName={controlsColumnClassName}
        />
      ) : null}

      {/* Scroll-snap track */}
      <div
        ref={scrollerRef}
        onPointerDown={() => {
          const el = scrollerRef.current;
          if (el) dragStartLeft.current = el.scrollLeft;
        }}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto touch-pan-x overscroll-x-contain pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${trackClassName}`}
      >
        {clips.map((clip, i) => {
          const { value, css } = parseAspect(clip.aspectRatio);
          const fitClass = value > FRAME_ASPECT ? "w-full h-auto" : "h-full w-auto";

          return (
            <button
              key={clip.r2Url}
              type="button"
              onClick={(e) => {
                // If the track scrolled between pointer-down and click, this was
                // a swipe, not a tap — don't open the lightbox (iPad).
                const el = scrollerRef.current;
                if (el && Math.abs(el.scrollLeft - dragStartLeft.current) > 8) return;
                triggerRef.current = e.currentTarget;
                setActive(i);
              }}
              onMouseEnter={(e) => {
                const v = e.currentTarget.querySelector<HTMLVideoElement>("video[data-sp-card-fg]");
                if (v) void v.play().catch(() => {});
              }}
              onMouseLeave={(e) => {
                const v = e.currentTarget.querySelector<HTMLVideoElement>("video[data-sp-card-fg]");
                if (v) {
                  v.pause();
                  v.currentTime = 0;
                }
              }}
              className={`group flex shrink-0 snap-start flex-col gap-3 rounded-xl text-left ${
                full
                  ? "w-full"
                  : wide
                    ? "w-[320px] sm:w-[400px] lg:w-[475px]"
                    : "w-[320px] sm:w-[400px]"
              }`}
            >
              <div className="relative aspect-video overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--surface-color)] [corner-shape:squircle]">
                {/* Blurred backdrop, fills the letter/pillarbox area. Playback
                    is gated to in-view cards by the IntersectionObserver above. */}
                <video
                  data-sp-bg=""
                  src={`${clip.r2Url}#t=${clip.posterTime ?? 0.5}`}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-125 blur-2xl"
                />
                {/* Foreground preview, at native ratio, plays on hover */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    /* Rounded to match the frame, and clipping its own video. This
                       wrapper used to be un-rounded, so the clip inside a rounded
                       card was a hard rectangle: where the video is pillarboxed its
                       square corners sat over the frame's curve. Same radius as the
                       frame because the inset here is zero, so the two curves
                       coincide when the clip fills the box. */
                    className={`relative block overflow-hidden rounded-xl [corner-shape:squircle] ${fitClass}`}
                    style={{ aspectRatio: css }}
                  >
                    <video
                      data-sp-card-fg=""
                      src={`${clip.r2Url}#t=${clip.posterTime ?? 0.5}`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                {/* Play badge */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white opacity-90 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Play size={18} weight="fill" />
                  </span>
                </div>
              </div>
              <figcaption className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  {clip.title}
                </h3>
                <p className="line-clamp-2 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                  {clip.description}
                </p>
              </figcaption>
            </button>
          );
        })}
      </div>

      {/* Lightbox, portaled to <body> so it escapes the carousel's
          transformed (full-bleed) ancestor and covers the whole viewport. */}
      {activeClip && mounted && createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeClip.title}
          tabIndex={-1}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm outline-none animate-enter"
        >
          {/* Prev / Next, navigate between clips without closing the lightbox */}
          <button
            type="button"
            aria-label="Previous video"
            onClick={(e) => { e.stopPropagation(); stepActive(-1); }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:left-6"
          >
            <CaretLeft size={20} weight="bold" />
          </button>
          <button
            type="button"
            aria-label="Next video"
            onClick={(e) => { e.stopPropagation(); stepActive(1); }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-6"
          >
            <CaretRight size={20} weight="bold" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full max-w-5xl flex-col gap-4 transition-opacity duration-200 ease-out ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {activeClip.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {activeClip.description}
                </p>
                {activeClip.credit && (
                  /* Attribution sits with the clip it belongs to, not in a page's
                     prose, because this carousel renders on two different pages. */
                  <p className="mt-1 text-xs leading-relaxed text-white/55">
                    {activeClip.credit.name}
                    {activeClip.credit.links.map((link, i) => (
                      <span key={link.href}>
                        {i === 0 ? " · " : " · "}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
                {activeClip.detailHref && (
                  <Link
                    href={activeClip.detailHref}
                    onClick={closeLightbox}
                    className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-medium text-white/90 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    {activeClip.detailLabel ?? "See full case"}
                    <ArrowRight size={12} weight="bold" aria-hidden />
                  </Link>
                )}
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={closeLightbox}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X size={18} weight="bold" />
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black [corner-shape:squircle]">
              <R2VideoPlayer
                key={activeClip.r2Url}
                src={activeClip.r2Url}
                title={activeClip.title}
                aspectRatio={activeClip.aspectRatio}
              />
            </div>
            <p className="text-center text-[11px] font-mono uppercase tracking-[0.18em] text-white/40">
              {active !== null ? `${active + 1} / ${clips.length}` : ""}
            </p>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
