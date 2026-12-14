"use client";

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import styles from "./MarkToggle.module.css";

export type MarkOption<T extends string> = {
  value: T;
  /** Read out, and shown on hover. */
  label: string;
  /** A hand-drawn mark (HandDrawnIcons.tsx). */
  icon: ReactNode;
};

/**
 * A row of hand-drawn marks, one of them chosen, with a knob that slides
 * under the chosen one. The role and theme controls are two of these side by side:
 * who the landing is for, and the theme (Settings.tsx). With no value yet,
 * there is no knob.
 *
 * A radio group: Tab enters on the chosen mark, and the arrow keys move the
 * choice.
 */
export default function MarkToggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly MarkOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  const index = value === null ? -1 : options.findIndex((option) => option.value === value);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = options[(Math.max(index, 0) + step + options.length) % options.length];
    onChange(next.value);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${next.value}"]`)?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={styles.group}
      data-has-value={index >= 0 ? "" : undefined}
      style={{ "--knob-index": Math.max(index, 0), "--count": options.length } as CSSProperties}
      onKeyDown={onKeyDown}
    >
      <span className={styles.knob} aria-hidden="true" />
      {options.map((option, i) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={i === index}
          aria-label={option.label}
          title={option.label}
          tabIndex={i === index || (index < 0 && i === 0) ? 0 : -1}
          data-value={option.value}
          className={styles.option}
          onClick={() => onChange(option.value)}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
}
