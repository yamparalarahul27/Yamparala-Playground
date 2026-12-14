import { useEffect, useState } from "react";
import { INTRO } from "./landing-intro";

/**
 * Whether the landing dock's entrance applies: the Ask button, the theme
 * pill and the settings button rising in, one after another, at the end of
 * the landing's entrance (Rahul, 4 November 2026).
 *
 * Only when the site first loads on the landing, since the dock's
 * components stay mounted across client navigations: taken from `onLanding`
 * at first mount and never again. And only until the entrance has played,
 * after which it turns off, so a later visit to the landing in the same
 * session neither replays it nor hides the dock while a delay runs.
 */
export function useDockIntro(onLanding: boolean) {
  const [intro, setIntro] = useState(onLanding);
  useEffect(() => {
    if (!intro) return;
    const done = window.setTimeout(() => setIntro(false), INTRO.dock + 2 * INTRO.dockStep + 1200);
    return () => window.clearTimeout(done);
  }, [intro]);
  return intro;
}
