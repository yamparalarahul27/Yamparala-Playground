"use client";

import { MinimalActionIcon } from "../minimal/icons/MinimalActionIcon";

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowCounterClockwiseIcon } from "@/components/icons/ArrowCounterClockwise";
import { ArrowRightIcon } from "@/components/icons/ArrowRight";
import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRight";
import { CaretRightIcon } from "@/components/icons/CaretRight";
import { CheckIcon } from "@/components/icons/Check";
import { CopyIcon } from "@/components/icons/Copy";
import IconSwap from "../ui/IconSwap";
import LoadingStatus from "../LoadingStatus";
import { copyText } from "../../lib/copy-text";
import { uiSound } from "../../lib/ui-sound";
import {
  ASK_EMAIL,
  getAskAnswer,
  isExternalHref,
  suggestedAskIds,
  type AskLink,
} from "../../lib/ask-rahul";
import type { AskPublicAnswer, AskPublicResponse } from "../../lib/ask-rahul-router";
import { linkIconFor } from "./linkIcons";
import ClippyFace from "./ClippyFace";

/* The rail pulls in the Work Atlas; only answers that show work pay for it. */
const AskWorkRail = dynamic(() => import("./AskWorkRail"), { ssr: false });

export type AskErrorReason = Extract<AskPublicResponse, { kind: "error" }>["reason"] | "network" | "demo";

export type AskChip = { id: string; question: string };

export type AskMessage =
  | { id: string; role: "visitor"; text: string }
  | {
      id: string;
      role: "rahul";
      status: "pending" | "done";
      kind?: "answer" | "closest" | "none" | "offtopic" | "error" | "local";
      /** Present for answer and closest. The server's copy of the entry, so
       *  what was matched is what is shown even across a deploy. */
      answer?: AskPublicAnswer;
      /** Local replies (greetings, "anything else?" and the like). */
      text?: string[];
      /** null when the visitor picked a chip: nothing was routed. */
      confidence?: number | null;
      alternatives?: AskChip[];
      errorReason?: AskErrorReason;
    };

type Handlers = {
  /** The chip's label rides along: on a page with answers of its own the
   *  server answers the pick, and the thread shows the question meanwhile. */
  onPick: (id: string, question?: string) => void;
  onNavigate: () => void;
  onRetry?: () => void;
};

/** The last chat, offered on an empty thread as "Continue". */
export type AskResume = { title: string; onResume: () => void };

/* Labels in the thread are quiet sentence case in the app font. They were
   uppercase system mono, and six of them around a few calm paragraphs made the
   panel read as a log rather than a reply (October 2026 review). */
const EYEBROW = "text-[12px] text-[var(--text-secondary)]";

const LINK_CARD =
  "group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] px-2.5 py-1 text-[12px] text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)] hover:bg-[var(--bg-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]";
const LINK_CARD_ICON =
  "shrink-0 text-[var(--text-secondary)] transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]";

/** Stagger step for an answer's parts as they arrive. */
const REVEAL_STEP_MS = 70;

/**
 * One part of an arriving answer: paragraphs, then the signature, the work,
 * the links and the follow-ups rise in one after another. Never a typewriter:
 * these answers are written, and typing them out would pretend otherwise.
 */
function Reveal({ step, children }: { step: number; children: ReactNode }) {
  const delay = `${step * REVEAL_STEP_MS}ms`;
  // `--reveal-delay` lets a child time its own animation off this part's turn
  // (the signature writes itself on once its line has risen in).
  return (
    <div
      className="ask-reveal"
      style={{ animationDelay: delay, "--reveal-delay": delay } as CSSProperties}
    >
      {children}
    </div>
  );
}

const PILL =
  "inline-flex items-center gap-1 rounded-md border border-[var(--border-color)] px-2 py-1 text-[12px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-color)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]";

