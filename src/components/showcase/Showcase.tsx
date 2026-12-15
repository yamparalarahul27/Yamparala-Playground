"use client";

import { DeviceMobile, ArrowLeft, ArrowRight, ArrowUpLeft, CaretUp, CaretDown } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ComponentType } from "react";
import styles from "./showcase.module.css";

type Screen = {
  id: number;
  title: string;
  slug: string;
  group: string;
  View: ComponentType;
  height?: number;
  width?: number;
};
function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

function currentScreen(screens: Screen[]) {
  return Math.max(0, screens.findIndex(s => s.slug === location.hash.slice(1)));
}

export default function Showcase({ screens, name, height: defaultHeight, width: defaultWidth = 1512, mobileHref, fitWidth = false, className = "" }: {
  screens: Screen[];
  name: string;
  mobileHref?: string;
  height: number;
  width?: number;
  fitWidth?: boolean;
  className?: string;
}) {
  const groups = Array.from(new Set(screens.map(s => s.group)));
  const index = useSyncExternalStore(subscribe, () => currentScreen(screens), () => 0);
  const { View, title, height = defaultHeight, width = defaultWidth } = screens[index];
  const stage = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [actualSize, setActualSize] = useState(false);

  useEffect(() => {
    const element = stage.current!;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const fit = Math.min(contentRect.width / width, fitWidth ? Infinity : contentRect.height / height);
      element.style.setProperty("--fit", String(fit));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [height, width, fitWidth]);

  useEffect(() => {
    stage.current?.scrollTo(0, 0);
    function navigate(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") setHidden(value => !value);
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const next = screens[index + (event.key === "ArrowLeft" ? -1 : 1)];
        if (next) location.hash = next.slug;
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [index, screens]);

  return (
    <main className={styles.viewer}>
      <div ref={stage} className={styles.stage}>
        <section aria-label={title} className={styles.frame + " " + className} style={{ width, height, zoom: actualSize ? 1 : undefined }}>
          <View />
        </section>
      </div>
      {hidden ? (
        <button className={styles.reveal} onClick={() => setHidden(false)} aria-label="Show screen controls"><CaretUp size={18} aria-hidden /></button>
      ) : (
        <nav aria-label={name + " design screens"} className={styles.controls}>
          <Link href="/" aria-label="Return to Playground"><ArrowUpLeft size={18} aria-hidden /> <span>Playground</span></Link>
          {mobileHref && <Link href={mobileHref} aria-label="Mobile screens"><DeviceMobile size={18} aria-hidden /><span>Mobile</span></Link>}
          <button aria-label="Previous screen" disabled={!index} onClick={() => location.hash = screens[index - 1].slug}><ArrowLeft size={18} aria-hidden /></button>
          <select aria-label="Choose screen" value={screens[index].slug} onChange={e => location.hash = e.target.value}>
            {groups.map(group => <optgroup key={group} label={group}>
              {screens.map((screen, n) => screen.group === group &&
                <option key={screen.id} value={screen.slug}>{String(n + 1).padStart(2,"0")} / {screens.length}　{screen.title}</option>)}
            </optgroup>)}
          </select>
          <button aria-label="Next screen" disabled={index === screens.length - 1} onClick={() => location.hash = screens[index + 1].slug}><ArrowRight size={18} aria-hidden /></button>
          <button onClick={() => setActualSize(!actualSize)} title="Toggle actual size">{actualSize ? "Fit" : "100%"}</button>
          <button onClick={() => setHidden(true)} aria-label="Hide screen controls" title="Hide controls (Esc)"><CaretDown size={18} aria-hidden /></button>
        </nav>
      )}
    </main>
  );
}
