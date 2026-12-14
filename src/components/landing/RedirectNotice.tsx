"use client";

import { useEffect, useRef, useState } from "react";
import { Notebook } from "@/components/icons/Notebook";
import Toast from "@/components/Toast";

/**
 * Says why a visitor is on the home page when an old link sent them here.
 *
 * Notes came off the site in October 2026 (docs/archive/notes.md), and every
 * /notes URL now redirects to `/#from-notes` (src/lib/redirects.ts). Landing on
 * the home page with no word of why reads as a broken link, so this toast says
 * what happened in one line. Shared links to notes live on in posts and chats,
 * which is why the redirect exists at all.
 *
 * The signal is a URL fragment, read on the client: the server never sees a
 * fragment, so the landing is the same prerendered HTML for everyone. (Why not
 * a query parameter is in src/lib/redirects.ts.) It is then removed from the
 * address bar, so a reload, a bookmark or a copied link does not show the
 * toast again.
 *
 * To add another archived section, add its key to MESSAGES and point its
 * redirect at `/#from-<key>`.
 */

const FRAGMENT_PREFIX = "#from-";

const MESSAGES: Record<string, string> = {
  notes: "I removed Notes, so I brought you to the home page.",
};

/* A short delay so the toast enters after the page's own entrance, not under
   it; then long enough to read twice. */
const SHOW_AFTER_MS = 600;
const VISIBLE_FOR_MS = 6000;

export default function RedirectNotice() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  /* Read once and kept. In development React runs this effect twice, and the
     second run would find the fragment already gone from the address bar. */
  const fromRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const { pathname, search, hash } = window.location;
    if (fromRef.current === undefined) {
      fromRef.current = hash.startsWith(FRAGMENT_PREFIX) ? hash.slice(FRAGMENT_PREFIX.length) : null;
    }
    const key = fromRef.current;
    const text = key ? MESSAGES[key] : undefined;
    if (!text) return;

    if (hash.startsWith(FRAGMENT_PREFIX)) {
      window.history.replaceState(window.history.state, "", `${pathname}${search}`);
    }

    /* The toast is already mounted, hidden, so setting both here plays its
       entrance rather than popping it in. */
    const show = window.setTimeout(() => {
      setMessage(text);
      setVisible(true);
    }, SHOW_AFTER_MS);
    const hide = window.setTimeout(() => setVisible(false), SHOW_AFTER_MS + VISIBLE_FOR_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  /* On desktop the landing's Ask bar holds the bottom of the screen, about
     120px of it, so the toast sits above it rather than behind it. */
  return (
    <Toast
      visible={visible}
      offsetClassName="bottom-28 sm:bottom-40"
      icon={<Notebook size={16} weight="fill" aria-hidden="true" />}
    >
      {message}
    </Toast>
  );
}