export default function AskMessages({
  messages,
  resume,
  suggested = suggestedAskIds,
  suggestedChips,
  host,
  ...handlers
}: {
  messages: AskMessage[];
  resume?: AskResume;
  /** Bank ids an empty thread starts with; page aware, from `suggestedAskIdsFor`. */
  suggested?: readonly string[];
  /** Labelled chips that replace `suggested`, from the server, on a page with
   *  answers of its own (/for/nik). */
  suggestedChips?: readonly AskChip[];
  /** Who greets an empty thread: Clippy on /interactive, Rahul everywhere else. */
  host?: "clippy";
} & Handlers) {
  // Entries already shown in this thread, so follow-up chips only offer new ground.
  const answered = useMemo(
    () =>
      new Set(
        messages.flatMap((m) => (m.role === "rahul" && m.answer ? [m.answer.id] : [])),
      ),
    [messages],
  );

  /* Turns that land on an entry the thread already showed. Asked twice, the
     same paragraphs, cards and follow-ups twice in a row read as a machine
     (production, October 2026: "Give me just your email" after "What's your
     email"), so a repeat answers in one line and points up. */
  const repeats = useMemo(() => {
    const seen = new Set<string>();
    const ids = new Set<string>();
    for (const m of messages) {
      if (m.role !== "rahul" || !m.answer) continue;
      // Keyed on the text too: "What is this page?" asked on two pages is
      // one entry with two answers, and the second is not a repeat.
      const key = `${m.answer.id}\n${m.answer.answer.join("\n")}`;
      if (seen.has(key)) ids.add(m.id);
      seen.add(key);
    }
    return ids;
  }, [messages]);

  if (messages.length === 0)
    return (
      <EmptyState
        resume={resume}
        chips={suggestedChips ? [...suggestedChips] : bankChips(suggested)}
        host={host}
        {...handlers}
      />
    );

  return (
    <ol className="flex flex-col gap-5">
      {messages.map((message) => (
        <li key={message.id} className="ask-rise">
          {message.role === "visitor" ? (
            <VisitorBubble text={message.text} />
          ) : (
            <RahulTurn
              message={message}
              answered={answered}
              repeat={repeats.has(message.id)}
              {...handlers}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

/* Clippy's greeting on /interactive (Memo's until 25 November 2026).
   PLACEHOLDER: a draft for Rahul to reword in his voice. The answers below
   it stay his own. */
const CLIPPY_GREETING = [
  "Hi, I'm Clippy. I live on Rahul's desk.",
  "I carry the answers he wrote himself. What would you like to know?",
] as const;

function EmptyState({
  onPick,
  resume,
  chips,
  host,
}: Handlers & { resume?: AskResume; chips: AskChip[]; host?: "clippy" }) {
  return (
    <div className="flex flex-col gap-5">
      {host === "clippy" ? (
        <ClippyRow>
          <Paragraphs items={CLIPPY_GREETING} />
        </ClippyRow>
      ) : (
        <RahulRow>
          <Paragraphs
            items={[
              "Hi. Ask me anything about my work, my team, or how I design. If I have not written an answer, I will say so.",
            ]}
          />
        </RahulRow>
      )}
      {resume ? (
        <button
          type="button"
          onClick={resume.onResume}
          className="group -mt-1 flex items-start gap-2 self-start rounded-md py-1 text-left text-[14px] leading-snug text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
        >
          <MinimalActionIcon name="retry" fallback={ArrowCounterClockwiseIcon}
            size={14}
            aria-hidden="true"
            className="mt-[3px] shrink-0 text-[var(--text-secondary)] transition-[transform,color] duration-200 group-hover:-rotate-45 group-hover:text-[var(--text-primary)]"
          />
          <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[var(--border-color)]">
            Continue: &ldquo;{resume.title}&rdquo;
          </span>
        </button>
      ) : null}
      <Chips label="Start with one of these" items={chips} onPick={onPick} />
    </div>
  );
}

/**
 * The visitor's question, marked by a small gradient disc on the right that
 * mirrors Rahul's photo on the left of every answer, so who said what reads at
 * a glance. No letter: a "Y" was tried and read as the start of Yamparala, and
 * a generated name ("Curious Otter") reads as a gimmick on a hiring site. A
 * graphite gradient, chosen over brighter ones so the visitor's side stays
 * quiet and the answers lead.
 * Screen readers hear "You:" from the bubble.
 */
function VisitorBubble({ text }: { text: string }) {
  return (
    <div className="flex items-start justify-end gap-3">
      <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-[var(--bg-color)] px-3.5 py-2 text-[14px] leading-relaxed text-[var(--text-primary)]">
        <span className="sr-only">You: </span>
        {text}
      </p>
      <span
        aria-hidden="true"
        className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[linear-gradient(135deg,#e5e7eb,#9ca3af_55%,#4b5563)]"
      />
    </div>
  );
}

function RahulTurn({
  message,
  answered,
  repeat,
  onPick,
  onNavigate,
  onRetry,
}: {
  message: Extract<AskMessage, { role: "rahul" }>;
  answered: ReadonlySet<string>;
  repeat: boolean;
} & Handlers) {
  if (message.status === "pending") {
    return (
      <RahulRow>
        <AskPending />
      </RahulRow>
    );
  }

  const suggested = bankChips(suggestedAskIds);

  switch (message.kind) {
    case "local":
      return (
        <RahulRow
          footer={
            message.alternatives && message.alternatives.length > 0 ? (
              <Chips items={message.alternatives} onPick={onPick} />
            ) : null
          }
        >
          <Paragraphs items={message.text ?? []} />
        </RahulRow>
      );

    case "answer":
    case "closest": {
      const answer = message.answer;
      if (!answer) return null;
      if (repeat) return <RepeatTurn message={message} answer={answer} {...{ onPick, onNavigate }} />;
      const showAlternatives =
        (message.alternatives?.length ?? 0) > 0 && message.kind === "closest";
      /* A closest match already offers "Not it? Try"; follow-ups go only under
         a real answer, where the visitor's next move is onward, not sideways. */
      const nextChips =
        message.kind === "answer"
          ? answer.nextChips
            ? answer.nextChips.filter((chip) => !answered.has(chip.id))
            : bankChips((answer.next ?? []).filter((id) => !answered.has(id)))
          : [];
      // Reveal order: the closest-match note, each paragraph, the signature,
      // then the work, the links and the follow-ups.
      const lead = message.kind === "closest" ? 1 : 0;
      const afterText = lead + answer.answer.length;
      const hasWork = Boolean(answer.work && answer.work.length > 0);
      return (
        <RahulRow
          footer={
            <Reveal step={afterText + (hasWork ? 3 : 2)}>
              {showAlternatives ? (
                <Chips label="Not quite? Try one of these" items={message.alternatives!} onPick={onPick} />
              ) : null}
              {nextChips.length > 0 ? (
                <Chips label="You might also ask" items={nextChips} onPick={onPick} />
              ) : null}
            </Reveal>
          }
        >
          {message.kind === "closest" ? (
            <Reveal step={0}>
              <p className={EYEBROW}>Not exactly what you asked, but this comes close.</p>
            </Reveal>
          ) : null}
          <Paragraphs items={answer.answer} revealFrom={lead} />
          <Reveal step={afterText}>
            <Signature />
          </Reveal>
          {hasWork ? (
            <Reveal step={afterText + 1}>
              <AskWorkRail ids={answer.work!} onNavigate={onNavigate} />
            </Reveal>
          ) : null}
          <Reveal step={afterText + (hasWork ? 2 : 1)}>
            <ActionRow answer={answer} onNavigate={onNavigate} />
          </Reveal>
        </RahulRow>
      );
    }

    case "none":
      return (
        <RahulRow
          footer={
            message.alternatives && message.alternatives.length > 0 ? (
              <Chips
                label="Nearest things I have written about"
                items={message.alternatives}
                onPick={onPick}
              />
            ) : (
              <Chips label="Try one of these" items={suggested} onPick={onPick} />
            )
          }
        >
          <Paragraphs
            items={["I have not written an answer for that yet. Ask me directly and I will reply."]}
          />
          <EmailRow />
        </RahulRow>
      );

    case "offtopic":
      return (
        <RahulRow footer={<Chips label="Try one of these" items={suggested} onPick={onPick} />}>
          <Paragraphs items={["This panel only knows about me and my work."]} />
        </RahulRow>
      );

    case "error":
    default: {
      const reason = message.errorReason ?? "upstream";
      const retryable =
        reason === "busy" || reason === "timeout" || reason === "upstream" || reason === "network";
      return (
        <RahulRow footer={<Chips label="Try one of these" items={suggested} onPick={onPick} />}>
          <Paragraphs items={[errorCopy(reason)]} />
          {retryable && onRetry ? (
            <div>
              <button type="button" onClick={onRetry} className={PILL}>
                Try again
              </button>
            </div>
          ) : null}
        </RahulRow>
      );
    }
  }
}

/**
 * An entry the thread has already shown, answered in one line. The one thing
 * the visitor most likely wants comes along: the email cards where the entry
 * has them, otherwise its first link. A closest match keeps its alternatives,
 * since the visitor asked something new and this is still not quite it.
 */
function RepeatTurn({
  message,
  answer,
  onPick,
  onNavigate,
}: {
  message: Extract<AskMessage, { role: "rahul" }>;
  answer: AskPublicAnswer;
} & Omit<Handlers, "onRetry">) {
  const link = answer.links?.[0];
  const alternatives = message.kind === "closest" ? (message.alternatives ?? []) : [];
  return (
    <RahulRow
      footer={
        alternatives.length > 0 ? (
          <Reveal step={2}>
            <Chips label="Not quite? Try one of these" items={alternatives} onPick={onPick} />
          </Reveal>
        ) : null
      }
    >
      <Paragraphs
        revealFrom={0}
        items={[
          message.kind === "closest"
            ? "The closest thing I have written is my answer above."
            : "Same as my answer above.",
        ]}
      />
      {answer.email || link ? (
        <Reveal step={1}>
          <div className="flex flex-wrap items-center gap-1.5">
            {answer.email ? <EmailCards /> : <LinkCard link={link!} onNavigate={onNavigate} />}
          </div>
        </Reveal>
      ) : null}
    </RahulRow>
  );
}

function errorCopy(reason: AskErrorReason): string {
  switch (reason) {
    case "demo":
      return "This is a demo of my Ask panel, so it cannot answer typed questions here. Pick one below, or ask me on hirahul.xyz.";
    case "config":
    case "auth":
      return "I cannot answer typed questions right now. Pick one below.";
    case "busy":
      return "Too many questions at once. Try again in a moment, or pick one below.";
    case "ratelimited":
      return "That is a lot of questions in a short time. Give it a few minutes, or pick from the list below.";
    case "bad_request":
    case "invalid":
      return "I could not match that question. Try other words, or pick one below.";
    case "timeout":
    case "upstream":
    case "network":
    default:
      return "I did not get an answer back. Try again, or pick one below.";
  }
}

/* What the panel is doing while it finds an answer, in words rather than three
   dots (Rahul, 17 October 2026). These are the real steps: the question goes to
   /api/ask, where Jev picks the written answer that fits. Nothing is typed out
   or generated, so the text never says it is. */
const ASK_STEPS = [
  [0, "Reading your question"],
  [700, "Finding the written answer that fits"],
  [4000, "Still looking. This can take a few seconds."],
] as const;

function AskPending() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timers = ASK_STEPS.slice(1).map(([ms], i) => window.setTimeout(() => setStep(i + 1), ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);
  return (
    <span className="flex min-h-6 items-center">
      <LoadingStatus bare delay={0} text={ASK_STEPS[step][1]} />
    </span>
  );
}

/** A line from Clippy, the paperclip that opens Ask on /interactive: his
 *  face where Rahul's photo would be, so who is speaking reads at a glance. */
function ClippyRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <ClippyFace className="h-[26px] w-[26px] shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <span className="sr-only">Clippy: </span>
        {children}
      </div>
    </div>
  );
}

function RahulRow({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="flex gap-3">
      {/* The 128px copy, served as a file: through the optimizer the 507 KB
          PNG cost a Worker request on every page the panel mounts on. */}
      <Image
        src="/headshot-128.webp"
        alt=""
        width={24}
        height={24}
        unoptimized
        data-zoom="off"
        className="mt-0.5 h-6 w-6 shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <span className="sr-only">Rahul: </span>
        {children}
        {footer}
      </div>
    </div>
  );
}

function Paragraphs({ items, revealFrom }: { items: readonly string[]; revealFrom?: number }) {
  return (
    <div className="flex flex-col gap-2.5">
      {items.map((paragraph, i) => {
        const p = (
          <p key={i} className="text-[15px] leading-[1.65] text-[var(--text-primary)]">
            {paragraph}
          </p>
        );
        return revealFrom === undefined ? (
          p
        ) : (
          <Reveal key={i} step={revealFrom + i}>
            {p}
          </Reveal>
        );
      })}
    </div>
  );
}

/**
 * Rahul's name in his hand, Caveat, the face the experience stamps use, under
 * every written answer. It is the honest signal of what this panel is: each
 * reply was written by him, not generated. Lowercase and small, the way a
 * note is signed, and it writes itself on left to right (`.ask-signature`).
 * Decorative for screen readers, which already hear "Rahul:" before the turn.
 */
function Signature() {
  return (
    <p
      aria-hidden="true"
      className="ask-signature -mt-0.5 inline-block font-[family-name:var(--font-hand)] text-[18px] leading-none text-[var(--text-secondary)]"
    >
      rahul
    </p>
  );
}

function ActionRow({ answer, onNavigate }: { answer: AskPublicAnswer; onNavigate: () => void }) {
  const links = answer.links ?? [];
  if (links.length === 0 && !answer.email) return null;
  return (
    /* Labelled and boxed so the links read as places to go, distinct from
       "You might also ask" below, which are questions to ask here. As bare
       underlined words under the signature they read as stray text. "Links"
       rather than "Read more": most of these are profiles and products, not
       reading. An entry can name its own (`linksLabel`). The email cards join
       the same row, first: they are places to reach Rahul too, and the one
       action he most wants taken (asked for his email, a visitor found the
       address third, behind LinkedIn and X). The label leads the row inline
       rather than sitting over it, so the whole thing is one line. */
    <div className="flex flex-wrap items-center gap-1.5">
      {links.length > 0 ? <p className={`${EYEBROW} mr-1`}>{answer.linksLabel ?? "Links"}</p> : null}
      {answer.email ? <EmailCards /> : null}
      {links.map((link) => (
        <LinkCard key={link.href} link={link} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

/**
 * A link out of the answer, as a small card: the product's logo or an icon for
 * the kind of page (`linkIcons.tsx`), the page's title, and an arrow that says
 * where it goes. A chevron stays on the site (and closes the panel); an
 * up-right arrow opens a new tab. Titles only, no paths or
 * domains: Rahul's call, and the arrow carries the one thing a URL would.
 */
function LinkCard({ link, onNavigate }: { link: AskLink; onNavigate: () => void }) {
  const external = isExternalHref(link.href);
  const icon = linkIconFor(link.href);
  const content = (
    <>
      {"logo" in icon ? (
        <Image
          src={icon.logo}
          alt=""
          width={14}
          height={14}
          unoptimized
          data-zoom="off"
          className="h-3.5 w-3.5 shrink-0 rounded-[3px] object-cover"
        />
      ) : (
        <MinimalActionIcon name={icon.metro} fallback={icon.Icon} size={16} aria-hidden className="shrink-0 text-[var(--text-secondary)]" />
      )}
      <span>{link.label}</span>
      {external ? (
        <MinimalActionIcon name="arrowUpRight" fallback={ArrowUpRightIcon} size={12} aria-hidden className={LINK_CARD_ICON} />
      ) : (
        <MinimalActionIcon name="chevronRight" fallback={CaretRightIcon} size={12} weight="bold" aria-hidden className={LINK_CARD_ICON} />
      )}
    </>
  );
  if (external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={LINK_CARD}>
        {content}
      </a>
    );
  }
  return (
    <Link href={link.href} onClick={onNavigate} data-ui-sound="none" className={LINK_CARD}>
      {content}
    </Link>
  );
}

/**
 * The email fallback, inline rather than <EmailComposeMenu>: that menu is a
 * bottom sheet at z 10001 on phones, which would open underneath this panel.
 * Copy plus a Gmail compose link covers the two things visitors actually do.
 * Both are drawn as link cards: under an answer they share its links row
 * (`ActionRow`); on their own they get a row of their own (`EmailRow`).
 */
function EmailRow() {
  return (
    <div className="flex flex-wrap gap-1.5">
      <EmailCards />
    </div>
  );
}

function EmailCards() {
  const [copied, setCopied] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied, tick]);

  return (
    <>
      <button
        type="button"
        data-ui-sound="none"
        onClick={async () => {
          const ok = await copyText(ASK_EMAIL);
          setCopied(ok);
          setTick((t) => t + 1);
          void uiSound.play(ok ? "success" : "fail");
        }}
        className={LINK_CARD}
        aria-label={copied ? "Email copied" : `Copy ${ASK_EMAIL}`}
      >
        <span className={`flex shrink-0 ${copied ? "text-emerald-500" : "text-[var(--text-secondary)]"}`}>
          <IconSwap showAlt={copied} size={16} base={<MinimalActionIcon name="copy" fallback={CopyIcon} size={14} />} alt={<MinimalActionIcon name="check" fallback={CheckIcon} size={14} />} />
        </span>
        <span translate="no">{copied ? "Copied" : ASK_EMAIL}</span>
      </button>
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(ASK_EMAIL)}`}
        target="_blank"
        rel="noreferrer"
        className={LINK_CARD}
      >
        <Image
          src="/logos/gmail.svg"
          alt=""
          width={14}
          height={14}
          unoptimized
          data-zoom="off"
          className="h-3.5 w-3.5 shrink-0 object-contain"
        />
        <span>Gmail</span>
        <MinimalActionIcon name="arrowUpRight" fallback={ArrowUpRightIcon} size={12} aria-hidden className={LINK_CARD_ICON} />
      </a>
    </>
  );
}

function Chips({
  label,
  items,
  onPick,
}: {
  label?: string;
  items: AskChip[];
  onPick: (id: string, question?: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-col gap-1">
      {label ? <p className={EYEBROW}>{label}</p> : null}
      {/* A short reading list rather than a row of pills: it reads as the end
          of a note, not a set of buttons. */}
      <div className="flex flex-col">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onPick(item.id, item.question)}
            className="group flex items-start gap-2 rounded-md py-1 text-left text-[14px] leading-snug text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
          >
            <MinimalActionIcon name="arrowRight" fallback={ArrowRightIcon}
              size={14}
              aria-hidden="true"
              className="mt-[3px] shrink-0 text-[var(--text-secondary)] transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]"
            />
            <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[var(--border-color)]">
              {item.question}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function bankChips(ids: readonly string[]): AskChip[] {
  return ids
    .map((id) => getAskAnswer(id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .map((entry) => ({ id: entry.id, question: entry.question }));
}
