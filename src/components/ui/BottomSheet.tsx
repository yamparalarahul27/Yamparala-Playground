"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** The `.email-sheet[data-closing]` exit in globals.css, plus a frame. */
const EXIT_MS = 280;
/** How far a finger moves before a press on the sheet becomes a drag. */
const DRAG_START_PX = 8;

/**
 * A bottom sheet for a phone (5 November 2026): the sheet the resume modal,
 * the email menu and the bio's keyword sheet already use (`.email-sheet` and
 * `.email-scrim` in globals.css), as one component for new uses. It slides up
 * over a dimmed page and closes on a swipe down, a tap outside, Escape, or a
 * Close button that shows only with keyboard focus. While it is open the
 * page under it does not scroll, and focus moves into it.
 *
 * The drag starts only after the finger moves 8px. The bio's sheet captures
 * the pointer at once, which is fine for text but would swallow a tap on a
 * link: a captured pointer's click goes to the sheet, not the link.
 */
export default function BottomSheet({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  /** Called once the sheet has played its exit. */
  onClose: () => void;
  /** The dialog's accessible name. */
  label: string;
  children: ReactNode;
}) {
  const [closing, setClosing] = useState(false);
  const exitTimer = useRef<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; dy: number; t: number; v: number; active: boolean } | null>(null);

  const requestClose = useCallback(() => {
    if (exitTimer.current !== null) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    exitTimer.current = window.setTimeout(
      () => {
        exitTimer.current = null;
        setClosing(false);
        onClose();
      },
      instant ? 0 : EXIT_MS,
    );
  }, [onClose]);

  useEffect(
    () => () => {
      if (exitTimer.current !== null) clearTimeout(exitTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, requestClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`fixed inset-0 z-[10001] flex items-end justify-center${closing ? " pointer-events-none" : ""}`}
    >
      <div
        onClick={requestClose}
        data-closing={closing ? "" : undefined}
        className="email-scrim absolute inset-0 bg-black/40"
        aria-hidden="true"
      />
      {/* The drag moves this wrapper, not `.email-sheet`, whose slide-in
          keeps its transform once it ends and would override a drag on it. */}
      <div
        className="relative z-10 w-full max-w-lg"
        style={{ touchAction: "none" }}
        onPointerDown={(e) => {
          drag.current = { startY: e.clientY, dy: 0, t: e.timeStamp, v: 0, active: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dy = Math.max(0, e.clientY - d.startY);
          if (!d.active) {
            if (dy < DRAG_START_PX) return;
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
            requestClose();
          } else {
            el.style.transition = "transform 220ms cubic-bezier(0.22,1,0.36,1)";
            el.style.transform = "";
          }
        }}
        onPointerCancel={(e) => {
          drag.current = null;
          e.currentTarget.style.transition = "transform 220ms cubic-bezier(0.22,1,0.36,1)";
          e.currentTarget.style.transform = "";
        }}
      >
        <div
          ref={panelRef}
          tabIndex={-1}
          data-closing={closing ? "" : undefined}
          className="email-sheet flex w-full flex-col gap-4 rounded-t-2xl border-t border-[var(--border-color)] bg-[var(--surface-color)] p-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-lg outline-none [corner-shape:squircle]"
        >
          <div aria-hidden className="mx-auto h-1 w-9 rounded-full bg-[var(--border-color)]" />
          <button
            type="button"
            onClick={requestClose}
            className="sr-only self-end rounded-md px-2 py-1 text-sm text-[var(--text-secondary)] focus-visible:not-sr-only"
          >
            Close
          </button>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
