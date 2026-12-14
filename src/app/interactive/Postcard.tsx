"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { PaperPlaneTilt } from "@/components/icons/PaperPlaneTilt";
import { PostcardStamps } from "./Reactions";
import styles from "./interactive.module.css";

/* ------------------------------------------------------------------ */
/* The visitor's postcard                                               */
/* ------------------------------------------------------------------ */

type SendState = "idle" | "short" | "email" | "sending" | "sent" | "busy" | "failed" | "demo";

/** What the card says by its button after each try. Interface text:
 *  short, plain. A missing message or a mistyped email is said at its own
 *  field instead (Rahul, 25 November 2026: "here itself"). */
const STATUS: Record<SendState, string> = {
  idle: "",
  short: "",
  email: "",
  sending: "Posting…",
  sent: "Posted. Thank you!",
  busy: "Please wait a few minutes, then try again.",
  failed: "I could not post it. Please email me instead.",
  /* The Playground is a demo: the portfolio's /api/message, which passed a
     card on to Rahul, does not live on this site, so nothing is posted. */
  demo: "This is a demo, so it was not posted. Write to me on hirahul.xyz.",
};


/* The stamp's printed inks: one brown ink on a pale ground, as an engraved
   India Post stamp is printed. */
const PAPER = "#f2e9cd";
const INK = "#2f2414";

/* The long front, seen at an angle, runs from the pavilion at x 32 to x 94;
   its roof line falls and its foot rises as it goes back. */
const frontTop = (x: number) => 60 + (x - 32) * 0.1935;
const frontFoot = (x: number) => 103 - (x - 32) * 0.113;
const frontAt = (x: number, share: number) => frontTop(x) + share * (frontFoot(x) - frontTop(x));
/** The window columns along the front, closer together as they go back. */
const FRONT_WINDOWS = [35, 38.5, 42, 45.3, 48.5, 51.6, 54.6, 57.5, 60.3, 63, 65.6, 68.1, 70.5, 72.8, 75, 77.1, 79.1, 81, 82.8, 84.5, 86.1, 87.6, 89, 90.3, 91.5];
/** The trees along the front: centre and size. */
const TREES: [number, number, number][] = [
  [4, 102.5, 3.6], [36, 100.5, 4], [44, 100, 3.4], [52, 99.4, 4], [60, 98.8, 3.4],
  [68, 98.3, 3.4], [76, 97.8, 3], [83.5, 97.3, 2.8], [90.5, 96.8, 2.4],
];
const r1 = (n: number) => Math.round(n * 10) / 10;

/** A tree's leaves as a sketch draws them: a scalloped round, each bump a
 *  little different, from a fixed pattern so it is the same on every visit. */
function leaves(cx: number, cy: number, r: number, seed: number) {
  const bumps = 7;
  let d = "";
  for (let i = 0; i <= bumps; i++) {
    const angle = (i / bumps) * Math.PI * 2 + seed;
    const reach = r * (0.82 + 0.18 * Math.abs(Math.sin(seed * 3 + i * 1.7)));
    const x = r1(cx + Math.cos(angle) * reach);
    const y = r1(cy + Math.sin(angle) * reach * 0.86);
    d += i === 0 ? `M${x} ${y}` : `A${r1(r * 0.42)} ${r1(r * 0.42)} 0 0 1 ${x} ${y}`;
  }
  return d + "Z";
}

/**
 * The postage stamp's picture: Bengaluru's Vidhana Soudha as a pen and ink
 * sketch, after Rahul's reference (a pictorial cover of it, 25 November
 * 2026): seen at an angle, the domed pavilion in front on the left, the
 * long front with its rows of windows going back to the right, the great
 * dome over it with the emblem on top, and trees along the foot.
 *
 * Drawn as a pen draws (Rahul: "like real ... same stroke, width, misses"):
 * the line wobbles a little and the pen skips here and there (the pen
 * filter: a slight displacement, then gaps where a fixed noise is low);
 * outlines are heavier than details, and some are drawn twice, a hair
 * apart; lines run on past their corners; shade is hatched. One brown ink
 * on a pale ground, with the lettering India Post prints.
 */
