"use client";

import Image from "next/image";
import { type ReactNode, useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { DownloadSimple } from "@/components/icons/DownloadSimple";
import type { Industry } from "../../lib/cv-data";
import { RESUME_SECTORS, resumeHref } from "../../lib/resume-files";
import pdfIcon from "../../app/PDF.svg";

/** Longest of the `.email-sheet[data-closing]` exits in globals.css (the mobile
 *  sheet slide, 260ms), plus a frame so the panel is never torn down mid-animation. */
const EXIT_MS = 280;

/**
 * "Download resume" trigger + modal. The modal lays the three sector resumes
 * out side by side, each one a download link, so a visitor takes the one they
 * want in one click (Rahul, 4 November 2026). Until then it was a sector picker
 * over one preview and one Download button. The PDFs are pre-rendered into
 * `public/resume/` by `scripts/generate-cv-pdfs.mjs`, so each download is a
 * plain file link and no PDF library reaches the client bundle.
 *
 * `titles` is each resume's title line, from cv-data, passed in by the server
 * component that mounts this, so the whole CV record stays out of the client
 * bundle.
 *
 * `triggerClassName`/`triggerLabel` let the host style the trigger to fit its
 * surface (a full-width card button, a subtle inline link, etc.).
 */
export default function ResumeDownloadModal({
  titles,
  triggerLabel = "Download resume",
  triggerClassName = "brutal-btn text-center w-full",
}: {
  titles: Record<Industry, string>;
  triggerLabel?: ReactNode;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const exitTimer = useRef<number | null>(null);

  // Reopening mid-exit cancels the exit rather than racing its unmount.
  const openModal = useCallback(() => {
    if (exitTimer.current !== null) {
      clearTimeout(exitTimer.current);
      exitTimer.current = null;
    }
    setClosing(false);
    setOpen(true);
  }, []);

  /**
   * Flag the exit, then unmount once it has played. Dropping the portal on the
   * click frame is what made dismissal a hard cut while opening was animated.
   * Reduced motion skips the wait, since the CSS exit is suppressed there too.
   */
  const close = useCallback(() => {
    if (exitTimer.current !== null) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    exitTimer.current = window.setTimeout(
      () => {
        exitTimer.current = null;
        setOpen(false);
        setClosing(false);
      },
      instant ? 0 : EXIT_MS
    );
  }, []);

  useEffect(
    () => () => {
      if (exitTimer.current !== null) clearTimeout(exitTimer.current);
    },
    []
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  return (
    <>
      <button type="button" onClick={openModal} className={triggerClassName}>
        {triggerLabel}
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Download resume"
            className={`fixed inset-0 z-[10001] flex items-end justify-center p-0 sm:items-center sm:p-4${
              // The panel is still on screen while it animates out, but it is on
              // its way to gone, so it must stop swallowing clicks immediately.
              closing ? " pointer-events-none" : ""
            }`}
          >
            {/* Scrim */}
            <div
              onClick={close}
              data-closing={closing ? "" : undefined}
              className="email-scrim absolute inset-0 bg-black/40"
              aria-hidden="true"
            />

            {/* Panel, bottom sheet on mobile, centered card on desktop.
                `corner-shape: squircle` is the same continuous-curvature corner
                the headshot frame uses, and at these radii it is worth having:
                the seam where a plain circular arc meets the straight edge is
                visible against the sheet's border. Chromium-only today, and the
                fallback everywhere else is the circular arc this already had. */}
            <div
              data-closing={closing ? "" : undefined}
              className="email-sheet relative z-10 flex w-full flex-col gap-5 rounded-t-2xl border-t border-[var(--border-color)] bg-[var(--surface-color)] p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-lg [corner-shape:squircle] sm:max-w-lg sm:rounded-xl sm:border sm:pb-6"
            >
              {/* Grabber, mobile bottom-sheet affordance */}
              <div
                aria-hidden
                className="mx-auto -mt-1 mb-1 h-1 w-9 rounded-full bg-[var(--border-color)] sm:hidden"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold tracking-tight">Download a resume</h3>
                  <p className="text-sm text-[var(--text-secondary)] text-balance">
                    Pick the sector you hire for. Each one-page resume leads with the summary and skills for that sector.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* The three resumes side by side, each tile one download link.
                  On a phone the sheet is narrow, so they stack as rows: the
                  document, its name, then the Download pill. */}
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {RESUME_SECTORS.map((sector) => (
                  <li key={sector.value}>
                    <a
                      href={resumeHref(sector.value)}
                      download
                      onClick={close}
                      aria-label={`Download the ${sector.label} resume, PDF`}
                      className="group/tile flex h-full items-center gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] p-3 transition-colors hover:border-[color-mix(in_srgb,var(--text-secondary)_60%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:scale-[1.02] sm:flex-col sm:gap-3 sm:p-4 sm:text-center"
                    >
                      <span className="relative h-[70px] w-14 shrink-0 transition-transform duration-300 ease-out group-hover/tile:-translate-y-0.5 sm:h-[100px] sm:w-20">
                        <Image
                          src={pdfIcon}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-contain drop-shadow-sm"
                          aria-hidden
                        />
                        <span className="absolute bottom-[14%] right-[15%] font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-[color-mix(in_srgb,var(--text-secondary)_70%,transparent)] sm:text-[10px]">
                          {sector.badge}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-[var(--text-primary)]">
                          {sector.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-[var(--text-secondary)] text-balance">
                          {titles[sector.value]}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors group-hover/tile:border-[var(--text-primary)] group-hover/tile:bg-[var(--text-primary)] group-hover/tile:text-[var(--bg-color)]">
                        <DownloadSimple size={12} weight="bold" aria-hidden />
                        Download
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
