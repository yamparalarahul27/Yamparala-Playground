"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import StaticImage from "@/components/ui/StaticImage";
import { DesignerMark, HiringMark } from "@/components/HandDrawnIcons";
import { isDarkLikeTheme } from "../../lib/theme";
import { uiSound } from "../../lib/ui-sound";
import {
  VISITOR_PATHS,
  VISITOR_PATH_FRAGMENTS,
  VISITOR_PATH_ORDER,
  applyVisitorPath,
  readVisitorChoice,
  saveVisitorChoice,
  type VisitorPath,
} from "../../lib/visitor-path";
import styles from "./VisitorPath.module.css";

/**
 * The landing's first question: who is visiting? See src/lib/visitor-path.ts
 * for what each answer changes, and why agents get no button.
 *
 * It asks once. Any answer is stored, Escape included, so the modal never
 * asks again on this browser; after that, the toggle in the top-left corner
 * (VisitorPathToggle.tsx) switches the path. There is no Skip button: Rahul
 * took it out (2 November 2026), as neither answer hides anything, so a
 * visitor loses nothing by picking one. Escape still closes it. It asks only
 * when the landing is the first page of the visit: someone who came in on /cv
 * or a case study already knows why they are here, and a modal on their way
 * home would only be in the way.
 *
 * At every size it fills the screen with two halves side by side, one role
 * each, with an illustration of that visitor at work behind it, and a click or
 * tap grows the chosen half to fill the screen before the layer fades. Rahul
 * asked for the full-screen split on desktop too (2 November 2026); until then
 * larger screens had a centered card. The layout is all CSS
 * (VisitorPath.module.css); this file only adds the growing step, through
 * `chosen`.
 */

/* After the bio's entrance and while the cards still settle, so the visitor
   sees the page for a moment before the frost covers it. */
const OPEN_AFTER_MS = 800;
/* The longest the first open waits for its picture. */
const OPEN_CAP_MS = 3000;
/* The layer's exit, `scene-out` (440ms), plus a frame. */
const EXIT_MS = 460;
/* The chosen half grows to fill the screen before the exit: most of the
   grid's 620ms column transition. The exit starts as it lands, so the
   dissolve overlaps the last of the zoom instead of waiting on it. */
const EXPAND_MS = 560;

/**
 * Each half's backdrop: the same person, seen from behind, at the same desk.
 * For hiring they review printed case studies; for design they sketch on a
 * tablet. Seen from behind so nobody reads it as a man or a woman: the figure
 * stands in for the visitor, whoever they are. Made with Codex image
 * generation in the style of Shaina's illustrations (2 November 2026).
 *
 * Each has a day and a night version, for the Light and Dark themes. Only the
 * theme's own is in the markup, read when the modal opens (`View.night`): the
 * page behind is inert while it is open, so the theme cannot change under it.
 * Both versions with CSS hiding one did not work: Chrome fetched the hidden
 * one too, through its <picture>, so a phone downloaded all four (checked 2
 * November 2026).
 *
 * Two shapes. On a landscape screen both halves show one wide scene, the two
 * people at one long desk under a window (SCENE), and each half is a window
 * onto its own side of it: the image spans the whole screen behind both
 * halves, so the middle has no cut, and a chosen half grows to show the whole
 * room. On a phone the halves are stacked and each shows its own side of the
 * same scene. A <picture> source swaps the scene in by the same media queries
 * the CSS uses (SCENE_QUERY). An upright tablet's halves are too narrow and
 * tall for it, so each shows its own portrait illustration, one 1122x1402 file
 * each with no smaller copy: a half crops the picture to cover its own shape,
 * so a narrow slot draws the image much wider than itself, and a smaller file
 * would blur. `position` keeps the person and what they hold inside that
 * slice.
 *
 * A theme without a scene would keep its portrait pair at every size. The two
 * scenes were encoded from Codex's full-size PNGs (WebP, quality 88), not from
 * copies passed through chat.
 */