function StampArt() {
  const pen = `pen-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg className={styles.postMonument} viewBox="0 0 100 126" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id={pen} x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="7" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="0.9" xChannelSelector="R" yChannelSelector="G" result="drawn" />
          <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="1" seed="4" result="skips" />
          <feColorMatrix in="skips" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 7 -2.35" result="ink" />
          <feComposite in="drawn" in2="ink" operator="in" />
        </filter>
      </defs>
      <rect width="100" height="126" fill={PAPER} />
      <rect x="3" y="16" width="94" height="94" fill="none" stroke={INK} strokeWidth="0.45" opacity="0.45" />

      <g filter={`url(#${pen})`} fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        {/* The ground, and its hatching. */}
        <path d="M2 104.6L98 96.4" strokeWidth="0.85" />
        <path
          d={Array.from({ length: 26 }, (_, i) => {
            const x = 4 + i * 3.6;
            const y = 104.6 - (x - 2) * 0.0854;
            return `M${r1(x)} ${r1(y + 1.2)}l1.6 2.2`;
          }).join("")}
          strokeWidth="0.35"
          opacity="0.75"
        />

        {/* The long front, going back: its roof line and far end, drawn
            twice; its cornices running on past the far end. */}
        <path d={`M31 ${r1(frontTop(31) - 0.2)}L95.5 ${r1(frontTop(95.5))}M94 ${r1(frontTop(94) - 1)}V${r1(frontFoot(94) + 0.8)}`} strokeWidth="0.95" />
        <path d={`M32.4 ${r1(frontTop(32) + 0.4)}L93.6 ${r1(frontTop(94) + 0.3)}`} strokeWidth="0.4" opacity="0.7" />
        <path d={`M31 ${r1(frontAt(31, 0.24))}L95.6 ${r1(frontAt(95.6, 0.24))}M31 ${r1(frontAt(31, 0.56))}L95.4 ${r1(frontAt(95.4, 0.56))}`} strokeWidth="0.55" />
        <g strokeWidth="0.45">
          {FRONT_WINDOWS.map((x) => (
            <path key={x} d={`M${x} ${r1(frontAt(x, 0.08))}V${r1(frontAt(x, 0.19))}M${x} ${r1(frontAt(x, 0.31))}V${r1(frontAt(x, 0.48))}`} />
          ))}
        </g>
        {/* The ground floor's openings, dark. */}
        <g fill={INK} stroke="none" opacity="0.8">
          {FRONT_WINDOWS.map((x) => {
            const top = frontAt(x, 0.64);
            const foot = frontAt(x, 0.86);
            const w = 1.3 - ((x - 32) / 62) * 0.6;
            return <rect key={x} x={r1(x - w / 2)} y={r1(top)} width={r1(w)} height={r1(foot - top)} />;
          })}
        </g>
        {/* Shade under the front's eaves. */}
        <path
          d={Array.from({ length: 16 }, (_, i) => {
            const x = 33 + i * 3.8;
            return `M${r1(x)} ${r1(frontTop(x) + 2.6)}l2.4 -1.6`;
          }).join("")}
          strokeWidth="0.35"
          opacity="0.8"
        />

        {/* The great dome: its tiers and drum with pillars, the dome with
            hatched shade on its right, the emblem, the small side domes. */}
        <path d="M53.5 66.6V61.5H74.6V68.2M53 61.5H75.2" strokeWidth="0.85" />
        <path d="M57.5 61.5V53H70.5V61.5M60 61V54M62.6 61V54M65.4 61V54M68 61V54" strokeWidth="0.55" />
        <path d="M56 53H72M57.5 53C57.5 44.5 61 40.5 64 37.5C67 40.5 70.5 44.5 70.5 53" strokeWidth="0.95" />
        <path d="M57.9 52.6C58 45 61.2 41.2 64.1 38.2" strokeWidth="0.4" opacity="0.7" />
        <path d="M66 40.6C67.6 42.8 68.6 46 68.9 50.8M67.4 42.4C68.6 44.6 69.4 47.4 69.6 51.2M64.9 39.6C66.4 42 67.3 45.6 67.6 50.4" strokeWidth="0.35" />
        <path d="M64 37.5V31.2M62.3 31.4H65.7M62.8 29.8H65.2" strokeWidth="0.7" />
        <path d="M52.5 62C52.5 59.5 53.6 58.6 54.5 58C55.4 58.6 56.5 59.5 56.5 62M71.5 62.5C71.5 60 72.6 59.1 73.5 58.5C74.4 59.1 75.5 60 75.5 62.5" strokeWidth="0.55" />

        {/* The small pavilion at the far end. */}
        <path d="M87 75V65H93V73.5M86.6 65H93.4M87 65C87 62 88.6 60.6 90 60C91.4 60.6 93 62 93 65M90 60V57.8" strokeWidth="0.55" />

        {/* The pavilion in front. Its walls, drawn twice, and cornices that
            run on past them; arches; windows; a pillared storey; its corner
            domes; its own dome, shaded; its finial. */}
        <path d="M6 104.8V66H32V103.2" strokeWidth="1" />
        <path d="M6.5 104.4V66.5M31.6 66.4V102.8" strokeWidth="0.4" opacity="0.7" />
        <path d="M4.6 70H33.4M4.8 84H33.2M4.4 66H33.6" strokeWidth="0.6" />
        <path d="M9 103.5V96A2.5 2.5 0 0 1 14 96V103.2M16.5 103V95.5A2.5 2.5 0 0 1 21.5 95.5V102.8M24 102.6V95A2.5 2.5 0 0 1 29 95V102.3" strokeWidth="0.6" />
        <g fill={INK} stroke="none" opacity="0.75">
          <path d="M10 103.4V96.4A1.5 1.5 0 0 1 13 96.4V103.2Z" />
          <path d="M17.5 103V95.9A1.5 1.5 0 0 1 20.5 95.9V102.8Z" />
          <path d="M25 102.6V95.4A1.5 1.5 0 0 1 28 95.4V102.4Z" />
        </g>
        <path d="M9 74V79M12 74V79M15 74V79M18 74V79M21 74V79M24 74V79M27 74V79M30 74V79" strokeWidth="0.5" />
        <path d="M9 87V91M12 87V91M15 87V91M18 87V91M21 87V91M24 87V91M27 87V91M30 87V91" strokeWidth="0.5" />
        <path d="M8.5 66V52H29.5V66M7.4 55.5H30.6M7.6 52H30.4" strokeWidth="0.85" />
        <path d="M11.5 65.5V57M14.5 65.5V57M17.5 65.5V57M20.5 65.5V57M23.5 65.5V57M26.5 65.5V57" strokeWidth="0.5" />
        <path d="M8.5 52C8.5 49 9.8 47.8 11 47.2C12.2 47.8 13.5 49 13.5 52M24.5 52C24.5 49 25.8 47.8 27 47.2C28.2 47.8 29.5 49 29.5 52" strokeWidth="0.55" />
        <path d="M12.5 52V45H25.5V52M15 51.5V46M17.5 51.5V46M20.5 51.5V46M23 51.5V46" strokeWidth="0.55" />
        <path d="M11 45H27M12.5 45C12.5 37.5 16 33.5 19 30.5C22 33.5 25.5 37.5 25.5 45" strokeWidth="1" />
        <path d="M12.9 44.6C13 38 16.2 34.2 19.1 31.2" strokeWidth="0.4" opacity="0.7" />
        <path d="M21 33.5C22.6 35.6 23.7 38.8 24 43.5M22.4 35.3C23.6 37.4 24.4 40.2 24.7 44M20 32.4C21.4 34.8 22.3 38.3 22.6 43.2" strokeWidth="0.35" />
        <path d="M19 30.5V24.8M17.4 25H20.6" strokeWidth="0.7" />
        {/* The pavilion's dark side, hatched. */}
        <path d="M30.2 68.4L32 66.8M30.2 72.4L32 70.8M30.2 76.4L32 74.8M30.2 80.4L32 78.8M30.2 88.4L32 86.8M30.2 92.4L32 90.8M27.8 57.6L29.4 56M27.8 61.6L29.4 60" strokeWidth="0.35" />
      </g>

      {/* The trees along the foot, in front of everything: scribbled rounds
          of leaves on a trunk, filled with the paper. */}
      <g filter={`url(#${pen})`} fill={PAPER} stroke={INK} strokeWidth="0.55" strokeLinejoin="round">
        {TREES.map(([x, y, r], i) => (
          <g key={x}>
            <path d={`M${x} ${r1(y + r * 0.6)}V${r1(y + r + 2.4)}`} fill="none" strokeWidth="0.6" />
            <path d={leaves(x, y, r, i * 0.9 + 0.4)} />
            <path d={leaves(x + r * 0.15, y - r * 0.15, r * 0.55, i * 1.3 + 1)} strokeWidth="0.35" fill="none" />
          </g>
        ))}
      </g>

      {/* The lettering, as India Post prints it: the country in Hindi and
          English, the value, and what the picture shows. */}
      <text className={styles.stampCountry} x="6" y="12">
        भारत INDIA
      </text>
      <text className={styles.stampValue} x="94" y="12" textAnchor="end">
        5.00
      </text>
      <text className={styles.stampCaption} x="94" y="120" textAnchor="end">
        VIDHANA SOUDHA
      </text>
    </svg>
  );
}

