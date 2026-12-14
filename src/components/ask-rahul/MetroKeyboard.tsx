"use client";

import { useState, type PointerEvent } from "react";
import { MetroIcon } from "@/components/minimal/icons/MetroIcon";
import styles from "./MetroKeyboard.module.css";

/* Ask Rahul's own keyboard on phones (28 November 2026, Rahul's pick after
   the YamDs AppBar "own keyboard" study). Windows Phone kept its app bar at
   the bottom and opened the keyboard above it, so cancel and done sat under
   the thumb. A web page cannot sit under the phone's own keyboard, so on the
   minimal site the question field takes inputmode="none" and this keyboard
   types into it: square keys, then ✕ cancel and ✓ send below them.

   The cost, accepted: no autocorrect, swipe typing, voice input, emoji or
   other languages, which the phone's keyboard brings. A hardware keyboard
   and screen readers still work, because the field stays a real field.
   Keys keep the focus in the field (pointerdown is cancelled), so the caret
   stays where the visitor put it. */

const LAYOUTS = {
  letters: [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["&123", ",", "space", ".", "?"],
  ],
  numbers: [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    ["@", "#", "$", "&", "-", "+", "(", ")", "/"],
    ["!", "'", '"', ":", ";", "%", "*", "_", "⌫"],
    ["abc", ",", "space", ".", "?"],
  ],
} as const;

const NAMES: Record<string, string> = {
  "⇧": "Shift",
  "⌫": "Delete",
  "&123": "Numbers and symbols",
  abc: "Letters",
  space: "Space",
};

const WIDE = new Set(["⇧", "⌫", "&123", "abc"]);

type Props = {
  onType: (text: string) => void;
  onDelete: () => void;
  onSend: () => void;
  onCancel: () => void;
  canSend: boolean;
  disabled?: boolean;
  /** The field is empty: the next letter starts the question, so a capital. */
  empty: boolean;
};

export default function MetroKeyboard({ onType, onDelete, onSend, onCancel, canSend, disabled, empty }: Props) {
  const [layout, setLayout] = useState<keyof typeof LAYOUTS>("letters");
  const [shift, setShift] = useState(empty);
  const [wasEmpty, setWasEmpty] = useState(empty);

  // A question starts with a capital: shift comes back on when the field empties.
  if (empty !== wasEmpty) {
    setWasEmpty(empty);
    if (empty) setShift(true);
  }

  function press(key: string) {
    if (key === "⇧") return setShift((on) => !on);
    if (key === "&123" || key === "abc") return setLayout(key === "abc" ? "letters" : "numbers");
    if (key === "⌫") return onDelete();
    if (key === "space") return onType(" ");
    const letter = /^[a-z]$/.test(key);
    onType(letter && shift ? key.toUpperCase() : key);
    if (letter && shift) setShift(false);
  }

  // Keep the focus (and the caret) in the field while a key is pressed.
  const keepFocus = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) event.preventDefault();
  };

  return (
    <div className={styles.keyboard} role="group" aria-label="Keyboard" onPointerDown={keepFocus}>
      {LAYOUTS[layout].map((keys, row) => (
        <div key={`${layout}-${row}`} className={`${styles.row} ${row === 1 ? styles.inset : ""}`}>
          {keys.map((key) => (
            <button
              key={key}
              type="button"
              disabled={disabled}
              data-ui-sound="none"
              aria-label={NAMES[key]}
              aria-pressed={key === "⇧" ? shift : undefined}
              onClick={() => press(key)}
              className={`${styles.key} ${WIDE.has(key) ? styles.wide : ""} ${key === "space" ? styles.space : ""}`}
            >
              {key === "space" ? "space" : shift && /^[a-z]$/.test(key) ? key.toUpperCase() : key}
            </button>
          ))}
        </div>
      ))}
      <div className={styles.bar}>
        <button type="button" aria-label="Cancel" onClick={onCancel} className={styles.ring}>
          <MetroIcon name="close" size={22} aria-hidden />
        </button>
        <button type="button" aria-label="Send" onClick={onSend} disabled={!canSend} className={styles.ring}>
          <MetroIcon name="check" size={22} aria-hidden />
        </button>
      </div>
    </div>
  );
}
