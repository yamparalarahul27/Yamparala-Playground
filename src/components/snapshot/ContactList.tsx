"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { Check } from "@/components/icons/Check";
import { Copy } from "@/components/icons/Copy";

import { copyText } from "@/lib/copy-text";

export type ContactEntry = {
  label: string;
  /** What gets copied, and what is shown. */
  value: string;
  /** Optional destination. Entries without one are copy-only. */
  href?: string;
};

/**
 * Contact rows on the 404, each copyable.
 *
 * Copy rather than only a link, because the useful action differs by row and by
 * person: a phone number wants to reach a keypad, an email often wants to reach a
 * CRM or a different mail client than the one `mailto:` would open, and a profile
 * URL wants pasting into a message. A row that only linked out served one of
 * those and quietly failed the rest.
 *
 * The confirmation is per row, keyed on the copied value, so copying a second
 * thing moves the tick rather than lighting up two rows at once.
 */
export default function ContactList({ entries }: { entries: ContactEntry[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const onCopy = useCallback(async (value: string) => {
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1600);
  }, []);

  return (
    <ul className="flex flex-col divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
      {entries.map((entry) => {
        const isCopied = copied === entry.value;
        return (
          <li
            key={entry.label}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5"
          >
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-3">
              <span className="w-20 shrink-0 text-[12px] text-[var(--text-secondary)]">
                {entry.label}
              </span>
              {entry.href ? (
                <a
                  href={entry.href}
                  target={entry.href.startsWith("http") ? "_blank" : undefined}
                  rel={entry.href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-1 break-all text-[14px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  {entry.value}
                  {entry.href.startsWith("http") && (
                    <ArrowUpRight size={12} weight="bold" aria-hidden />
                  )}
                </a>
              ) : (
                <span className="break-all text-[14px] font-medium text-[var(--text-primary)]">
                  {entry.value}
                </span>
              )}
            </span>

            <button
              type="button"
              onClick={() => onCopy(entry.value)}
              /* The label names the row, so a screen reader hears "Copy email"
                 rather than six identical "Copy" buttons in a list. */
              aria-label={`Copy ${entry.label.toLowerCase()}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-color)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {isCopied ? (
                <>
                  <Check size={11} weight="bold" aria-hidden />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={11} weight="bold" aria-hidden />
                  Copy
                </>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