/**
 * The postmark, a pictorial cancellation as Bengaluru's post office strikes
 * them (Rahul's reference, 25 November 2026): a ring with VIDHANA SOUDHA
 * over the top and BENGALURU 560001 round the foot, the building drawn in
 * line inside it, and the day under the drawing.
 */
function PostmarkArt({ date }: { date: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg className={styles.postmark} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id={`top-${id}`} d="M12 50A38 38 0 0 1 88 50" />
        <path id={`foot-${id}`} d="M8.5 50A41.5 41.5 0 0 0 91.5 50" />
      </defs>
      <circle cx="50" cy="50" r="47" />
      <circle cx="50" cy="50" r="31" />
      <text className={styles.postmarkRing}>
        <textPath href={`#top-${id}`} startOffset="50%" textAnchor="middle">
          VIDHANA SOUDHA
        </textPath>
      </text>
      <text className={styles.postmarkRing}>
        <textPath href={`#foot-${id}`} startOffset="50%" textAnchor="middle">
          BENGALURU 560001
        </textPath>
      </text>
      {/* The building in line, small. */}
      <g className={styles.postmarkDrawing}>
        <path d="M27 60H73M30 60V51H70V60M30 53H70" />
        <path d="M43 60V45H57V60M45 60V48M48 60V48M52 60V48M55 60V48" />
        <path d="M45 45V41H55V45M44.5 41C44.5 36.5 47 34 50 32C53 34 55.5 36.5 55.5 41M50 32V28.5" />
        <path d="M31 51C31 48.5 32 47.5 33 47C34 47.5 35 48.5 35 51M65 51C65 48.5 66 47.5 67 47C68 47.5 69 48.5 69 51" />
      </g>
      <text className={styles.postmarkDate} x="50" y="71" textAnchor="middle">
        {date}
      </text>
    </svg>
  );
}

