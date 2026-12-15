"use client";

import { useEffect, useState } from "react";
import Showcase from "@/components/showcase/Showcase";
import { screens } from "./screens";
import styles from "./telecom.module.css";

type Target = [
  slug: string,
  left: number,
  top: number,
  width: number,
  height: number,
];
const navigation: Target[] = [
  ["dashboard", 40, 102, 191, 43],
  ["loading", 40, 149, 191, 44],
  ["network-summary", 40, 253, 191, 50],
  ["youth-opportunity", 40, 310, 191, 50],
  ["revenue-update", 40, 372, 191, 50],
  ["plan-distribution", 40, 493, 191, 50],
  ["target-segment", 40, 614, 191, 50],
  ["network-configuration", 40, 680, 191, 44],
];
// Figma's suggestion bubbles are repeated as history on later screens.
const suggestions: Record<string, [number, number, number, number]> = {
  "network-summary": [1010, 590, 96, 38],
  "alarm-report": [369, 647, 216, 42],
  "revenue-update": [369, 648, 228, 48],
  "youth-opportunity": [359, 580, 304, 48],
  "target-segment": [1014, 418, 96, 45],
  "age-range": [1014, 298, 96, 45],
  "recommended-plan": [320, 646, 378, 54],
  "network-configuration": [1011, 381, 96, 44],
  "launch-approval": [1020, 637, 96, 40],
};
const advance = (index: number) => screens[(index + 1) % screens.length];

function Scene({ index }: { index: number }) {
  const { View, slug } = screens[index];
  const [dismissed, dismiss] = useState(false);
  const [query, setQuery] = useState("");
  const next = advance(index);
  const matches = screens.filter((s) =>
    (s.title + " " + s.group)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "Enter" &&
        !e.repeat &&
        e.target === document.body &&
        !e.altKey &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        e.preventDefault();
        location.hash = next.slug;
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [next]);

  useEffect(() => {
    if (slug !== "loading" || query) return;
    const timer = setTimeout(() => location.replace("#network-summary"), 4200);
    return () => clearTimeout(timer);
  }, [slug, query]);
  const jump = (target: Target, i: number) => {
    const [to, left, top, width, height] = target;
    return (
      <a
        key={i}
        className={styles.link}
        aria-label={screens.find((s) => s.slug === to)?.title}
        style={{ left, top, width, height }}
        href={"#" + to}
      />
    );
  };
  const suggested = suggestions[slug];
  return (
    <div className={styles.scene} data-dismissed={dismissed}>
      <View />
      {navigation.map(jump)}
      <form
        className={styles.search}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim() && matches[0]) {
            location.hash = matches[0].slug;
            setQuery("");
          }
        }}
      >
        <input
          aria-label="Search Telecom AI screens"
          value={query}
          placeholder="Search."
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              setQuery("");
              e.currentTarget.blur();
            }
          }}
        />
        {query.trim() && (
          <div className={styles.results}>
            {matches.length ? (
              matches.map((s) => (
                <a key={s.id} href={"#" + s.slug} onClick={() => setQuery("")}>
                  {s.title}
                </a>
              ))
            ) : (
              <p>No matching screens</p>
            )}
          </div>
        )}
      </form>
      {index === 0 && (
        <>
          {!dismissed && (
            <>
              <a
                aria-label="Sure"
                className={styles.link}
                href="#loading"
                style={{ left: 1099, top: 742, width: 98, height: 40 }}
              />
              <button
                aria-label="Remind me later"
                className={styles.link}
                onClick={() => dismiss(true)}
                style={{ left: 1242, top: 742, width: 148, height: 40 }}
              />
            </>
          )}
          <button
            className={styles.link}
            aria-label="Toggle assistant"
            style={{ left: 1438, top: 767, width: 52, height: 51 }}
            onClick={() => dismiss(!dismissed)}
          />
        </>
      )}
      {slug === "network-summary" && (
        <a
          className={styles.link}
          aria-label="See Detailed Report"
          href="#alarm-report"
          style={{ left: 326, top: 430, width: 195, height: 46 }}
        />
      )}
      {index === 1 && (
        <a
          href="#network-summary"
          className={styles.link}
          aria-label="Open network summary"
          style={{ left: 281, top: 127, width: 950, height: 662 }}
        />
      )}
      {index >= 2 && (
        <a
          href={"#" + next.slug}
          aria-label={"Continue to " + next.title}
          className={styles.link}
          style={{
            left: index < 6 ? 319 : 298,
            top: 710,
            width: index < 6 ? 799 : 827,
            height: 55,
          }}
        />
      )}
      {suggested && (
        <a
          href={"#" + next.slug}
          aria-label={next.title}
          className={styles.link}
          style={{
            left: suggested[0],
            top: suggested[1],
            width: suggested[2],
            height: suggested[3],
          }}
        />
      )}
    </div>
  );
}
const views = screens.map(({ id, title, slug, group }, index) => ({
  id,
  title,
  slug,
  group,
  View: () => <Scene index={index} />,
}));
export default function Telecom() {
  return <Showcase name="Telecom AI" screens={views} height={844} />;
}
