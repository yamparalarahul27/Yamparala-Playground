"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { ArrowUpIcon } from "@/components/icons/ArrowUp";
import { CaretDownIcon } from "@/components/icons/CaretDown";
import { ASK_QUESTION_MAX_LENGTH, getAskAnswer } from "../../lib/ask-rahul";
import AskAvatar from "./AskAvatar";
import introStyles from "../landing/LandingIntro.module.css";
import { INTRO, at } from "../../lib/landing-intro";

/** Hovering the minimised button this long opens the bar: long enough that a
 *  cursor crossing the bottom of the page on its way somewhere does not. */
const PEEK_INTENT_MS = 200;
/** A peeked bar the visitor never engaged with folds back after the cursor
 *  has been off it this long. */
const PEEK_LEAVE_MS = 400;

/** Chips under the bar, by short label. Two, chosen with Rahul for what a
 *  hiring visitor asks first: availability and leadership. */
const BAR_CHIP_IDS = ["open", "lead"] as const;

export type AskBarState = "shown" | "away" | "minimised";

/**
 * The landing's entry to Ask Rahul, floating at the bottom centre, clear of
 * the bottom corners. One object in one place,
 * three sizes: the conversation sheet (the panel's `sheet` variant), this bar,
 * and a compact "Ask Rahul" button when minimised. The down chevron takes it
 * one step down, and once the visitor has engaged with the bar a click
 * outside does too; the button expands back to the bar on a click, or on a
 * mouse hover as a peek that folds back unless the visitor engages. The chevron
 * sits at the right end of the suggestion row, inside the bar: it briefly
 * floated above the bar's corner and read as detached. Asking hands the
 * question to the panel, so routing, answers and the thread are the same code
 * either way.
 *
 * Since 3 November 2026 the button is the bar's resting state and part of the
 * landing's dock at the bottom centre, left of the role, theme and settings
 * controls (Rahul asked for those down there, with Ask minimised). It stays
 * in the dock while the bar is up, and toggles it: the bar opens above the
 * row and folds back into the button.
 *
 * Desktop and tablet only (`sm` up). On phones the pill stays, because the
 * bottom of a phone holds the safe area. It also held the showreel's docked
 * mini player until October 2026 (docs/archive/showreel.md).
 *
 * Both the bar and the button stay mounted so every transition plays; `inert`
 * keeps whichever is hidden out of the tab order. The wrapper itself never
 * takes pointer events, so its empty width never blocks the page. Motion is
 * the `.ask-bar` block in globals.css.
 */
export default function AskRahulBar({
  intro = false,
  state,
  inputRef,
  restoreRef,
  onAsk,
  onPick,
  onMinimise,
  onRestore,
  onEngage,
  peeking,
  onPeek,
}: {
  /** The landing dock's entrance (useDockIntro): the button rises in first. */
  intro?: boolean;
  state: AskBarState;
  inputRef: RefObject<HTMLInputElement | null>;
  restoreRef: RefObject<HTMLButtonElement | null>;
  onAsk: (question: string) => void;
  onPick: (id: string) => void;
  onMinimise: () => void;
  onRestore: () => void;
  /** The visitor clicked into the input or picked a chip: from here, a click
   *  outside the bar minimises it. */
  onEngage: () => void;
  /** The bar is open because a hover peeked it out of the minimised button. */
  peeking: boolean;
  onPeek: (peek: boolean) => void;
}) {
  const [draft, setDraft] = useState("");
  const intentTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(
    () => () => {
      clearTimer(intentTimer);
      clearTimer(leaveTimer);
    },
    [],
  );

  // Mouse only: touch has no hover, and a pen hover is too easy to trigger.
  const isMouse = (event: ReactPointerEvent) => event.pointerType === "mouse";
  const shown = state === "shown";
  const minimised = state === "minimised";
  const chips = BAR_CHIP_IDS.flatMap((id) => {
    const entry = getAskAnswer(id);
    return entry ? [{ id, label: entry.chip ?? entry.question }] : [];
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.replace(/\s+/g, " ").trim();
    if (!text) return;
    setDraft("");
    onAsk(text);
  }

  return (
    <div
      className="ask-bar pointer-events-none fixed inset-x-0 bottom-6 z-[10000] mx-auto hidden w-[min(34rem,calc(100vw-10rem))] pb-[52px] sm:block"
      data-state={state}
    >
      <button
        ref={restoreRef}
        type="button"
        onClick={() => {
          clearTimer(intentTimer);
          clearTimer(leaveTimer);
          /* A click while a hover has only peeked the bar open keeps it open,
             with the cursor in the field. Until 4 November 2026 the click read
             as a second toggle: a visitor who hovered, then clicked just as the
             peek opened, saw the bar shut again (Rahul). */
          if (shown && peeking) onRestore();
          else if (shown) onMinimise();
          else onRestore();
        }}
        onPointerEnter={(event) => {
          if (!isMouse(event) || !minimised) return;
          clearTimer(intentTimer);
          intentTimer.current = window.setTimeout(() => onPeek(true), PEEK_INTENT_MS);
        }}
        onPointerLeave={() => clearTimer(intentTimer)}
        aria-expanded={shown}
        aria-hidden={state === "away"}
        inert={state === "away"}
        style={intro ? at(INTRO.dock) : undefined}
        /* Falling blossom petals land on its top edge and stay (BangaloreChip). */
        data-petal-rest
        className={`${intro ? introStyles.dockRiseTranslate : ""} ask-mini absolute bottom-0 left-1/2 inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--surface-color)] pl-3 pr-3.5 text-[13px] font-medium text-[var(--text-secondary)] shadow-[var(--shadow-2)] hover:text-[var(--text-primary)] focus-visible:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)]`}
      >
        <AskAvatar />
        Ask Rahul
      </button>

      <div
        className="ask-bar-full ask-bar-surface relative rounded-2xl bg-[var(--surface-color)] p-2 shadow-[var(--shadow-2)]"
        onPointerEnter={() => clearTimer(leaveTimer)}
        onPointerLeave={(event) => {
          if (!peeking || !isMouse(event)) return;
          clearTimer(leaveTimer);
          leaveTimer.current = window.setTimeout(() => onPeek(false), PEEK_LEAVE_MS);
        }}
        aria-hidden={!shown}
        inert={!shown}
      >
        <form onSubmit={onSubmit} className="flex items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-[var(--bg-color)] py-1.5 pl-3 pr-1.5">
            <AskAvatar />
            <input
              ref={inputRef}
              type="text"
              value={draft}
              maxLength={ASK_QUESTION_MAX_LENGTH}
              onChange={(event) => setDraft(event.target.value)}
              onFocus={onEngage}
              placeholder="Ask about my work, team, or process"
              aria-label="Ask Rahul a question"
              enterKeyHint="send"
              autoComplete="off"
              className="ask-field h-7 min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Ask"
              disabled={draft.trim().length === 0}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-color)] transition-[opacity,transform] active:scale-95 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)]"
            >
              <ArrowUpIcon size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </form>
        <div className="mt-2 flex items-start gap-2 px-1 pb-0.5">
          <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => {
                  onEngage();
                  onPick(chip.id);
                }}
                className="rounded-full border border-[var(--border-color)] px-2.5 py-1 text-[12px] leading-snug text-[var(--text-secondary)] transition-colors hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
              >
                {chip.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onMinimise}
            aria-label="Minimise Ask Rahul"
            title="Minimise"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-secondary)] hover:bg-[var(--bg-color)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
          >
            <CaretDownIcon size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