/**
 * The postcard in the Contact part, written by the visitor to Rahul (Rahul,
 * 25 November 2026: "this is place for anyone to send me message, it can be
 * about a project or anything; I like the post card concept"). They write
 * on its message side; on its address side, "From" takes their name, their
 * email for his reply, and their PIN, filled in from where they are
 * (PostcardPin). No "To" (it is his site, so the card is plainly to him)
 * and no choice of topic: a card is about anything. POST IT sends it to
 * /api/message, which passes it on to him by email or Telegram, with the
 * stamps they pressed on the slip.
 * Posted, the card is postmarked with the day and stays as written, until
 * they choose to write another.
 *
 * A field no person sees (`website`) and the time since the card appeared
 * travel with it, so the route can drop what a script sent.
 */
export function PostcardForm() {
  const id = useId();
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SendState>("idle");
  /** The day it was posted, as a postmark gives it (25.11.26). */
  const [postmark, setPostmark] = useState<string | null>(null);
  const trap = useRef<HTMLInputElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const emailField = useRef<HTMLInputElement>(null);
  const shownAt = useRef(0);
  const posted = state === "sent";

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const edit = () => {
    if (state !== "sending" && state !== "sent") setState("idle");
  };

  const post = async (event: FormEvent) => {
    event.preventDefault();
    if (state === "sending" || posted) return;
    if (!message.trim()) {
      messageField.current?.focus();
      return setState("short");
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      emailField.current?.focus();
      return setState("email");
    }
    // A demo: nothing is posted from the Playground (STATUS.demo).
    setState("demo");
  };

  const again = () => {
    setMessage("");
    setState("idle");
    setPostmark(null);
  };

  return (
    <form className={styles.postcard} onSubmit={post} noValidate data-posted={posted ? "" : undefined}>
      <p className={styles.postHead} aria-hidden="true">
        Post card
      </p>

      {/* The message side. */}
      <div className={styles.postMessage}>
        <label htmlFor={`${id}-message`} className="sr-only">
          Your message to Rahul
        </label>
        {/* Sent empty, the card says so on its own lines, in red ink, in
            place of "Hi Rahul,". */}
        <textarea
          ref={messageField}
          id={`${id}-message`}
          className={styles.postText}
          rows={6}
          maxLength={1000}
          placeholder={state === "short" ? "Add a few words here first" : "Hi Rahul,"}
          data-error={state === "short" ? "" : undefined}
          aria-invalid={state === "short" || undefined}
          aria-describedby={state === "short" ? `${id}-message-hint` : undefined}
          value={message}
          readOnly={posted}
          onChange={(event) => {
            setMessage(event.target.value);
            edit();
          }}
        />
        {state === "short" ? (
          <span id={`${id}-message-hint`} role="alert" className="sr-only">
            Add a few words to your message first.
          </span>
        ) : null}
      </div>

      {/* The address side: from the visitor. */}
      <div className={styles.postAddress}>
        <p className={styles.postFrom}>
          <label htmlFor={`${id}-name`} className={styles.postToWord}>
            From,
          </label>
          <input
            id={`${id}-name`}
            className={styles.postField}
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="your name"
            value={name}
            readOnly={posted}
            onChange={(event) => setName(event.target.value)}
          />
        </p>
        <label htmlFor={`${id}-email`} className="sr-only">
          Your email, so I can reply
        </label>
        <span className={styles.postEmail}>
          <input
            ref={emailField}
            id={`${id}-email`}
            className={`${styles.postField} ${styles.postLineField}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            placeholder="your email"
            data-error={state === "email" ? "" : undefined}
            aria-invalid={state === "email" || undefined}
            aria-describedby={state === "email" ? `${id}-email-hint` : undefined}
            value={email}
            readOnly={posted}
            onChange={(event) => {
              setEmail(event.target.value);
              edit();
            }}
          />
          {state === "email" ? (
            <span id={`${id}-email-hint`} role="alert" className={styles.postFieldHint}>
              Check this email address
            </span>
          ) : null}
        </span>
        <PostcardPin />
        <div className={styles.postSendRow}>
          <p className={styles.postStatus} role="status" data-state={state}>
            {STATUS[state]}
          </p>
          {posted ? (
            <button type="button" className={styles.postAgain} onClick={again}>
              Write another
            </button>
          ) : (
            <button type="submit" className={styles.postSend} disabled={state === "sending"}>
              Post it
              <PaperPlaneTilt size={15} weight="fill" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Left empty by people; scripts fill every field they find. */}
      <input ref={trap} name="website" tabIndex={-1} autoComplete="off" className={styles.slipTrap} aria-hidden="true" />

      {/* The stamp: Bengaluru's Vidhana Soudha (StampArt). */}
      <span className={styles.postStamp} aria-hidden="true">
        <span className={styles.postStampArt}>
          <StampArt />
        </span>
      </span>

      {/* The postmark, struck on the stamp's corner once the card is posted,
          with the day it went. */}
      {postmark ? <PostmarkArt date={postmark} /> : null}

      {/* The stamps the visitor pressed on the slip. */}
      <PostcardStamps />
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* The PIN on the postcard                                              */
/* ------------------------------------------------------------------ */

const WHERE_KEY = "interactive-where";

/**
 * The postcard's PIN boxes, filled with the visitor's own postal code, as if
 * Rahul had addressed the card to them (Rahul, 25 November 2026: "can this
 * pin be filled based on user location?"). The code comes from /api/where,
 * Vercel's rough lookup of the visitor's IP address, asked once the
 * postcard is near and kept for the session. Nothing is stored anywhere
 * else. Without a code, the boxes stay empty, as before. The digits are
 * written in one by one.
 */
export function PostcardPin() {
  const ref = useRef<HTMLSpanElement>(null);
  const [pin, setPin] = useState("");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;
    const fill = (code: unknown) => {
      if (cancelled || typeof code !== "string") return;
      setPin(code.replace(/\s+/g, "").toUpperCase().slice(0, 8));
    };
    try {
      const kept = sessionStorage.getItem(WHERE_KEY);
      if (kept !== null) {
        fill(kept);
        return;
      }
    } catch {
      // Storage blocked: ask again.
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        fetch("/api/where")
          .then((response) => (response.ok ? response.json() : null))
          .then((where: { postalCode?: string | null } | null) => {
            const code = where?.postalCode ?? "";
            try {
              sessionStorage.setItem(WHERE_KEY, code);
            } catch {
              // Not kept; asked again next time.
            }
            fill(code);
          })
          .catch(() => {});
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(node);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  const boxes = Math.max(6, pin.length);
  return (
    <span ref={ref} className={styles.pinCode}>
      PIN
      {Array.from({ length: boxes }, (_, i) => (
        <span key={i} className={styles.pinBox} style={{ "--i": i } as CSSProperties}>
          {pin[i] ?? ""}
        </span>
      ))}
    </span>
  );
}
