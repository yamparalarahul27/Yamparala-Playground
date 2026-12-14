"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAnimatedTitle } from "@/hooks/useAnimatedTitle";
import { homeTabTitles } from "@/lib/rahul-index";

const HOME_TITLE_INTERVAL = 4000;

/* The previous homepage cycles through the home page's tab titles, as it
   did when it was the home page of hirahul.xyz. */
const HOME_PATH = "/previous-homepage";

const titles: Record<string, string> = {
  "/": "Playground · Yamparala Rahul",
  "/blossom": "Blossom · Yamparala Rahul",
  "/mello": "Mello's playground · Yamparala Rahul",
  "/gallery-wall": "Gallery Wall · Yamparala Rahul",
  "/interactive": "The interactive version · Yamparala Rahul",
};

const DEFAULT_TITLE = "Playground · Yamparala Rahul";

/* What the tab says while the visitor is on another one. A still line, not a
   ticker: a crawling version shipped first (October 2026) and read as odd in
   the tab strip, so it holds one message until the visitor comes back, and
   only the return animates. */
const AWAY_MESSAGE = "👋 Still here";

type NavigationIntent = {
  from: string;
  to: string;
};

function titleFor(pathname: string) {
  return titles[pathname] ?? DEFAULT_TITLE;
}

export default function TitleAnimator() {
  const pathname = usePathname();
  const [navigationIntent, setNavigationIntent] =
    useState<NavigationIntent | null>(null);
  const [homeTitleIndex, setHomeTitleIndex] = useState(0);
  const [away, setAway] = useState(false);

  // The intent wins only while the browser is still on the source route. Once
  // navigation commits, pathname becomes the source of truth without an effect.
  const intentPathname =
    navigationIntent?.from === pathname ? navigationIntent.to : pathname;

  useEffect(() => {
    const handleNavigationIntent = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      const link =
        target instanceof Element
          ? target.closest<HTMLAnchorElement>("a[href]")
          : null;

      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      ) {
        return;
      }

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname
      ) {
        return;
      }

      // Capture the destination before Next starts rendering it. This makes the
      // tab transition part of the click instead of an after-load correction.
      setNavigationIntent({
        from: window.location.pathname,
        to: url.pathname,
      });
    };

    document.addEventListener("click", handleNavigationIntent, true);
    return () =>
      document.removeEventListener("click", handleNavigationIntent, true);
  }, []);

  // A tab opened in the background mounts hidden, so read the state once here
  // rather than waiting for the first change.
  useEffect(() => {
    const sync = () => setAway(document.visibilityState === "hidden");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  // A layout effect so the away title is written in the same commit that
  // pauses useAnimatedTitle, before either can paint the other's frame.
  //
  // One write is not enough: Next streams the route's metadata <title> after
  // hydration, so a tab that loads in the background had its away title
  // replaced by the page title a moment later. While away, a
  // once-a-second check puts it back, writing only when something else has
  // changed it. Not a MutationObserver on the title: useAnimatedTitle records
  // why that froze the home page.
  useLayoutEffect(() => {
    if (!away) return;
    const hold = () => {
      if (document.title !== AWAY_MESSAGE) document.title = AWAY_MESSAGE;
    };
    hold();
    const interval = window.setInterval(hold, 1000);
    return () => window.clearInterval(interval);
  }, [away]);

  useEffect(() => {
    if (intentPathname !== HOME_PATH || away) return;

    const interval = window.setInterval(() => {
      setHomeTitleIndex((index) => (index + 1) % homeTabTitles.length);
    }, HOME_TITLE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [away, intentPathname]);

  const targetTitle =
    intentPathname === HOME_PATH
      ? homeTabTitles[homeTitleIndex]
      : titleFor(intentPathname);

  useAnimatedTitle(targetTitle, { paused: away });

  return null;
}