const ILLUSTRATION_WIDTH = 1122;
const ILLUSTRATION_HEIGHT = 1402;
const ILLUSTRATIONS: Record<VisitorPath, { light: string; dark: string; position: string }> = {
  hiring: {
    light: "/portfolio/Visitor Path/hiring-light.webp",
    dark: "/portfolio/Visitor Path/hiring-dark.webp",
    position: "38% 50%",
  },
  designer: {
    light: "/portfolio/Visitor Path/designer-light.webp",
    dark: "/portfolio/Visitor Path/designer-dark.webp",
    position: "60% 50%",
  },
};
const SCENE: { light?: string; dark?: string } = {
  light: "/portfolio/Visitor Path/scene-light.webp",
  dark: "/portfolio/Visitor Path/scene-dark.webp",
};
/* Where the scene replaces the portrait pair: landscape screens (side by
   side) and phones (stacked, VisitorPath.module.css says why). Kept in step
   with those two blocks there. */
const SCENE_QUERY = "(min-width: 640px) and (orientation: landscape), (max-width: 639.98px)";

/**
 * Shaina's signature, the last beat of the opening: the illustrations are in
 * her style, so Rahul wanted her name on the screen they open, and her face a
 * tap or a hover away, so people know whose hand the look comes from (2
 * November 2026). Her own signature file, trimmed, kept as its alpha alone
 * (a WebP, 21 KB against the PNG's 57) and used as a mask so CSS colours it
 * for the theme. Set inline, not in the stylesheet, so the bundler leaves
 * the public path alone.
 */
const SIGNATURE_MASK = `url("${encodeURI("/portfolio/Visitor Path/shaina-signature.webp")}")`;
/* The photo /agentux and the Equicom team list already use, at 96px. */
const SHAINA_PHOTO = "/testimonials/Shaina_Graphic_Designer-96.webp";

function isNight() {
  return isDarkLikeTheme(document.documentElement.getAttribute("data-theme"));
}

/** The files this screen and theme will show: the scene where SCENE_QUERY
 *  matches, else the portrait pair. The same choice the <picture> makes. */
function picturesFor(night: boolean): string[] {
  const variant = night ? "dark" : "light";
  const scene = SCENE[variant];
  if (scene && window.matchMedia(SCENE_QUERY).matches) return [scene];
  return VISITOR_PATH_ORDER.map((path) => ILLUSTRATIONS[path][variant]);
}

/** Fetches and decodes the pictures, so the modal's own <img> paints them at
 *  once from the cache. Resolves even if one fails. */
function preload(srcs: string[]) {
  return Promise.all(
    srcs.map((src) => {
      const img = new Image();
      img.src = encodeURI(src);
      return img.decode().catch(() => undefined);
    }),
  );
}

type View = {
  /* The theme when it opened, which picks the night or the day pictures. */
  night: boolean;
};

function isEntryPage() {
  const entry = performance.getEntriesByType?.("navigation")[0];
  if (!entry) return true;
  try {
    return new URL(entry.name).pathname === "/";
  } catch {
    return true;
  }
}

function shouldAsk() {
  if (readVisitorChoice() !== null) return false;
  /* Playwright, Puppeteer and Selenium set this. They are agents or tests, and
     a modal would only block them. */
  if (navigator.webdriver) return false;
  /* An old /notes link: RedirectNotice is about to explain the redirect, and
     two overlays at once would fight. */
  if (window.location.hash.startsWith("#from-")) return false;
  return isEntryPage();
}

/* Raised by the experiments page's button (VisitorPathDemo.tsx) to open the
   card in its `demo` form. */
export const VISITOR_PATH_DEMO_EVENT = "visitor-path:demo";

/**
 * `demo`: the card as an experiment on /experiments, since 3 November 2026,
 * when it came off the landing until the creative side is ready. It never
 * opens by itself, only on VISITOR_PATH_DEMO_EVENT, and a choice there is
 * neither stored nor applied, so trying it changes nobody's home page.
 */
