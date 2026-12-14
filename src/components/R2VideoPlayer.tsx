"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import type { CSSProperties, Ref } from "react";
import ClipPlayer from "./ClipPlayer";
import type { PlayerHandle } from "../lib/video-hosting";

/**
 * Self-hosted video player that takes a direct R2 (or any HTML5) URL.
 *
 * The outer frame is locked to a 16:9 box so heterogeneous clip aspect
 * ratios (portrait phone capture, ultra-wide strip, etc.) sit on a
 * consistent rail. The actual player is centered at its native ratio
 * and the empty letterbox / pillarbox area is filled with a blurred
 * copy of the same video — the trick YouTube uses to keep the frame
 * visually full without distorting the content.
 *
 * The blurred backdrop mirrors the foreground player's play/pause/seek
 * state so both videos stay in sync. The foreground is ClipPlayer, the site's
 * own player (October 2026; it replaced the third-party simple-player, whose
 * <video> this had to dig out of a shadow root).
 */
const FRAME_ASPECT = 16 / 9;
const SYNC_DRIFT_TOLERANCE = 0.3; // seconds of drift before a hard correction

function parseAspect(ratio: string | undefined): { w: number; h: number; value: number } {
  if (ratio) {
    const [wStr, hStr] = ratio.split("/").map((s) => s.trim());
    const w = Number.parseFloat(wStr);
    const h = Number.parseFloat(hStr);
    if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
      return { w, h, value: w / h };
    }
  }
  return { w: 16, h: 9, value: 16 / 9 };
}

export default function R2VideoPlayer({
  src,
  title,
  aspectRatio,
  nativeFrameOnMobile = false,
  autoPlay = false,
  ref,
}: {
  src: string;
  title: string;
  aspectRatio?: string;
  /** Below `sm`, size the frame to the clip's own ratio instead of 16:9.
      For a portrait clip on a phone the 16:9 rail leaves the video a thumbnail
      between two blurred bars: a 4:5 clip in a 358px-wide frame plays at about
      160x200. Opt-in, so every other surface keeps its consistent rail, and
      from `sm` up this frame is 16:9 like the rest. */
  nativeFrameOnMobile?: boolean;
  /** Start muted when a user reveals an inline player. */
  autoPlay?: boolean;
  ref?: Ref<PlayerHandle>;
}) {
  const { w, h, value } = parseAspect(aspectRatio);
  // If the clip is wider than the 16:9 frame, pin the player to the full
  // width and letterbox top/bottom. Otherwise pin to the full height and
  // pillarbox left/right.
  const fitClass = value > FRAME_ASPECT ? "w-full h-auto" : "h-full w-auto";
  const aspectStyle = { aspectRatio: `${w} / ${h}` };

  const backdropRef = useRef<HTMLVideoElement | null>(null);
  const foregroundRef = useRef<HTMLVideoElement | null>(null);
  const foreground = () => foregroundRef.current;

  useImperativeHandle(
    ref,
    () => ({
      play: () => {
        void foreground()?.play().catch(() => {});
      },
      pause: () => {
        foreground()?.pause();
      },
      /* Nothing there yet reads as paused, which is what the frame should show
         before the element upgrades. */
      isPaused: () => foreground()?.paused ?? true,
    }),
    []
  );

  useEffect(() => {
    const backdrop = backdropRef.current;
    const fg = foregroundRef.current;
    if (!backdrop || !fg) return;

    const follow = () => {
      try {
        backdrop.currentTime = fg.currentTime;
      } catch {
        // currentTime can throw before metadata has loaded
      }
    };
    const onPlay = () => {
      follow();
      void backdrop.play().catch(() => {});
    };
    const onPause = () => backdrop.pause();
    const onRate = () => (backdrop.playbackRate = fg.playbackRate);
    fg.addEventListener("play", onPlay);
    fg.addEventListener("pause", onPause);
    fg.addEventListener("seeking", follow);
    fg.addEventListener("ratechange", onRate);

    // Drift correction during playback: a cheap interval rather than
    // requestVideoFrameCallback, so nothing runs per frame.
    const driftId = window.setInterval(() => {
      if (!fg.paused && Math.abs(backdrop.currentTime - fg.currentTime) > SYNC_DRIFT_TOLERANCE) follow();
    }, 500);

    // Mirror the current state, which matters after HMR or a remount.
    if (fg.paused) backdrop.pause();
    else void backdrop.play().catch(() => {});
    follow();

    return () => {
      fg.removeEventListener("play", onPlay);
      fg.removeEventListener("pause", onPause);
      fg.removeEventListener("seeking", follow);
      fg.removeEventListener("ratechange", onRate);
      window.clearInterval(driftId);
    };
  }, [src]);

  return (
    /* Smooth corners on the frame itself. This box used to be a hard rectangle,
       so a clip sitting in a rounded card showed square corners inside it, and
       used standalone (as on /trade-lab) the video box clashed with every other
       rounded surface on the page. `corner-shape: squircle` is a superellipse,
       not the Figma/Apple corner (see docs/patterns/corner-smoothing.md), and
       engines without it fall back to a plain arc at the same radius. */
    <div
      className={`relative w-full ${
        nativeFrameOnMobile ? "aspect-[var(--clip-aspect)] sm:aspect-video" : "aspect-video"
      } overflow-hidden rounded-[var(--player-radius,1rem)] bg-[var(--surface-color)] [corner-shape:var(--player-corner,squircle)]`}
      style={nativeFrameOnMobile ? ({ "--clip-aspect": `${w} / ${h}` } as CSSProperties) : undefined}
    >
      <video
        ref={backdropRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-125 blur-2xl"
      />
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <div
          /* Concentric with the frame above: 16px outer radius less the 12px p-3
             inset leaves ~8px here, and it carries the same continuous curve so
             the two silhouettes agree. */
          className={`relative block overflow-hidden rounded-lg [corner-shape:squircle] ${fitClass}`}
          style={aspectStyle}
        >
          <ClipPlayer ref={foregroundRef} src={src} title={title} autoPlay={autoPlay} />
        </div>
      </div>
    </div>
  );
}
