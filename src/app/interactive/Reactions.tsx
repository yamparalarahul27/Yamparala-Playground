"use client";

import { useEffect, useState } from "react";
import { Handshake } from "@/components/icons/Handshake";
import { Lightbulb } from "@/components/icons/Lightbulb";
import { SealCheck } from "@/components/icons/SealCheck";
import { Star } from "@/components/icons/Star";
import styles from "./interactive.module.css";

/**
 * Reactions on Rahul's comment slip in the Contact part of /interactive,
 * as rubber stamps (Rahul, 25 November 2026: "all the reactions will
 * become a stamp ... if I click on there, in the background ... like mail
 * card, the stamp will be added"). Each of the four is an ink stamp on the
 * slip; press one and it is stamped on the postcard behind the slip
 * (PostcardStamps); press it again to take it back. They were chips under
 * the comment (24 November 2026: "let's add real reactions here"). Since
 * the evening of 25 November 2026 they read as office and postal stamps,
 * professional ones (Rahul: "better reactions, which are professional and
 * cool"): APPROVED, FIRST CLASS, INSPIRED and LET'S TALK. They were Spark,
 * Wave, Love and Fire. They go with the visitor's postcard.
 *
 * The picks are this visitor's own, kept in their browser: the site has no
 * shared store, so nothing is counted across visitors, and no number is
 * made up. Shared counts need a small store (for example Cloudflare KV,
 * beside the Worker) and Rahul's go-ahead.
 */
const REACTIONS = [
  { id: "approved", label: "Approved" },
  { id: "first-class", label: "First class" },
  { id: "inspired", label: "Inspired" },
  { id: "talk", label: "Let's talk" },
] as const;

type ReactionId = (typeof REACTIONS)[number]["id"];

const STORAGE_KEY = "interactive-reactions";

/** Sent when a stamp is pressed: the picks now, and the one just added. */
const STAMPED = "interactive-stamped";
type Stamped = { picks: ReactionId[]; added: ReactionId | null };

function readPicks(): ReactionId[] {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id): id is ReactionId => REACTIONS.some((r) => r.id === id)) : [];
  } catch {
    return [];
  }
}

/** The names of the stamps this visitor pressed, to send with their
 *  postcard (Postcard.tsx). */
export function pickedStampLabels(): string[] {
  return readPicks().map((id) => REACTIONS.find((r) => r.id === id)?.label ?? id);
}

/** Each stamp's mark, in one weight, so the icon files stay small. */
function StampIcon({ id }: { id: ReactionId }) {
  switch (id) {
    case "approved":
      return <SealCheck size={22} weight="fill" />;
    case "first-class":
      return <Star size={22} weight="fill" />;
    case "inspired":
      return <Lightbulb size={22} weight="fill" />;
    case "talk":
      return <Handshake size={22} weight="fill" />;
  }
}

/** One ink stamp: a double ring in its own ink, the mark and the word. */
function InkStamp({ id, className, fresh }: { id: ReactionId; className?: string; fresh?: boolean }) {
  const label = REACTIONS.find((r) => r.id === id)?.label;
  return (
    <span
      className={`${styles.ink}${className ? ` ${className}` : ""}`}
      data-ink={id}
      data-fresh={fresh ? "" : undefined}
      aria-hidden="true"
    >
      <StampIcon id={id} />
      <span className={styles.inkWord}>{label}</span>
    </span>
  );
}

/** The slip's four stamps. Press one to stamp the postcard; press it again
 *  to take the stamp back. */
export default function Reactions() {
  const [picks, setPicks] = useState<ReactionId[]>([]);

  // Read after mount: the prerendered page has no picks, so the first client
  // render matches it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only storage, read once after hydration
    setPicks(readPicks());
  }, []);

  function toggle(id: ReactionId) {
    const next = picks.includes(id) ? picks.filter((p) => p !== id) : [...picks, id];
    setPicks(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage blocked: the stamps hold for this visit.
    }
    window.dispatchEvent(
      new CustomEvent<Stamped>(STAMPED, { detail: { picks: next, added: next.includes(id) ? id : null } }),
    );
  }

  return (
    <div className={styles.stampRow} role="group" aria-label="Add a stamp to your postcard">
      {REACTIONS.map((r) => {
        const on = picks.includes(r.id);
        return (
          <button
            key={r.id}
            type="button"
            className={styles.stampButton}
            aria-pressed={on}
            aria-label={`${r.label} stamp`}
            data-on={on ? "" : undefined}
            onClick={() => toggle(r.id)}
          >
            <InkStamp id={r.id} />
          </button>
        );
      })}
    </div>
  );
}

/**
 * The stamps this visitor pressed, inked on the postcard, each at its own
 * place and turn. The one just pressed lands with a thump; the rest are
 * simply there, also on a later visit.
 */
export function PostcardStamps() {
  const [picks, setPicks] = useState<ReactionId[]>([]);
  const [fresh, setFresh] = useState<ReactionId | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only storage, read once after hydration
    setPicks(readPicks());
    const onStamped = (event: Event) => {
      const { picks: next, added } = (event as CustomEvent<Stamped>).detail;
      setPicks(next);
      setFresh(added);
    };
    window.addEventListener(STAMPED, onStamped);
    return () => window.removeEventListener(STAMPED, onStamped);
  }, []);

  return (
    <div className={styles.postStamps} aria-hidden="true">
      {REACTIONS.filter((r) => picks.includes(r.id)).map((r) => (
        <InkStamp key={r.id} id={r.id} className={styles.postInk} fresh={fresh === r.id} />
      ))}
    </div>
  );
}