export default function VisitorPathModal({ demo = false }: { demo?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const exitTimer = useRef<number | null>(null);
  const expandTimer = useRef<number | null>(null);
  /* Set when this code closes the dialog, so onClose can tell that apart from
     the browser closing it. The close event comes a task later, by which time
     the timer and the state have already moved on. */
  const closingOnPurpose = useRef(false);
  const [view, setView] = useState<View | null>(null);
  const [closing, setClosing] = useState(false);
  /* The half a visitor picked, while it grows to fill the screen. */
  const [chosen, setChosen] = useState<VisitorPath | null>(null);
  /* Shaina's card, from her signature; and how the signature was last
     pressed, since a mouse opens the card by hover instead. */
  const [credit, setCredit] = useState(false);
  const creditPointer = useRef("");

  const show = useCallback(() => {
    setClosing(false);
    setChosen(null);
    setCredit(false);
    setView({ night: isNight() });
  }, []);

  useEffect(() => {
    const { pathname, search, hash } = window.location;
    /* A link chose for the visitor, and the pre-paint script already stored
       it. Clear the fragment, so a copied link does not choose for the next
       person too. */
    if (VISITOR_PATH_FRAGMENTS[hash]) {
      window.history.replaceState(window.history.state, "", `${pathname}${search}`);
    }

    /* The first open waits for its picture as well as the delay, so the scene
       comes into focus whole instead of the empty halves fading in and the
       picture landing after. The picture is only fetched now, when the modal
       is going to ask. A slow connection gets the modal at OPEN_CAP_MS
       anyway. */
    let cancelled = false;
    if (demo) {
      /* The picture first, as on the landing, but never more than a beat:
         a decode can wait on a frame that a background tab never paints. */
      const open = () => {
        const cap = new Promise((resolve) => window.setTimeout(resolve, 600));
        void Promise.race([preload(picturesFor(isNight())), cap]).then(() => {
          if (!cancelled) show();
        });
      };
      window.addEventListener(VISITOR_PATH_DEMO_EVENT, open);
      return () => {
        cancelled = true;
        window.removeEventListener(VISITOR_PATH_DEMO_EVENT, open);
      };
    }
    if (shouldAsk()) {
      const delay = new Promise((resolve) => window.setTimeout(resolve, OPEN_AFTER_MS));
      const cap = new Promise((resolve) => window.setTimeout(resolve, OPEN_CAP_MS));
      void Promise.race([Promise.all([delay, preload(picturesFor(isNight()))]), cap]).then(() => {
        if (!cancelled) show();
      });
    }
    return () => {
      cancelled = true;
    };
  }, [show, demo]);

  useEffect(
    () => () => {
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
      if (expandTimer.current !== null) window.clearTimeout(expandTimer.current);
    },
    [],
  );

  /* Open the native dialog once its content is in the DOM, and hold the page
     still behind it. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!view || !dialog) return;
    if (!dialog.open) dialog.showModal();
    /* No scroll. The sheet starts below the screen, and Safari scrolls a box to
       show the element it focuses, which left the sheet a sheet's height too
       high after it slid in. */
    panelRef.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [view]);

  /* Plays the exit, then closes and runs `after`, so a new path shows once the
     frost has lifted and the visitor sees the page move. */
  const close = useCallback((after?: () => void) => {
    if (exitTimer.current !== null) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(true);
    exitTimer.current = window.setTimeout(
      () => {
        exitTimer.current = null;
        closingOnPurpose.current = true;
        dialogRef.current?.close();
        setView(null);
        setClosing(false);
        setChosen(null);
        after?.();
      },
      instant ? 0 : EXIT_MS,
    );
  }, []);

  /* The chosen half first grows to fill the screen, so the choice reads as a
     place the visitor goes into, then the layer fades. */
  const choose = (path: VisitorPath) => {
    if (chosen) return;
    if (!demo) saveVisitorChoice(path);
    const finish = () =>
      close(() => {
        if (!demo) applyVisitorPath(path);
      });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setChosen(path);
    expandTimer.current = window.setTimeout(() => {
      expandTimer.current = null;
      finish();
    }, EXPAND_MS);
  };

  /* Escape. It is stored as "skip", no choice, so the modal does not ask
     again. (The frost takes a click too, though the halves now cover it.) No
     button is pressed, so the global click sound does not play, and this
     whoosh is the only cue, as in the image zoom overlay. */
  const dismiss = () => {
    if (!view || chosen) return;
    void uiSound.play("whoosh");
    if (!demo) saveVisitorChoice("skip");
    close();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="visitor-path-title"
      aria-describedby="visitor-path-hint"
      data-closing={closing ? "" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      /* The browser can close the dialog itself (a second Escape in quick
         succession cannot be cancelled). Keep the state in step when it does. */
      onClose={() => {
        if (closingOnPurpose.current) {
          closingOnPurpose.current = false;
          return;
        }
        if (!view) return;
        saveVisitorChoice("skip");
        setView(null);
      }}
    >
      {view ? (
        <>
          <div className={styles.frost} onClick={dismiss} aria-hidden="true" />
          {/* The finger pointer went here, after the frost; parked (see
              FingerCursor.tsx), so the screen shows the system pointer. */}
          <div ref={panelRef} tabIndex={-1} className={styles.panel}>
            <div className={`${styles.header} flex flex-col gap-1`}>
              <h2 id="visitor-path-title" className="text-lg font-bold tracking-tight">
                Let me know who you are
              </h2>
              <p id="visitor-path-hint" className="text-sm text-balance text-[var(--text-secondary)]">
                I&apos;ll show you the work that fits.
              </p>
            </div>

            <div className={styles.options} data-chosen={chosen ?? undefined}>
              {VISITOR_PATH_ORDER.map((path) => {
                const copy = VISITOR_PATHS[path];
                const variant = view.night ? "dark" : "light";
                const scene = SCENE[variant];
                return (
                  <button
                    key={path}
                    type="button"
                    onClick={() => choose(path)}
                    className={styles.option}
                    data-path={path}
                  >
                    <span className={styles.optionShot} aria-hidden>
                      <picture data-wide={scene ? "" : undefined}>
                        {scene ? <source media={SCENE_QUERY} srcSet={encodeURI(scene)} /> : null}
                        <StaticImage
                          sources={[{ src: ILLUSTRATIONS[path][variant], width: ILLUSTRATION_WIDTH }]}
                          alt=""
                          width={ILLUSTRATION_WIDTH}
                          height={ILLUSTRATION_HEIGHT}
                          style={{ "--shot-position": ILLUSTRATIONS[path].position } as CSSProperties}
                        />
                      </picture>
                    </span>
                    {path === "hiring" ? (
                      <HiringMark className={styles.optionIcon} />
                    ) : (
                      <DesignerMark className={styles.optionIcon} />
                    )}
                    <span className={`${styles.optionText} flex min-w-0 flex-col`}>
                      <span className={`${styles.optionLabel} text-sm font-semibold`}>{copy.label}</span>
                      <span className={`${styles.optionHint} text-xs text-[var(--text-secondary)]`}>{copy.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Her card opens on hover with a mouse, on a tap, and on keyboard
                focus (CSS). A mouse click leaves it to hover, so a click on
                the signature does not close the card the hover just opened. */}
            <div
              className={styles.credit}
              data-open={credit ? "" : undefined}
              onMouseEnter={() => setCredit(true)}
              onMouseLeave={() => setCredit(false)}
            >
              <button
                type="button"
                className={styles.signature}
                style={{ "--signature": SIGNATURE_MASK } as CSSProperties}
                aria-label="Signed by Shaina"
                aria-expanded={credit}
                aria-controls="visitor-path-credit"
                onPointerDown={(event) => {
                  creditPointer.current = event.pointerType;
                }}
                onClick={(event) => {
                  if (event.detail === 0 || creditPointer.current !== "mouse") setCredit((open) => !open);
                }}
              />
              <div id="visitor-path-credit" className={styles.creditCard}>
                <StaticImage
                  sources={[{ src: SHAINA_PHOTO, width: 96 }]}
                  alt=""
                  width={96}
                  height={96}
                  className={styles.creditPhoto}
                  data-zoom="off"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-semibold">Shaina</span>
                  <span className="text-xs leading-snug text-[var(--text-secondary)]">
                    Graphic designer on my team
                  </span>
                </span>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
