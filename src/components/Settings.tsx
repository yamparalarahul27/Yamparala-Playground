"use client";

import { BOTTOM_DOCK_ROUTES, isMinimalRoute } from "@/lib/site-chrome";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useMinimalSettingsSlot } from "./minimal/MinimalSettingsSlot";
import { usePathname } from "next/navigation";
import { MetroSun, MetroMoon, MetroMore, MetroClose, MetroClock, MetroSound, MetroSoundOff, MetroArrowRight } from "./minimal/icons/adapters";
import { ClockIcon } from "@/components/icons/Clock";
import { SpeakerHighIcon } from "@/components/icons/SpeakerHigh";
import { SpeakerSlashIcon } from "@/components/icons/SpeakerSlash";
import { XIcon } from "@/components/icons/X";
import { DotsMark, MoonMark, SunMark } from "./HandDrawnIcons";
import MarkToggle, { type MarkOption } from "./MarkToggle";
import { uiSound } from "../lib/ui-sound";
import { useHydrated } from "../lib/use-hydrated";
import IconSwap from "./ui/IconSwap";
import {
  applyDocumentTheme,
  LEGACY_THEME_KEY,
  normalizeThemePreference,
  resolveThemePreference,
  THEME_LABELS,
  THEME_PREFERENCE_KEY,
  type ThemeName,
  type ThemePreference,
} from "../lib/theme";
import Toast from "./Toast";
import { siteVersion } from "../generated/site-version";
import { foldAskRahulBar } from "../lib/ask-rahul-events";
import intro from "./landing/LandingIntro.module.css";
import { INTRO, at } from "../lib/landing-intro";
import { useDockIntro } from "../lib/use-dock-intro";
import { WHATSAPP_TARGET } from "../lib/whatsapp-qr";
import StaticImage from "./ui/StaticImage";

const SOUND_INTRO_SEEN_KEY = "ui-sound-intro-seen";
const SETTINGS_PANEL_ID = "site-settings-panel";

// The two themes, light then dark, as the theme toggle's two marks. "auto" is
// a separate button in the panel, since it isn't a theme. Afternoon and Evening
// sat between the two until October 2026; see docs/archive/themes.md. Until
// November 2026 the panel had a slider here, with a drag that blended the two
// palettes; the toggle outside replaced it.
const THEME_MARKS: readonly MarkOption<ThemeName>[] = [
  { value: "day", label: "Light theme", icon: <SunMark /> },
  { value: "night", label: "Dark theme", icon: <MoonMark /> },
];

const MINIMAL_THEME_MARKS: readonly MarkOption<ThemeName>[] = [
  { value: "day", label: "Light theme", icon: <MetroSun size={20} /> },
  { value: "night", label: "Dark theme", icon: <MetroMoon size={20} /> },
];

function readStorageItem(key: string) {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorageItem(key: string, value: string) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable in private browsing; keep the in-memory UI working.
  }
}

function removeStorageItem(key: string) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage can be unavailable in private browsing; keep the in-memory UI working.
  }
}

function isThemeName(value: string | null): value is ThemeName {
  return value === "day" || value === "night";
}

function getInitialThemePreference() {
  return normalizeThemePreference(
    readStorageItem(THEME_PREFERENCE_KEY) || readStorageItem(LEGACY_THEME_KEY),
  );
}

function getInitialActiveTheme() {
  if (typeof document === "undefined") return "day";

  const currentTheme = document.documentElement.getAttribute("data-theme");
  if (isThemeName(currentTheme)) {
    return currentTheme;
  }

  return resolveThemePreference(getInitialThemePreference());
}

function getInitialSoundMuted() {
  return readStorageItem("ui-sound-muted") === "true";
}

function getPreferenceLabel(preference: ThemePreference, activeTheme: ThemeName) {
  return preference === "auto"
    ? `Auto - ${THEME_LABELS[activeTheme]}`
    : THEME_LABELS[preference];
}

/**
 * The trigger's glyph: three hand-drawn dots, an X when open. It opens the panel
 * with Auto and sound; the theme itself switches in the toggle beside it.
 */
function TriggerIcon({ open, minimal }: { open: boolean; minimal: boolean }) {
  return (
    <IconSwap
      showAlt={open}
      size={minimal ? 20 : 19}
      base={minimal ? <MetroMore size={20} /> : <DotsMark size={19} />}
      alt={minimal ? <MetroClose size={20} /> : <XIcon size={19} aria-hidden="true" />}
    />
  );
}

