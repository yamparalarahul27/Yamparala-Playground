"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isMinimalRoute } from "@/lib/site-chrome";
import { openAskRahul } from "@/lib/ask-rahul-events";
import { useMinimalSettingsSlot } from "./MinimalSettingsSlot";
import { useMinimalWork } from "./MinimalWorkContext";
import { MetroIcon } from "./icons/MetroIcon";
import { MinimalLink } from "./MinimalNavigation";

/** Persistent phone chrome, outside both the source scene and its departure copy.

    The Metro bar, thumb first (28 November 2026, Rahul, from the YamDs AppBar
    studies in docs/yamds/components/AppBar):
    - Closed: three rings in equal slots, home, let's talk and ···, centred as
      one group and 92px apart. Labels stay hidden, as in Metro.
    - Open (···): the rings stay at the bottom, under the thumb, and the menu
      rises above them, the most-used items nearest the thumb. Let's talk
      steps out of the bar (it waits as the menu's last item, in the accent),
      so home and ⌄ minimise settle as a centred pair. The page behind dims;
      a tap on it, Escape or Back closes the menu.
    - On the home page home goes to "hello"; elsewhere it goes home. While the
      work list is open, the first ring is Back to the tiles.
    - A page may add its own commands to the menu, just above let's talk and
      under a hairline (30 November 2026, YamDs AppBar "a page's own command").
      They arrive through the settings context's page slot; a tap on one
      minimises the menu, as the site's own items do. */
export default function MinimalAppBar() {
  const pathname = usePathname();
  const work = useMinimalWork();
  const settings = useMinimalSettingsSlot();
  const [expanded, setExpanded] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const home = pathname === "/";

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!bar.current?.contains(event.target as Node)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setExpanded(false); more.current?.focus(); }
    }
    const close = () => setExpanded(false);
    if (!expanded) return;
    window.addEventListener("popstate", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("popstate", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  // A page's own items are portalled in from its own tree, so React's onClick
  // here would never see them: listen on the slot itself.
  const pageSlot = settings?.pageTarget;
  useEffect(() => {
    if (!pageSlot) return;
    const minimise = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest("a, button")) setExpanded(false);
    };
    pageSlot.addEventListener("click", minimise);
    return () => pageSlot.removeEventListener("click", minimise);
  }, [pageSlot]);

  if (!isMinimalRoute(pathname)) return null;
  const close = () => setExpanded(false);
  const talk = home ? (
    <a href="#minimal-contact" onClick={close}>let’s talk</a>
  ) : (
    <MinimalLink href="/#minimal-contact" direction="back" onClick={close}>let’s talk</MinimalLink>
  );
  return (
    <nav ref={bar} className="minimal-app-bar" aria-label="Page actions" data-expanded={expanded || undefined}>
      <div className="minimal-app-bar-scrim" aria-hidden="true" onClick={close} />
      {/* The menu sits above the rings and opens upward: least used at the top,
          let's talk at the bottom, nearest the thumb. */}
      <div id="minimal-app-bar-menu" className="minimal-app-bar-menu" inert={!expanded}>
        <div className="minimal-app-bar-menu-inner">
          <div ref={settings?.mount} className="minimal-app-bar-settings" />
          <Link href="/md" onClick={close}>how i work</Link>
          <button type="button" onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); close(); openAskRahul(); }}>ask rahul</button>
          <Link href="/cv" aria-current={pathname === "/cv" ? "page" : undefined} onClick={close}>cv</Link>
          {home ? <a href="#minimal-selected" onClick={close}>work</a> : <MinimalLink href="/#minimal-selected" direction="back" onClick={close}>work</MinimalLink>}
          <div ref={settings?.mountPage} className="minimal-app-bar-page" />
          <span className="minimal-app-bar-talk-item">{talk}</span>
        </div>
      </div>
      <div className="minimal-app-bar-row">
        {home && work?.listOpen ? (
          <button type="button" aria-label="Back to work tiles" onClick={() => { close(); work.controllerRef.current?.back(); }}>
            <span className="minimal-app-bar-ring"><MetroIcon name="arrowLeft" size={22} /></span><span className="minimal-app-bar-label">back</span>
          </button>
        ) : home ? (
          <a aria-label="Home" href="#minimal-hello" onClick={close}>
            <span className="minimal-app-bar-ring"><MetroIcon name="home" size={22} /></span><span className="minimal-app-bar-label">home</span>
          </a>
        ) : (
          <MinimalLink aria-label="Home" href="/" direction="back" onClick={close}>
            <span className="minimal-app-bar-ring"><MetroIcon name="home" size={22} /></span><span className="minimal-app-bar-label">home</span>
          </MinimalLink>
        )}
        {home ? (
          <a className="minimal-app-bar-talk" aria-label="Let’s talk" href="#minimal-contact" onClick={close} tabIndex={expanded ? -1 : undefined}>
            <span className="minimal-app-bar-ring"><MetroIcon name="chat" size={22} /></span><span className="minimal-app-bar-label">let’s talk</span>
          </a>
        ) : (
          <MinimalLink className="minimal-app-bar-talk" aria-label="Let’s talk" href="/#minimal-contact" direction="back" onClick={close} tabIndex={expanded ? -1 : undefined}>
            <span className="minimal-app-bar-ring"><MetroIcon name="chat" size={22} /></span><span className="minimal-app-bar-label">let’s talk</span>
          </MinimalLink>
        )}
        <button ref={more} type="button" aria-label={expanded ? "Minimise the menu" : "More page actions"} aria-expanded={expanded} aria-controls="minimal-app-bar-menu" onClick={() => setExpanded(!expanded)}>
          <span className="minimal-app-bar-ring minimal-app-bar-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="minimal-app-bar-label">{expanded ? "minimise" : "more"}</span>
        </button>
      </div>
    </nav>
  );
}
