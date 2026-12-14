"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Ref } from "react";
import { posterFallbackUrl, posterHdUrl, type PlayerHandle } from "../lib/video-hosting";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          host?: string;
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onStateChange?: (event: { data: number }) => void;
            onReady?: (event: { target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: { ENDED: number; PLAYING: number; PAUSED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  destroy: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
}

let apiReadyPromise: Promise<void> | null = null;

function loadYouTubeAPI(): Promise<void> {
  if (apiReadyPromise) return apiReadyPromise;
  apiReadyPromise = new Promise((resolve) => {
    if (typeof window === "undefined") return;
    if (window.YT?.Player) {
      resolve();
      return;
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  });
  return apiReadyPromise;
}

interface Props {
  youtubeId: string;
  title: string;
  started: boolean;
  onStart: () => void;
  /** Start playing once the player is built (the default). Off for a player
   *  built ahead of a click, which waits for the click on YouTube's own
   *  button: Safari blocks sound that starts after the click that asked for
   *  it, so a click on the poster could leave the video stopped (/melodie,
   *  1 December 2026). */
  autoplay?: boolean;
  ref?: Ref<PlayerHandle>;
}

export default function YouTubePlayer({ youtubeId, title, started, onStart, autoplay = true, ref }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const idRef = useRef(youtubeId);
  /* Read when the player is built, without rebuilding it when it changes. */
  const autoplayRef = useRef(autoplay);

  /* Read back by the imperative handle, which the docked frame calls from an
     event rather than during a render, so a ref is the honest home for it. */
  const pausedRef = useRef(false);
  const [endedAtId, setEndedAtId] = useState<string | null>(null);
  /* Keyed by id rather than a bare boolean, so switching clips re-arms the HD
     poster without an effect resetting the flag. Same shape as endedAtId. */
  const [posterFailedId, setPosterFailedId] = useState<string | null>(null);
  const ended = endedAtId === youtubeId;
  const posterFailed = posterFailedId === youtubeId;

  useEffect(() => {
    autoplayRef.current = autoplay;
  }, [autoplay]);

  useEffect(() => {
    idRef.current = youtubeId;
    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(youtubeId);
    }
  }, [youtubeId]);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;

    loadYouTubeAPI().then(() => {
      if (cancelled || !mountRef.current || playerRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(mountRef.current, {
        // Privacy-enhanced host + branding-minimizing vars. iv_load_policy=3
        // hides annotations; rel=0 keeps end suggestions to this channel.
        host: "https://www.youtube-nocookie.com",
        videoId: idRef.current,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          autoplay: autoplayRef.current ? 1 : 0,
          iv_load_policy: 3,
          color: "white",
        },
        events: {
          onStateChange: (event) => {
            if (!window.YT) return;
            if (event.data === window.YT.PlayerState.ENDED) {
              setEndedAtId(idRef.current);
            } else if (event.data === window.YT.PlayerState.PLAYING) {
              pausedRef.current = false;
              setEndedAtId(null);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              pausedRef.current = true;
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [started]);

  useImperativeHandle(
    ref,
    () => ({
      play: () => {
        playerRef.current?.playVideo();
        pausedRef.current = false;
      },
      pause: () => {
        playerRef.current?.pauseVideo();
        pausedRef.current = true;
      },
      isPaused: () => pausedRef.current,
    }),
    []
  );

  const handleReplay = () => {
    if (playerRef.current) {
      playerRef.current.seekTo(0, true);
      playerRef.current.playVideo();
      setEndedAtId(null);
    }
  };

  return (
    /* No edge of its own: this frame sits on the tinted strip, where any hairline
       reads as a border drawn around the video. The elevation step alone does the
       separating. `--shadow-2` is the raised step from globals.css, one above the
       library cards, since this is the thing currently playing. */
    <div className="relative w-full aspect-video overflow-hidden rounded-[var(--player-radius,0.5rem)] bg-black shadow-[var(--shadow-2)] [corner-shape:var(--player-corner,round)]">
      {!started ? (
        <button
          type="button"
          onClick={onStart}
          className="absolute inset-0 w-full h-full flex items-center justify-center group"
          aria-label={`Play ${title}`}
        >
          {/* An <img> rather than a background-image, because a background has no
              error event to fall back from: `maxresdefault` is 1280x720 but 404s
              on anything uploaded below 720p, where this drops to `hqdefault`.
              The old background used `hqdefault` unconditionally, which is
              480x360 with 4:3 letterbox bars baked in, so this frame was
              showing a 480x270 still stretched across a player around 900px
              wide. `data-zoom="off"` keeps the global image-zoom overlay off it:
              the poster is inside a button, but it clears the size gate. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={posterFailed ? posterFallbackUrl(youtubeId) : posterHdUrl(youtubeId)}
            alt=""
            aria-hidden="true"
            data-zoom="off"
            onError={() => setPosterFailedId(youtubeId)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
          <span className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-white/95 text-black shadow-lg group-hover:scale-110 transition-transform">
            <svg width="20" height="22" viewBox="0 0 20 22" fill="currentColor" aria-hidden="true">
              <path d="M2 1.732v18.536a1 1 0 0 0 1.5.866l16.062-9.268a1 1 0 0 0 0-1.732L3.5.866A1 1 0 0 0 2 1.732Z" />
            </svg>
          </span>
        </button>
      ) : (
        <>
          <div className="absolute inset-0 w-full h-full">
            <div ref={mountRef} className="w-full h-full" />
          </div>
          {ended && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/85 backdrop-blur-sm text-white">
              <p className="text-sm text-white/60">Video ended</p>
              <button
                type="button"
                onClick={handleReplay}
                className="px-5 py-2 rounded-lg bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
              >
                ↻ Replay
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