/* Routes that pin their own appearance, where a floating theme control would
   only contradict the page. The whiteboard is deliberately light-only. */
/* /interactive draws its own header and contact, as a full canvas. /building
   is one full-page chart with only a back link (Rahul, 27 November 2026). */
const HIDDEN_ROUTES = ["/", "/design-studies", "/synclo-patient", "/synclo-qms", "/synclo-doctor", "/synclo-checkin", "/synclo-checkin/tablet", "/realms", "/netflix", "/apple-fitness", "/uber", "/agentux/architecture/board", "/interactive", "/building"];

/* The Minimal | Interactive switch in the landing's dock. Parked on 24
   November 2026, the day it was added: the interactive version is still a
   work in progress, so the home page should not send visitors to it (Rahul).
   On 12 December 2026 the interactive version became an experiment, reached
   from the Playground, and the minimal home the only landing: leave this off
   unless Rahul brings the two versions back. The switch is kept below. */
const SHOW_VERSION_SWITCH = false;

/* The frosted fill of these controls: the pill of marks, and the settings
   button's circle beside it, so the row reads as one set. */
const CONTROL_FILL =
  "border border-[var(--border-color)] bg-[color-mix(in_srgb,var(--surface-color)_82%,transparent)] backdrop-blur-md";

export default function Settings() {
  const pathname = usePathname();
  const mobileSettings = useMinimalSettingsSlot();
  const minimal = isMinimalRoute(pathname);
  const themeMarks = minimal ? MINIMAL_THEME_MARKS : THEME_MARKS;
  const AutoIcon = minimal ? MetroClock : ClockIcon;
  const SoundIcon = minimal ? MetroSound : SpeakerHighIcon;
  const MutedIcon = minimal ? MetroSoundOff : SpeakerSlashIcon;
  const [open, setOpen] = useState(false);
  const [themePreference, setThemePreference] = useState<ThemePreference>(getInitialThemePreference);
  const [activeTheme, setActiveTheme] = useState<ThemeName>(getInitialActiveTheme);
  /* Nothing theme-dependent may be rendered until hydration. getInitialActiveTheme()
     returns "day" on the server but reads the real data-theme off the document on the
     client, and a lazy useState initializer runs during the *hydration* render, so the
     two disagree. React does not patch a differing attribute, it warns and leaves the
     server's value in place, which is why the first attempt at this fixed the glyph and
     left aria-label reading "Day theme" on a night page. Both go through this gate. */
  const hydrated = useHydrated();
  /* Who the landing shows its work for: only the landing changes with it, so
     its toggle shows only there. */
  const onLanding = BOTTOM_DOCK_ROUTES.includes(pathname);
  const dockIntro = useDockIntro(onLanding);
  const [soundMuted, setSoundMuted] = useState(getInitialSoundMuted);
  const [showSoundToast, setShowSoundToast] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // One-time heads-up that sound is on by default, with where to mute it.
    const hasSeenIntro = readStorageItem(SOUND_INTRO_SEEN_KEY) === "true";
    if (hasSeenIntro || getInitialSoundMuted()) {
      return;
    }

    writeStorageItem(SOUND_INTRO_SEEN_KEY, "true");
    const showTimer = window.setTimeout(() => setShowSoundToast(true), 1200);
    const hideTimer = window.setTimeout(() => setShowSoundToast(false), 6000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        // Return focus to the trigger so the next Tab resumes from here instead
        // of restarting at the top of the page.
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    applyDocumentTheme(activeTheme);
  }, [activeTheme]);

  /* The Ask button sits just left of these controls (AskRahul.tsx), at the top
     right or in the landing's dock, and their width changes with the page,
     since the role toggle shows on the landing only. So their width is
     published for it to read. */
  useEffect(() => {
    const el = dropdownRef.current;
    if (!el) return;
    const root = document.documentElement;
    /* Once now as well as on every resize: on a fresh load the observer's
       first report did not always land, and the landing's dock then
       centred against a width of 0. */
    const publish = () => root.style.setProperty("--settings-width", `${el.offsetWidth}px`);
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    publish();
    return () => {
      observer.disconnect();
      root.style.removeProperty("--settings-width");
    };
  }, [pathname]);

  useEffect(() => {
    if (themePreference !== "auto") return;

    const intervalId = window.setInterval(() => {
      setActiveTheme(resolveThemePreference("auto"));
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, [themePreference]);

  function chooseTheme(next: ThemePreference) {
    const nextTheme = resolveThemePreference(next);
    // Cross-fade the whole UI between palettes. Scoped to the switch moment via
    // a temporary class so it never animates hovers or the first paint; skipped
    // under reduced-motion.
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const root = document.documentElement;
      root.classList.add("theme-transition");
      window.setTimeout(() => root.classList.remove("theme-transition"), 400);
    }
    setThemePreference(next);
    setActiveTheme(nextTheme);
    writeStorageItem(THEME_PREFERENCE_KEY, next);
    removeStorageItem(LEGACY_THEME_KEY);
  }

  function toggleSound() {
    const muted = uiSound.toggleMuted();
    setSoundMuted(muted);
    setShowSoundToast(false);
    // Confirm with an audible tick only when turning sound back on.
    if (!muted) void uiSound.play("click");
  }

  const currentPreferenceLabel = getPreferenceLabel(themePreference, activeTheme);

  // After every hook, because Settings stays mounted across client navigations
  // and an early return would change the hook count between renders.
  if (HIDDEN_ROUTES.includes(pathname)) return null;

  return (
    <>
    {minimal && mobileSettings?.target && createPortal(
      /* The phone bar's menu (MinimalAppBar): theme and sound as one row of
         two items at the top, the least used (28 November 2026, Rahul: the
         row of theme buttons pushed the menu into the hard-to-reach zone).
         Each tap on theme moves on: light, dark, auto. */
      <section aria-label="Appearance and sound" className="minimal-mobile-settings">
        <button
          type="button"
          className="minimal-mobile-theme"
          aria-label={hydrated ? `Theme: ${THEME_LABELS[themePreference]}. Tap to change.` : "Theme"}
          onClick={() => chooseTheme(themePreference === "day" ? "night" : themePreference === "night" ? "auto" : "day")}
        >
          theme <span>{hydrated ? THEME_LABELS[themePreference].toLowerCase() : ""}</span>
        </button>
        <button type="button" className="minimal-mobile-sound" aria-pressed={hydrated ? !soundMuted : undefined} onClick={toggleSound}>
          sound <span>{hydrated ? (soundMuted ? "off" : "on") : ""}</span>
        </button>
      </section>, mobileSettings.target,
    )}
    <div
      ref={dropdownRef}
      data-site-settings
      /* Top right on every page but the landing. There the controls are a dock
         at the bottom centre with the Ask button on their left (3 November
         2026, Rahul's ask), so they move right by half its width and the gap,
         and the pair centres as one row (AskRahul.tsx). */
      style={onLanding ? { translate: "calc(-50% + (var(--ask-dock-width, 0px) + 8px) / 2) 0" } : undefined}
      className={`fixed z-[10000] flex items-center gap-1 ${
        onLanding
          ? /* 2px under the Ask button's line: this row is 44px tall and the
               button 40, so their middles meet. */
            "bottom-[calc(max(1rem,calc(env(safe-area-inset-bottom)+0.5rem))-2px)] left-1/2 sm:bottom-[22px]"
          : "right-3 top-3 sm:right-4 sm:top-4"
      }`}
    >
      {/* The two versions of the site (Rahul, 24 November 2026): this one,
          the minimal, and /interactive, which has the same switch in its own
          dock. From sm up only: on a phone this dock is already Ask,
          WhatsApp and the menu. Parked: see SHOW_VERSION_SWITCH. */}
      {onLanding && SHOW_VERSION_SWITCH ? (
        <div
          role="group"
          aria-label="Version of the site"
          style={dockIntro ? at(INTRO.dock + INTRO.dockStep) : undefined}
          className={`flex h-10 items-center gap-[2px] rounded-full p-[3px] text-[13px] font-semibold max-sm:hidden ${CONTROL_FILL} ${dockIntro ? intro.dockRise : ""}`}
        >
          <span
            aria-current="page"
            className="inline-flex h-[34px] items-center rounded-full bg-[var(--text-primary)] px-3 text-[var(--bg-color)]"
          >
            Minimal
          </span>
          <Link
            href="/interactive"
            className="inline-flex h-[34px] items-center rounded-full px-3 text-[var(--text-secondary)] motion-safe:transition-colors motion-safe:duration-150 hover:text-[var(--text-primary)] focus-visible:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Interactive
          </Link>
        </div>
      ) : null}
      {/* Who the landing is for, then the theme, as one pill of hand-drawn
          marks. Rahul asked for the two together, 2 November 2026. */}
      {/* On a phone the landing's dock is Ask, WhatsApp and the menu (Rahul,
          5 November 2026): WhatsApp takes the theme's place, so the chat is
          one tap away on every screen, and Light and Dark move into the
          menu. Other pages keep the theme at the top right. */}
      {/* data-petal-rest, here and on the menu's pill below: falling blossom
          petals land on their top edges and stay (BangaloreChip). */}
      <div
        data-petal-rest
        className={`flex items-center gap-[3px] rounded-full p-[3px] ${CONTROL_FILL} ${onLanding ? "max-sm:hidden" : ""} ${dockIntro ? intro.dockRise : ""}`}
        style={dockIntro ? at(INTRO.dock + INTRO.dockStep) : undefined}
      >
        {/* The role toggle (VisitorPathToggle.tsx), recruiter or designer, sat
            here on the landing with a rule after it. Hidden since 3 November
            2026 with the card that asked, until the creative side is ready;
            Rahul will bring it back out then. */}
        <MarkToggle
          label="Theme"
          options={themeMarks}
          value={hydrated ? activeTheme : null}
          onChange={(theme) => chooseTheme(theme)}
        />
      </div>
      {onLanding ? (
        <a
          data-whatsapp-dock
          href={WHATSAPP_TARGET}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the chat on WhatsApp, in a new tab"
          style={dockIntro ? at(INTRO.dock + INTRO.dockStep) : undefined}
          className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold text-[var(--text-primary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)] sm:hidden ${CONTROL_FILL} ${dockIntro ? intro.dockRise : ""}`}
        >
          {/* WhatsApp's own green glyph, from Meta's brand kit, unaltered. */}
          <StaticImage
            sources={[{ src: "/logos/whatsapp.svg", width: 720 }]}
            alt=""
            width={18}
            height={18}
            data-zoom="off"
            className="h-[18px] w-[18px] shrink-0"
          />
          WhatsApp
        </a>
      ) : null}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          // On the landing the menu and the Ask bar open upward from one row.
          if (!open && onLanding) foldAskRahulBar();
          setOpen((current) => !current);
        }}
        style={dockIntro ? at(INTRO.dock + 2 * INTRO.dockStep) : undefined}
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full motion-safe:transition-[color,transform] motion-safe:duration-150 motion-safe:ease-out hover:text-[var(--text-primary)] active:scale-95 focus-visible:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)] ${
          open ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
        } ${dockIntro ? intro.dockRise : ""}`}
        aria-controls={SETTINGS_PANEL_ID}
        aria-expanded={open}
        aria-label={open ? "Close settings" : "Settings: theme and sound"}
      >
        {/* The pill's height inside a 44px target. */}
        <span data-petal-rest className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${CONTROL_FILL}`}>
          <TriggerIcon open={open} minimal={minimal} />
        </span>
      </button>

      {open && (
        <div
          id={SETTINGS_PANEL_ID}
          role="region"
          aria-label="Site settings"
          /* On a phone the menu is a 64px column of 44px buttons; -10px puts
             its middle over the 44px button that opens it (they were 10px
             apart, Rahul, 5 November 2026). */
          className={`absolute right-0 max-sm:-right-2.5 ${onLanding ? "top-full mt-2 sm:top-auto sm:bottom-full sm:mb-2 sm:mt-0" : "top-full mt-2"} w-16 overflow-hidden rounded-full border border-[var(--border-color)] bg-[var(--surface-color)] shadow-lg sm:w-[16rem] sm:rounded-2xl`}
        >
          <div className="flex flex-col gap-3 p-2 sm:p-3">
            <section
              aria-labelledby="theme-settings-heading"
              className="flex flex-col items-center gap-1.5 sm:items-stretch"
            >
              <div className="hidden items-center justify-between px-1 sm:flex">
                <h2
                  id="theme-settings-heading"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                >
                  Theme
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  {currentPreferenceLabel}
                </span>
              </div>

              <div className="flex flex-col items-center gap-2 sm:items-stretch">
                <div className="flex w-full flex-col items-center justify-start gap-1.5 sm:grid sm:grid-cols-2">
                  {/* Light and Dark, here on the landing's phone dock, where
                      WhatsApp took their place in the bar. */}
                  {onLanding
                    ? themeMarks.map((mark) => (
                        <button
                          key={mark.value}
                          type="button"
                          data-ui-sound="click"
                          onClick={() => chooseTheme(mark.value)}
                          aria-pressed={themePreference === mark.value}
                          aria-label={mark.label}
                          title={mark.label}
                          className={`flex h-11 w-11 items-center justify-center rounded-full border motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-color)] sm:hidden ${
                            themePreference === mark.value
                              ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-color)]"
                              : "border-[var(--border-color)] text-[var(--text-secondary)]"
                          }`}
                        >
                          {/* Metro controls share a 20px optical box. */}
                          <span aria-hidden className={`flex [&>svg]:h-full [&>svg]:w-full ${minimal ? "h-5 w-5" : "h-[18px] w-[18px]"}`}>
                            {mark.icon}
                          </span>
                        </button>
                      ))
                    : null}
                  {/* Auto is a behavior, not a fifth theme stop. A clock makes
                      the time-of-day relationship explicit. */}
                  <button
                    type="button"
                    data-ui-sound="click"
                    onClick={() => chooseTheme("auto")}
                    aria-pressed={themePreference === "auto"}
                    aria-label="Auto, follows time of day"
                    title="Auto, follows time of day"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[10px] uppercase tracking-[0.08em] motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-color)] sm:h-9 sm:w-full sm:gap-1.5 sm:px-2.5 ${
                      themePreference === "auto"
                        ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-color)]"
                        : "border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <AutoIcon size={minimal ? 20 : 15} weight={themePreference === "auto" ? "fill" : "regular"} aria-hidden="true" />
                    <span className="hidden sm:inline">Auto</span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    data-ui-sound="none"
                    aria-checked={!soundMuted}
                    aria-label="Interface sound"
                    title={`Interface sound ${soundMuted ? "off" : "on"}`}
                    onClick={toggleSound}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border motion-safe:transition-[border-color,background-color] motion-safe:duration-150 motion-safe:ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface-color)] sm:h-9 sm:w-full sm:gap-2 sm:px-2.5 sm:hover:border-[var(--text-secondary)] sm:hover:bg-[var(--bg-color)] ${
                      !soundMuted
                        ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-color)] sm:border-[var(--border-color)] sm:bg-transparent sm:text-[var(--text-primary)]"
                        : "border-[var(--border-color)] text-[var(--text-secondary)] sm:text-[var(--text-primary)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative block shrink-0 ${minimal ? "h-5 w-5" : "h-4 w-4"}`}
                    >
                      <SoundIcon
                        size={minimal ? 20 : 16}
                        weight="regular"
                        className={`pointer-events-none absolute inset-0 motion-safe:transition-[opacity,scale,filter] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.2,0,0,1)] ${
                          soundMuted
                            ? "scale-[0.25] opacity-0 blur-[4px]"
                            : "scale-100 opacity-100 blur-0"
                        }`}
                      />
                      <MutedIcon
                        size={minimal ? 20 : 16}
                        weight="regular"
                        className={`pointer-events-none absolute inset-0 motion-safe:transition-[opacity,scale,filter] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.2,0,0,1)] ${
                          soundMuted
                            ? "scale-100 opacity-100 blur-0"
                            : "scale-[0.25] opacity-0 blur-[4px]"
                        }`}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative hidden h-4 w-7 shrink-0 rounded-full motion-safe:transition-colors motion-safe:duration-150 motion-safe:ease-out sm:block ${
                        !soundMuted ? "bg-[var(--accent)]" : "bg-[var(--border-color)]"
                      }`}
                    >
                      <span
                        className={`absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-[var(--surface-color)] shadow-sm motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out ${
                          !soundMuted ? "translate-x-3" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                </div>
              </div>
            </section>

            {/* The site's version, and the way to what changed. It was a chip
                in the landing's footer until 3 November 2026; Rahul moved it
                here, and the footer off the landing. */}
            <Link
              href="/changelog"
              onClick={() => setOpen(false)}
              title="What's new: changelog"
              className="flex items-center justify-center gap-2 border-t border-[var(--border-color)] pt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:text-[var(--text-primary)] focus-visible:outline-none sm:justify-between sm:px-1"
            >
              <span>{siteVersion}</span>
              <span className="hidden items-center gap-1 sm:inline-flex">What&apos;s new {minimal ? <MetroArrowRight size={16} /> : <span aria-hidden>&rsaquo;</span>}</span>
            </Link>
          </div>
        </div>
      )}

    </div>
    {/* Outside the controls' box, not in it. On the landing that box is moved
        with `translate` to centre the dock, and a transformed box holds its
        fixed children: the toast, `fixed inset-x-0`, shrank to the dock's
        width and wrapped four words to a line (live on 3 November 2026).
        There it also rises above the dock rather than sitting on it. */}
    <Toast
      visible={showSoundToast}
      offsetClassName={onLanding ? "bottom-28 sm:bottom-24" : undefined}
    >
      Interface sound is on, mute it in settings.
    </Toast>
    </>
  );
}
