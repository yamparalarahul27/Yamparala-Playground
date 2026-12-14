"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent, Ref } from "react";

import { ArrowClockwise } from "@/components/minimal/icons/contextual";
import { ArrowCounterClockwise } from "@/components/minimal/icons/contextual";
import { CornersIn } from "@/components/minimal/icons/contextual";
import { CornersOut } from "@/components/minimal/icons/contextual";
import { GearSix } from "@/components/minimal/icons/contextual";
import { Pause } from "@/components/minimal/icons/contextual";
import { Play } from "@/components/minimal/icons/contextual";
import { SpeakerHigh } from "@/components/minimal/icons/contextual";
import { SpeakerSlash } from "@/components/minimal/icons/contextual";
import LoadingStatus from "@/components/LoadingStatus";

import styles from "./ClipPlayer.module.css";

/**
 * The site's player for self-hosted clips, used inside R2VideoPlayer.
 *
 * Rahul asked on 18 October 2026 for the player to feel like Juxtopposed's
 * VLC redesign (figma.com/community/file/1691465999134370980, from the video
 * "I Redesigned VLC After 25 Years"). It borrows that design's shapes rather
 * than its window: charcoal glass, a play pill between two skip buttons, times
 * in tabular figures either side of a thick seek track whose thumb is a bar,
 * and settings in a floating panel with a ticked speed slider and on/off
 * pills. The colours are the site's, white on black: Rahul dropped the
 * reference's orange and lime as off brand, and asked for VLC's volume wedge
 * in VLC's green, yellow and red. It replaces the third-party
 * simple-player, which could only be restyled from outside its shadow root.
 *
 * Every control is a native element underneath (buttons and range inputs), so
 * keyboard and screen reader support come with them. On the player itself:
 * Space or K plays and pauses, J and L skip 10 seconds, the arrow keys 5, M
 * mutes and F goes full screen. The controls hide while a clip plays and the
 * pointer rests, and come back on any movement, focus or pause.
 */

const SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] as const;
const IDLE_MS = 2200;
const SKIP = 10;

function clock(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const s = Math.floor(seconds % 60);
  const m = Math.floor(seconds / 60) % 60;
  const h = Math.floor(seconds / 3600);
  const two = (n: number) => String(n).padStart(2, "0");
  return h ? `${two(h)}:${two(m)}:${two(s)}` : `${two(m)}:${two(s)}`;
}

const speedLabel = (speed: number) => `${speed}x`;

