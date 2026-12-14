"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isMinimalRoute } from "@/lib/site-chrome";
import { MetroCheck, MetroCopy, MetroMail } from "./minimal/icons/adapters";
import { Check } from "@/components/icons/Check";
import { Copy } from "@/components/icons/Copy";
import { EnvelopeSimple } from "@/components/icons/EnvelopeSimple";
import { uiSound } from "../lib/ui-sound";
import IconSwap from "@/components/ui/IconSwap";

const DEFAULT_TRIGGER_CLASS =
  "inline-flex items-center gap-1 rounded-sm text-current transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)]";

type Choice = {
  label: string;
  hint?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
};

function gmailComposeUrl(email: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
}

function outlookComposeUrl(email: string) {
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}`;
}

/**
 * Inline email control. Renders the address as a clickable chip; clicking
 * opens a small menu (copy, Gmail web compose, Outlook web compose, system
 * mail app) instead of the browser's "Open Mail?" OS dialog.
 */
export default function EmailComposeMenu({
  email,
  triggerClassName = DEFAULT_TRIGGER_CLASS,
  wrapperClassName = "relative inline-block",
  opens = "down",
  children,
}: {
  email: string;
  /** Override the trigger button classes (e.g. a full-width mobile row). */
  triggerClassName?: string;
  /** Override the wrapper classes. Must stay position-relative on desktop
   *  (sm:relative) so the anchored popover positions correctly. */
  wrapperClassName?: string;
  /** Custom trigger content. Defaults to the email address. */
  children?: ReactNode;
  /** Where the desktop popover opens: below the trigger (default), or above
   *  it, for a trigger near the foot of the screen. Phones always get the
   *  bottom sheet. */
  opens?: "down" | "up";
}) {
  const minimal = isMinimalRoute(usePathname());
  const CheckIcon = minimal ? MetroCheck : Check;
  const CopyIcon = minimal ? MetroCopy : Copy;
  const MailIcon = minimal ? MetroMail : EnvelopeSimple;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // Bumped on every successful copy so the reset timer re-arms even while the
  // "Copied" state is already showing.
  const [copyTick, setCopyTick] = useState(0);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Auto-hide the "Copied" confirmation. State-driven (not a ref-held timeout)
  // so the timer is owned by React and cleaned up on unmount.
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied, copyTick]);

  // Close on click-outside + Esc while the menu is open.
  useEffect(() => {
    if (!open) return;

    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        // Return focus to the trigger so keyboard nav resumes from the chip
        // rather than dropping to <body>.
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);

    // On mobile the menu is a bottom sheet — lock background scroll while open.
    const isMobileSheet = window.matchMedia("(max-width: 639px)").matches;
    const prevOverflow = document.body.style.overflow;
    if (isMobileSheet) document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
      if (isMobileSheet) document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const copyToClipboard = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        // legacy fallback for browsers without async clipboard
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setCopyTick((t) => t + 1);
      void uiSound.play("success");
    } catch {
      setCopied(false);
      void uiSound.play("fail");
    }
  };

  const choices: Choice[] = [
    {
      label: copied ? "Copied" : "Copy email",
      hint: email,
      onClick: () => {
        void copyToClipboard();
      },
    },
    {
      label: "Compose in Gmail",
      hint: "mail.google.com",
      href: gmailComposeUrl(email),
      external: true,
    },
    {
      label: "Compose in Outlook",
      hint: "outlook.live.com",
      href: outlookComposeUrl(email),
      external: true,
    },
    {
      label: "Open in default mail app",
      hint: "mailto:",
      href: `mailto:${email}`,
    },
  ];

  return (
    <span ref={wrapRef} className={wrapperClassName}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={triggerClassName}
      >
        {children ?? email}
      </button>

      {open && (
        <>
          {/* Mobile scrim, taps outside the sheet dismiss it. Desktop uses the
              document-level click-outside handler instead (no scrim). */}
          <div
            aria-hidden
            onClick={() => setOpen(false)}
            className="email-scrim fixed inset-0 z-[10000] bg-black/40 sm:hidden"
          />
          <div
            role="menu"
            className={
              opens === "up"
                ? "email-sheet fixed inset-x-0 bottom-0 z-[10001] w-full overflow-hidden rounded-t-2xl border-t border-[var(--border-color)] bg-[var(--surface-color)] pb-[env(safe-area-inset-bottom)] shadow-lg sm:absolute sm:inset-x-auto sm:top-auto sm:left-0 sm:bottom-full sm:mb-2 sm:w-[360px] sm:max-w-[calc(100vw-2rem)] sm:rounded-lg sm:border sm:pb-0"
                : "email-sheet fixed inset-x-0 bottom-0 z-[10001] w-full overflow-hidden rounded-t-2xl border-t border-[var(--border-color)] bg-[var(--surface-color)] pb-[env(safe-area-inset-bottom)] shadow-lg sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-full sm:mt-2 sm:w-[360px] sm:max-w-[calc(100vw-2rem)] sm:rounded-lg sm:border sm:pb-0"
            }
          >
            {/* Grabber handle, mobile bottom-sheet affordance. */}
            <div
              aria-hidden
              className="mx-auto mb-1 mt-2 h-1 w-9 rounded-full bg-[var(--border-color)] sm:hidden"
            />
            <div className="flex flex-col gap-0.5 border-b border-[var(--border-color)] px-4 py-2.5 sm:px-3 sm:py-2">
              <span className="text-sm font-semibold text-[var(--text-primary)]">Get in touch</span>
              <span className="flex items-center gap-1.5 truncate text-[12px] font-mono text-[var(--text-secondary)]">
                <MailIcon size={minimal ? 16 : 12} weight="bold" className="shrink-0" aria-hidden />
                {email}
              </span>
            </div>
          <ul className="flex flex-col py-1">
            {choices.map((choice) => {
              const isCopyChoice = !choice.href;
              const content = (
                <span className="flex w-full items-center justify-between gap-3">
                  <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[var(--text-primary)]">
                    {isCopyChoice && (
                      <span className={copied ? "text-emerald-500" : "text-[var(--text-secondary)]"}>
                        <IconSwap showAlt={copied} size={minimal ? 16 : 12} base={<CopyIcon size={minimal ? 16 : 12} />} alt={<CheckIcon size={minimal ? 16 : 12} />} />
                      </span>
                    )}
                    {choice.label}
                  </span>
                  {choice.hint && (
                    <span className="truncate text-[11px] font-mono text-[var(--text-secondary)]">
                      {choice.hint}
                    </span>
                  )}
                </span>
              );

              if (choice.href) {
                return (
                  <li key={choice.label}>
                    <a
                      href={choice.href}
                      target={choice.external ? "_blank" : undefined}
                      rel={choice.external ? "noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      role="menuitem"
                      className="block px-4 py-3 transition-colors hover:bg-[var(--bg-color)] sm:px-3 sm:py-2"
                    >
                      {content}
                    </a>
                  </li>
                );
              }

              return (
                <li key={choice.label}>
                  <button
                    type="button"
                    data-ui-sound="none"
                    onClick={() => {
                      choice.onClick?.();
                      // Stay open after copy so the user sees the confirmation.
                    }}
                    role="menuitem"
                    className="block w-full text-left px-4 py-3 transition-colors hover:bg-[var(--bg-color)] sm:px-3 sm:py-2"
                  >
                    {content}
                  </button>
                </li>
              );
            })}
          </ul>

            {/* Hairline tail toward the trigger, desktop popover only. */}
            <div
              aria-hidden
              className={
                opens === "up"
                  ? "pointer-events-none absolute -bottom-1 left-4 hidden h-2 w-2 rotate-45 border-r border-b border-[var(--border-color)] bg-[var(--surface-color)] sm:block"
                  : "pointer-events-none absolute -top-1 left-4 hidden h-2 w-2 rotate-45 border-l border-t border-[var(--border-color)] bg-[var(--surface-color)] sm:block"
              }
            />
          </div>
        </>
      )}
    </span>
  );
}
