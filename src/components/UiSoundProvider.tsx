"use client";

import { useEffect } from "react";
import { uiSound, type UiSoundName } from "../lib/ui-sound";

const INTERACTIVE = 'button, [role="button"], a[href]';
const SOUND_NAMES: UiSoundName[] = ["click", "whoosh", "success", "fail", "celebrate"];

function isSoundName(value: string): value is UiSoundName {
  return (SOUND_NAMES as string[]).includes(value);
}

// Mounts the site-wide sound layer: unlocks audio on the first gesture and
// plays a tick on every button/link press. Components opt out or override the
// cue with a `data-ui-sound` attribute ("none" | "whoosh" | "success" | "fail")
// on the interactive element or any ancestor.
export default function UiSoundProvider() {
  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      // Primary button / touch / pen only — ignore right + middle clicks.
      if (event.button !== 0) return;

      const target = event.target as Element | null;
      if (!target) return;

      // Explicit override wins, and is honored even on non-interactive elements.
      const override = target.closest<HTMLElement>("[data-ui-sound]");
      if (override) {
        const value = override.dataset.uiSound ?? "";
        if (value === "none" || value === "") return;
        if (isSoundName(value)) {
          void uiSound.play(value);
          return;
        }
      }

      const interactive = target.closest<HTMLElement>(INTERACTIVE);
      if (!interactive) return;
      if (
        (interactive as HTMLButtonElement).disabled ||
        interactive.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      void uiSound.play("click");
    }

    // First gesture of any kind unlocks the AudioContext (needed once per page).
    function unlockOnce() {
      uiSound.unlock();
    }

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerdown", unlockOnce, { once: true });
    window.addEventListener("keydown", unlockOnce, { once: true });

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
  }, []);

  return null;
}
