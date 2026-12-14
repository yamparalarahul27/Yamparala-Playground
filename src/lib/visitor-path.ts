/**
 * Who is visiting the landing, and what that changes.
 *
 * On a first visit the landing asks once, on a full-screen layer
 * (src/components/landing/VisitorPathModal.tsx), whether the visitor is a
 * hiring manager or a designer. The answer puts different work first. It hides
 * nothing: every card and link stays on the page for every visitor.
 *
 * - Hiring manager: Trade Lab becomes the lead card.
 * - Designer: AgentUX stays the lead card.
 *
 * A toggle in the top-left corner switches it at any time
 * (VisitorPathToggle.tsx). Until 2 November 2026 a box under the name named
 * the path, with three links and a "Change" button, and the Settings panel had
 * a "Show work for" switch; Rahul replaced both with the toggle.
 *
 * The answer lives in localStorage and on `<html data-visitor>`. The root
 * layout sets the attribute before first paint with VISITOR_PATH_SCRIPT, the
 * same way it sets the theme, and CSS reads it. So the server sends one
 * prerendered landing to everyone, and a returning visitor never sees the page
 * rearrange after load.
 *
 * The modal is for people. Agents get no button and no line in it: they find
 * /llms.txt and /llms-full.txt from the `<link rel="alternate">` tags in the
 * root layout's head. Crawlers read the HTML and never run the modal, and
 * automated browsers set `navigator.webdriver`, so the modal does not open for
 * them. An agent in a normal browser meets the modal like a person: it can pick
 * either half, since neither hides anything, or press Escape.
 *
 * A link can choose for the visitor: `/#for-hiring` or `/#for-designers`. A
 * fragment and not a query, because the server never sees a fragment, so the
 * cached landing serves either way (src/lib/redirects.ts has the longer story).
 *
 * Full write-up: docs/patterns/visitor-path.md.
 */

export type VisitorPath = "hiring" | "designer";

/** What storage holds: a path, or "skip" for a visitor who closed the modal. */
export type VisitorChoice = VisitorPath | "skip";

export const VISITOR_PATH_ORDER: readonly VisitorPath[] = ["hiring", "designer"];

const STORAGE_KEY = "visitor-path";
const ATTRIBUTE = "data-visitor";
/* Set once a choice changes the page after load; see applyVisitorPath. */
const LIVE_ATTRIBUTE = "data-visitor-live";

/** Links that choose for the visitor. */
export const VISITOR_PATH_FRAGMENTS: Record<string, VisitorPath> = {
  "#for-hiring": "hiring",
  "#for-designers": "designer",
};

type VisitorPathCopy = {
  /** The modal's option. */
  label: string;
  hint: string;
  /** The top-left toggle's name for it, read out and shown on hover. */
  toggleLabel: string;
};

export const VISITOR_PATHS: Record<VisitorPath, VisitorPathCopy> = {
  hiring: {
    label: "Hiring manager",
    hint: "Case studies and fintech work first.",
    toggleLabel: "Show work for hiring managers",
  },
  designer: {
    label: "Creative designer",
    hint: "UI work, process and videos first.",
    toggleLabel: "Show work for designers",
  },
};

/**
 * Runs in <head> before first paint. Built from the constants above so the key,
 * the attribute and the fragments cannot drift from the client code. Storage
 * can throw (blocked site data), and a fragment still applies when it does.
 */
export const VISITOR_PATH_SCRIPT = `(function(){var k=${JSON.stringify(STORAGE_KEY)};var f=${JSON.stringify(VISITOR_PATH_FRAGMENTS)};var v=f[location.hash];try{if(v)localStorage.setItem(k,v);else v=localStorage.getItem(k)}catch(e){}if(v==="hiring"||v==="designer")document.documentElement.setAttribute(${JSON.stringify(ATTRIBUTE)},v)})()`;

export function isVisitorPath(value: unknown): value is VisitorPath {
  return value === "hiring" || value === "designer";
}

/* Where the choice goes when storage throws, so the modal at least does not
   ask twice in one visit. */
let memoryChoice: VisitorChoice | null = null;

export function readVisitorChoice(): VisitorChoice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isVisitorPath(value) || value === "skip" ? value : memoryChoice;
  } catch {
    return memoryChoice;
  }
}

export function saveVisitorChoice(choice: VisitorChoice) {
  memoryChoice = choice;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* Blocked storage: the choice lasts until the page reloads. */
  }
}

/** The path the page shows now, read from the attribute CSS also reads. */
export function currentVisitorPath(): VisitorPath | null {
  const value = document.documentElement.getAttribute(ATTRIBUTE);
  return isVisitorPath(value) ? value : null;
}

/** Calls `listener` whenever the path on `<html>` changes, from the modal, the
 *  toggle or a share link, so a control can show the current one. */
export function onVisitorPathChange(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [ATTRIBUTE] });
  return () => observer.disconnect();
}

/* `--ease-smooth`, the site's default UI curve. */
const MOVE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const MOVE_MS = 700;

/**
 * Shows a path, and slides each card that moves from where it was to where it
 * lands (FLIP), so the visitor sees their choice take effect. A grid placement
 * cannot transition by itself.
 *
 * FLIP rather than a view transition: a view transition snapshots the whole
 * page, so the bio column would cross-fade between two positions and show
 * twice. Here only the cards move.
 */
export function applyVisitorPath(path: VisitorPath | null) {
  const root = document.documentElement;
  const movers = Array.from(document.querySelectorAll<HTMLElement>("[data-visitor-flip]"));
  const before = movers.map((el) => el.getBoundingClientRect());

  /* The cards' entrance animation is picked per slot, so a new slot means a
     new animation-name, and a new name replays the entrance: a card would fly
     in from the screen edge after it slid into place. This flag switches the
     entrance off for the rest of the visit. */
  root.setAttribute(LIVE_ATTRIBUTE, "");
  if (path) root.setAttribute(ATTRIBUTE, path);
  else root.removeAttribute(ATTRIBUTE);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  movers.forEach((el, i) => {
    const after = el.getBoundingClientRect();
    const dx = before[i].left - after.left;
    const dy = before[i].top - after.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    el.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], {
      duration: MOVE_MS,
      easing: MOVE_EASING,
    });
  });
}