export default function ClipPlayer({
  src,
  title,
  poster,
  autoPlay = false,
  loop: loopAtStart = false,
  ref,
}: {
  src: string;
  title: string;
  /** The still shown before the clip plays. */
  poster?: string;
  /** Plays at once, muted: for a short clip that shows an interaction, as in
   *  the /equicom viewer. Off by default. */
  autoPlay?: boolean;
  /** Starts with Loop on. The settings panel still turns it off. */
  loop?: boolean;
  /** The underlying <video>, for R2VideoPlayer's blurred backdrop and its play/pause handle. */
  ref?: Ref<HTMLVideoElement>;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const setVideo = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const [paused, setPaused] = useState(true);
  const [started, setStarted] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(loopAtStart);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [active, setActive] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const [hover, setHover] = useState<{ ratio: number; time: number } | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const idle = useRef(0);

  /* The video's own events are the one source of truth for what it is doing. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => {
      setPaused(video.paused);
      setTime(video.currentTime);
      setDuration(Number.isFinite(video.duration) ? video.duration : 0);
      setVolume(video.volume);
      setMuted(video.muted);
      const ranges = video.buffered;
      setBuffered(ranges.length ? ranges.end(ranges.length - 1) : 0);
    };
    const onPlay = () => {
      setStarted(true);
      sync();
    };
    const onWaiting = () => setWaiting(true);
    const onFlowing = () => setWaiting(false);
    const events: [string, () => void][] = [
      ["play", onPlay],
      ["pause", sync],
      ["timeupdate", sync],
      ["durationchange", sync],
      ["loadedmetadata", sync],
      ["progress", sync],
      ["volumechange", sync],
      ["seeked", sync],
      ["ended", sync],
      ["waiting", onWaiting],
      ["stalled", onWaiting],
      ["playing", onFlowing],
      ["canplay", onFlowing],
    ];
    events.forEach(([name, fn]) => video.addEventListener(name, fn));
    sync();
    return () => events.forEach(([name, fn]) => video.removeEventListener(name, fn));
  }, [src]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /* Any movement shows the controls; they hide again once the pointer rests. */
  const wake = useCallback(() => {
    setActive(true);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setActive(false), IDLE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(idle.current), []);

  /* Close the settings panel on a click outside it or on Escape. */
  useEffect(() => {
    if (!settingsOpen) return;
    const onDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest?.("[data-panel], [data-settings-toggle]")) setSettingsOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSettingsOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [settingsOpen]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) void video.play().catch(() => {});
    else video.pause();
  };
  const seekTo = (to: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = Math.min(duration, Math.max(0, to));
    setTime(video.currentTime);
  };
  const skip = (by: number) => seekTo((videoRef.current?.currentTime ?? 0) + by);
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 0.6;
  };
  const toggleFullscreen = () => {
    const root = rootRef.current;
    if (!root) return;
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else if (root.requestFullscreen) void root.requestFullscreen().catch(() => {});
    // iPhone Safari has no full screen for an element, only for a video, so
    // the button did nothing there. The phone's own player takes over instead.
    else (videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.();
  };

  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("input, [data-panel]")) return;
    const keys: Record<string, () => void> = {
      " ": toggle,
      k: toggle,
      j: () => skip(-SKIP),
      l: () => skip(SKIP),
      ArrowLeft: () => skip(-5),
      ArrowRight: () => skip(5),
      m: toggleMute,
      f: toggleFullscreen,
    };
    const action = keys[event.key] ?? keys[event.key.toLowerCase()];
    if (!action || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    wake();
    action();
  };

  /* A tap on a phone first shows the controls; with them up, it plays or pauses. */
  const onSurface = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" && !active && !paused) {
      wake();
      return;
    }
    wake();
    toggle();
  };

  const hoverAt = (event: ReactPointerEvent<HTMLInputElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setHover({ ratio, time: ratio * duration });
  };

  const shown = paused || active || scrubbing || settingsOpen || waiting;
  const played = duration ? time / duration : 0;
  const loaded = duration ? Math.min(1, buffered / duration) : 0;
  const level = muted ? 0 : volume;
  const speedIndex = SPEEDS.indexOf(speed as (typeof SPEEDS)[number]);

  return (
    <div
      ref={rootRef}
      className={styles.root}
      data-shown={shown ? "" : undefined}
      data-started={started ? "" : undefined}
      data-fullscreen={fullscreen ? "" : undefined}
      role="group"
      aria-label={title}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerMove={wake}
      onFocus={wake}
    >
      <video
        ref={setVideo}
        className={styles.video}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        autoPlay={autoPlay}
        muted={autoPlay}
        loop={loop}
        aria-label={title}
        onDoubleClick={toggleFullscreen}
      />
      <div className={styles.surface} onPointerUp={onSurface} onDoubleClick={toggleFullscreen} aria-hidden />

      {started ? null : (
        <button type="button" className={styles.bigPlay} onClick={toggle} aria-label={`Play ${title}`}>
          <Play weight="fill" />
        </button>
      )}

      {waiting && started ? (
        <div className={styles.status}>
          <LoadingStatus text="Loading the video" tone="dark" delay={250} />
        </div>
      ) : null}

      {settingsOpen ? (
        <div className={styles.settings} data-panel role="dialog" aria-label="Playback settings">
          <p className={styles.panelTab}>Playback</p>
          <div className={styles.row}>
            <span>Speed</span>
            <span className={styles.chip}>{speedLabel(speed)}</span>
          </div>
          <div className={styles.speed} style={{ "--at": `${(speedIndex / (SPEEDS.length - 1)) * 100}%` } as CSSProperties}>
            <div className={styles.ticks} aria-hidden>
              {SPEEDS.map((value) => (
                <i key={value} data-on={value <= speed ? "" : undefined} />
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={SPEEDS.length - 1}
              step={1}
              value={speedIndex}
              aria-label="Playback speed"
              aria-valuetext={speedLabel(speed)}
              onChange={(event) => {
                const next = SPEEDS[Number(event.target.value)] ?? 1;
                setSpeed(next);
                if (videoRef.current) videoRef.current.playbackRate = next;
              }}
            />
            <div className={styles.tickLabels} aria-hidden>
              {SPEEDS.map((value) => (
                <span key={value}>{value}</span>
              ))}
            </div>
          </div>
          <div className={styles.row}>
            <span>Loop</span>
            <button type="button" className={styles.pill} aria-pressed={loop} onClick={() => setLoop((was) => !was)}>
              {loop ? "ON" : "OFF"}
            </button>
          </div>
        </div>
      ) : null}

      <div className={styles.bar} onPointerDown={wake}>
        <button type="button" className={`${styles.icon} ${styles.skip}`} onClick={() => skip(-SKIP)} aria-label={`Back ${SKIP} seconds`}>
          <ArrowCounterClockwise weight="bold" />
        </button>
        <button type="button" className={styles.play} onClick={toggle} aria-label={paused ? "Play" : "Pause"}>
          {paused ? <Play weight="fill" /> : <Pause weight="fill" />}
        </button>
        <button type="button" className={`${styles.icon} ${styles.skip}`} onClick={() => skip(SKIP)} aria-label={`Forward ${SKIP} seconds`}>
          <ArrowClockwise weight="bold" />
        </button>

        <span className={styles.time}>{clock(time)}</span>
        <div
          className={styles.seek}
          style={{ "--played": `${played * 100}%`, "--loaded": `${loaded * 100}%` } as CSSProperties}
          data-hover={hover ? "" : undefined}
        >
          <div className={styles.track} aria-hidden>
            <i className={styles.loaded} />
            <i className={styles.played} />
            <i className={styles.thumb} />
          </div>
          {hover ? (
            <span className={styles.hoverTime} style={{ left: `${hover.ratio * 100}%` }} aria-hidden>
              {clock(hover.time)}
            </span>
          ) : null}
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(time, duration || 0)}
            aria-label="Seek"
            aria-valuetext={`${clock(time)} of ${clock(duration)}`}
            onChange={(event) => seekTo(Number(event.target.value))}
            onPointerDown={() => setScrubbing(true)}
            onPointerUp={() => setScrubbing(false)}
            onPointerCancel={() => setScrubbing(false)}
            onPointerMove={hoverAt}
            onPointerLeave={() => setHover(null)}
          />
        </div>
        <span className={`${styles.time} ${styles.total}`}>{clock(duration)}</span>

        <div className={styles.volume} style={{ "--level": `${level * 100}%` } as CSSProperties}>
          <button type="button" className={styles.icon} onClick={toggleMute} aria-label={muted || volume === 0 ? "Unmute" : "Mute"}>
            {muted || volume === 0 ? <SpeakerSlash weight="bold" /> : <SpeakerHigh weight="bold" />}
          </button>
          <div className={styles.level}>
            <i aria-hidden />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={level}
              aria-label="Volume"
              aria-valuetext={`${Math.round(level * 100)}%`}
              onChange={(event) => {
                const video = videoRef.current;
                if (!video) return;
                video.volume = Number(event.target.value);
                video.muted = video.volume === 0;
              }}
            />
          </div>
        </div>

        <button
          type="button"
          className={styles.icon}
          data-settings-toggle=""
          data-on={settingsOpen ? "" : undefined}
          aria-expanded={settingsOpen}
          aria-label="Playback settings"
          onClick={() => setSettingsOpen((was) => !was)}
        >
          <GearSix weight="bold" />
        </button>
        <button type="button" className={styles.icon} onClick={toggleFullscreen} aria-label={fullscreen ? "Exit full screen" : "Full screen"}>
          {fullscreen ? <CornersIn weight="bold" /> : <CornersOut weight="bold" />}
        </button>
      </div>
    </div>
  );
}
