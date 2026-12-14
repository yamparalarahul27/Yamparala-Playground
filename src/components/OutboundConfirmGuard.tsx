"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { Warning } from "@/components/icons/Warning";
import { getOutboundConfirm, type OutboundConfirm } from "../lib/outbound-confirms";

interface PendingLink {
  href: string;
  newTab: boolean;
  confirm: OutboundConfirm;
}

/**
 * Global guard for flagged outbound links. Mounted once in the root layout, it
 * listens (capture phase, so it wins over React/Next click handlers) for clicks
 * on any anchor whose href is registered in `outbound-confirms.ts`, cancels the
 * navigation, and shows a per-link confirmation modal. On "Open anyway" it
 * performs the navigation the anchor would have. Unflagged links are untouched.
 *
 * Because it keys off the rendered <a> href, a flagged link is covered wherever
 * it appears (landing, /wiki, app pages) with no per-surface wiring.
 */
export default function OutboundConfirmGuard() {
  const [pending, setPending] = useState<PendingLink | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Let modified / non-primary clicks through — the visitor is explicitly
      // choosing new-tab/window behavior, and we don't want to hijack that.
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      const rawHref = anchor?.getAttribute("href");
      const confirm = getOutboundConfirm(rawHref);
      if (!anchor || !confirm) return;

      e.preventDefault();
      e.stopPropagation();
      setPending({
        href: anchor.href, // resolved absolute URL
        newTab: anchor.target === "_blank",
        confirm,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = useCallback(() => setPending(null), []);

  const proceed = useCallback(() => {
    setPending((current) => {
      if (!current) return null;
      if (current.newTab) {
        window.open(current.href, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = current.href;
      }
      return null;
    });
  }, []);

  useEffect(() => {
    if (!pending) return;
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
  }, [pending, close]);

  if (!pending) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pending.confirm.title}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      {/* Scrim */}
      <div
        onClick={close}
        className="absolute inset-0 bg-black/40 animate-enter"
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="brutal-card relative z-10 w-full max-w-md bg-[var(--surface-color)] p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Warning
                size={18}
                weight="fill"
                className="shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-lg font-bold tracking-tight">{pending.confirm.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] text-balance">
              {pending.confirm.body}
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={close}
            className="flex-1 inline-flex items-center justify-center rounded-md border border-[var(--border-color)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-colors active:scale-[1.03]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={proceed}
            className="brutal-btn flex-1 inline-flex items-center justify-center gap-1.5"
          >
            {pending.confirm.proceedLabel ?? "Open anyway"}
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
