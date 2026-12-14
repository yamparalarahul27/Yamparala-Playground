"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { WHATSAPP_QR_LOGO, WHATSAPP_QR_ROWS, WHATSAPP_QR_SIZE, WHATSAPP_TARGET } from "../../lib/whatsapp-qr";
import styles from "./WhatsAppQr.module.css";
import StaticImage from "@/components/ui/StaticImage";

/**
 * A QR that arrives rather than appears.
 *
 * ## One signed clock
 *
 * There is no entrance animation and no exit animation. There is one clock in
 * milliseconds, and the direction it runs. Reversing it dissolves the code, and three
 * things fall out of that for free: the exit path is exactly the entrance reversed,
 * the modules that landed last are the first to leave, and a press mid-flight
 * retargets from wherever the clock already is instead of restarting.
 *
 * The clock is parked in a mount-only effect. It must not be parked in an effect that
 * depends on `open`, because then every press slams it to the far end before the run
 * effect gets a frame, everything is already assembled, and the animation looks like
 * it was never written.
 *
 * ## Dust
 *
 * Each dark module is subdivided into an 8x8 grid, which at CELL 16 is an exact 2px
 * tile on integer coordinates. A module travels as a loose cloud: every grain carries
 * its module's offset from the launch point plus its own scatter, and the scatter is
 * what makes it a cloud rather than a blurred square. As the module lands the scatter
 * goes to zero and the grains tighten into a solid block. The travel is a shape
 * moving, but what moves is not a shape.
 *
 * Landed modules draw as one filled rect rather than 64 grains. With about 430 dark
 * modules that is the difference between 27,000 draw calls a frame and a few hundred
 * once the code has settled, and it keeps the landed module perfectly crisp.
 *
 * ## The mark
 *
 * The WhatsApp mark sits in a square of modules left empty for it (WHATSAPP_QR_LOGO),
 * not on top of the code. The code is encoded at error level H, which recovers about
 * 30%, so the empty square costs nothing a scanner needs (19 November 2026: the mark
 * on its white plate used to half-cover modules round its edge and looked unfinished).
 * The mark is 5 modules wide in the 7-module square, a module of quiet round it.
 *
 * The backing store is sized to devicePixelRatio and the scale transform is set once.
 * Every draw then uses save/translate/rotate/restore and never setTransform, which
 * would silently wipe that scale and render the code at half size on a retina screen.
 */

const CELL = 16; // Integer, and divisible by the 8x8 dust subdivision. Both matter.
const GRAIN = CELL / 8; // Exactly 2px, so a landed grain never antialiases.
const CODE = WHATSAPP_QR_SIZE * CELL; // 464px at 29 modules.
/* Larger than the code on purpose: marks need somewhere to come from. 528 leaves 2
   modules of quiet margin round the code, inside the card. */
const STAGE = 528;
const ORIGIN = (STAGE - CODE) / 2;
/** The mark's width, in modules, centred in the empty square. */
const MARK = WHATSAPP_QR_LOGO.size - 2;

/** True for a module inside the square left empty for the mark. */
const underMark = (row: number, col: number) => {
  const { start, size } = WHATSAPP_QR_LOGO;
  return row >= start && row < start + size && col >= start && col < start + size;
};

/* ─────────────────────────────────────────────────────────
 * ARRIVAL
 *
 *    0ms   first module starts
 *  700ms   last module starts   (STAGGER)
 * 1320ms   last module has landed   (STAGGER + FLIGHT)
 *
 * Tuned on a DialKit panel and then baked back to constants; the panel and its two
 * packages are gone, because this repo deliberately does not ship motion.
 * ───────────────────────────────────────────────────────── */
const FLIGHT = 620; // One module's own travel.
const STAGGER = 700; // Between the first module starting and the last.
const TOTAL = FLIGHT + STAGGER;
const SPREAD = 100; // How far outside its final position a module launches from.
const SCATTER = 26; // Extra per-grain displacement at the start of a flight.
const SPIN = 0.9; // Radians a module rotates through on its way in.
const EXIT_RATE = 1.7; // Leaving is not the part worth watching.

/**
 * Colours come from the theme rather than being fixed ink on paper.
 *
 * Read at draw time, not module load, so a theme switch repaints with the new values.
 * The observer below watches `data-theme` for exactly that.
 *
 * Worth knowing: in a dark theme this inverts, light modules on a dark ground. iOS
 * Camera and Android's scanner both read inverted codes; some older third-party
 * scanners do not. If that ever matters more than matching the page, the fix is a
 * light plate behind the code in dark themes rather than tinting the modules.
 */
function themeColours() {
  const css = getComputedStyle(document.documentElement);
  return {
    ink: css.getPropertyValue("--text-primary").trim() || "#141416",
    paper: css.getPropertyValue("--surface-color").trim() || "#FCFCFC",
  };
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/** The numeric twin of cubic-bezier(0.23, 1, 0.32, 1). The built-in curves coast too
 *  much to read as a mark landing. */
const ease = (t: number) => 1 - Math.pow(1 - t, 5);

/** Deterministic per-grain jitter. A real PRNG would reshuffle the cloud on every
 *  mount; this keeps a module's dust identical run to run. */
function hash(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Module {
  /** Final top-left, in stage coordinates. */
  x: number;
  y: number;
  /** Offset from the launch point to the final position. */
  dx: number;
  dy: number;
  /** When this module starts moving, in clock ms. */
  delay: number;
  spin: number;
}

function buildModules(): Module[] {
  const mods: Module[] = [];
  const centre = STAGE / 2;

  for (let row = 0; row < WHATSAPP_QR_SIZE; row++) {
    for (let col = 0; col < WHATSAPP_QR_SIZE; col++) {
      if (WHATSAPP_QR_ROWS[row][col] !== "1" || underMark(row, col)) continue;

      const x = ORIGIN + col * CELL;
      const y = ORIGIN + row * CELL;

      // Launch from outside the code, along the ray from the centre through the
      // module, so the cloud collapses inward instead of sliding in from one edge.
      const vx = x + CELL / 2 - centre;
      const vy = y + CELL / 2 - centre;
      const len = Math.hypot(vx, vy) || 1;

      mods.push({
        x,
        y,
        dx: (vx / len) * SPREAD,
        dy: (vy / len) * SPREAD,
        delay: 0, // assigned below, once the count is known
        spin: (hash(mods.length * 7.3) - 0.5) * 2 * SPIN,
      });
    }
  }

  // Centre out, chosen over reading order, edges in, and random on the dial panel.
  // The finder squares arrive first, so it reads as structure forming rather than
  // noise accumulating; reading order wipes in like a raster.
  mods.sort((a, b) => Math.hypot(a.dx, a.dy) - Math.hypot(b.dx, b.dy));

  const last = Math.max(1, mods.length - 1);
  mods.forEach((m, i) => {
    m.delay = (i / last) * STAGGER;
  });

  return mods;
}

/* `arriveAt`: when the code should assemble, in ms after the page first
   paints, so it waits for its card in the landing's entrance
   (landing-intro.ts). Until then it holds its scattered first frame, which
   the card hides, since the card is still on its way in. */
export default function WhatsAppQr({ arriveAt = 0 }: { arriveAt?: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clockRef = useRef(TOTAL);

  /* The loop reaches `draw` through a ref rather than listing it as a dependency.
     Re-running that effect resets the previous-frame timestamp, every following frame
     then measures a delta of zero, and the clock never advances a millisecond. */
  const drawRef = useRef<((alpha: number) => void) | null>(null);
  const rafRef = useRef<number>(0);
  const dirRef = useRef(1);

  // Geometry is deterministic, so it is computed once rather than rebuilt per frame.
  const modules = useMemo(() => buildModules(), []);

  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );

  /**
   * Park the clock assembled, and fail that way.
   *
   * It used to park at zero and rely on the loop to bring the code in, which meant
   * anything stopping the loop left a blank square where a QR should be: reduced
   * motion, a backgrounded tab (browsers suspend requestAnimationFrame in one), or an
   * error in a frame. A QR that does not render is worse than one that does not
   * animate, so the resting state is the finished code and the arrival is what gets
   * added when it can actually run.
   *
   * Mount only. Parking in an effect that reads `open` would slam the clock to the far
   * end on every press, before the run effect got a frame, and nothing would move.
   */
  useEffect(() => {
    clockRef.current = TOTAL;
  }, []);

  const draw = useCallback(
    (alpha: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const { ink, paper } = themeColours();
      ctx.clearRect(0, 0, STAGE, STAGE);
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, STAGE, STAGE);
      ctx.fillStyle = ink;

      const clock = clockRef.current;

      for (let i = 0; i < modules.length; i++) {
        const m = modules[i];
        const raw = (clock - m.delay) / FLIGHT;
        if (raw <= 0) continue;

        const t = raw >= 1 ? 1 : ease(raw);

        // Landed: one crisp rect, not 64 grains.
        if (t >= 1) {
          ctx.globalAlpha = alpha;
          ctx.fillRect(m.x, m.y, CELL, CELL);
          continue;
        }

        const away = 1 - t;
        ctx.globalAlpha = alpha * t;

        ctx.save();
        ctx.translate(m.x + CELL / 2 + m.dx * away, m.y + CELL / 2 + m.dy * away);
        ctx.rotate(m.spin * away);

        for (let g = 0; g < 64; g++) {
          const gx = (g % 8) * GRAIN - CELL / 2;
          const gy = Math.floor(g / 8) * GRAIN - CELL / 2;
          const sx = (hash(i * 64 + g) - 0.5) * 2 * SCATTER * away;
          const sy = (hash(i * 64 + g + 0.5) - 0.5) * 2 * SCATTER * away;
          ctx.fillRect(gx + sx, gy + sy, GRAIN, GRAIN);
        }

        ctx.restore();
      }

      ctx.globalAlpha = 1;
    },
    [modules]
  );

  /**
   * Rewind and let it arrive again.
   *
   * Refuses where the arrival cannot actually run: under reduced motion, or in a
   * background tab, where browsers suspend requestAnimationFrame. Rewinding there
   * would set the clock to zero with nothing to advance it and leave an empty frame.
   */
  const replay = useCallback(() => {
    if (reduced || document.hidden) return;
    clockRef.current = 0;
    dirRef.current = 1;
    draw(1);
  }, [draw, reduced]);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  /** Repaint when the theme flips, since the colours are read at draw time. */
  useEffect(() => {
    const observer = new MutationObserver(() => draw(1));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [draw]);

  /** Size the backing store to dpr and set the scale transform exactly once. */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = STAGE * dpr;
    canvas.height = STAGE * dpr;
    const ctx = canvas.getContext("2d");
    ctx?.scale(dpr, dpr);
    draw(1);
  }, [draw, reduced]);

  /**
   * One loop, started on mount and never restarted.
   *
   * It used to be keyed on `open`, which looked reasonable and could not work: every
   * re-run reset the previous-frame timestamp, and the frame that followed therefore
   * measured a delta of zero. With the effect re-running the clock was reset to a
   * standing start every time and never advanced a millisecond, so nothing ever drew.
   *
   * Direction lives in a ref that a separate effect updates. That is the one piece of
   * state the loop genuinely needs to read late rather than capture, because a press
   * mid-flight has to retarget the run already in progress rather than start another.
   */
  useEffect(() => {
    if (reduced) return;

    let mounted = true;
    let last = 0;

    const tick = (now: number) => {
      if (!mounted) return;
      const dt = last === 0 ? 0 : Math.min(now - last, 48);
      last = now;

      const forward = dirRef.current > 0;
      const target = forward ? TOTAL : 0;
      const before = clockRef.current;

      if (before !== target) {
        clockRef.current = Math.max(
          0,
          Math.min(TOTAL, before + (forward ? dt : -dt * EXIT_RATE))
        );
        drawRef.current?.(1);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      mounted = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduced]);

  /**
   * Arrive when it first comes into view, rather than off screen where nobody sees it.
   *
   * The observer alone was not enough: on first commit the canvas has no laid-out
   * height yet, so the initial callback reported it as not intersecting and, already
   * being in view, nothing later moved to trigger a second one. The rect check on the
   * next frame covers that case; the observer covers the genuinely-below-the-fold one.
   */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Rewind and let it arrive, but only where motion is wanted and the loop can
    // actually run. Otherwise the code stays as it is: assembled and scannable.
    let done = false;
    let wait = 0;
    const arrive = () => {
      if (done) return;
      done = true;
      // Paint time, so the wait lines up with the CSS delays, which count
      // from the first paint too.
      const paint = performance.getEntriesByType("paint").find((e) => e.name === "first-contentful-paint");
      const remaining = arriveAt + (paint?.startTime ?? 0) - performance.now();
      if (remaining <= 0) {
        replay();
        return;
      }
      if (reduced || document.hidden) return;
      // Hold scattered (the clock at zero, going nowhere), then go.
      clockRef.current = 0;
      dirRef.current = -1;
      drawRef.current?.(1);
      wait = window.setTimeout(() => {
        if (document.hidden) {
          // The loop cannot run in a background tab: show the finished code.
          clockRef.current = TOTAL;
          dirRef.current = 1;
          drawRef.current?.(1);
          return;
        }
        dirRef.current = 1;
      }, remaining);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) arrive();
      },
      { threshold: 0.2 }
    );
    io.observe(canvas);

    const raf = requestAnimationFrame(() => {
      const r = canvas.getBoundingClientRect();
      if (r.height > 0 && r.top < window.innerHeight && r.bottom > 0) arrive();
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.clearTimeout(wait);
    };
  }, [replay, arriveAt, reduced]);

  return (
    /* From 640px only. On a phone the chat is a button in the landing's dock
       (Settings.tsx, 5 November 2026): a visitor cannot scan the screen they
       are holding, and the dock keeps the chat one tap away on every screen. */
    <div ref={rootRef} className={styles.slot} data-expanded={expanded || undefined}>
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-label="Enlarge WhatsApp QR code"
        aria-pressed={expanded}
        className={styles.code}
      >
        <canvas ref={canvasRef} className="block h-auto w-full" style={{ aspectRatio: "1 / 1" }} role="img" aria-label={`QR code linking to WhatsApp at ${WHATSAPP_TARGET}`} />
        {/* The mark, in the empty square at the code's centre, sized in modules so
            it scales with the code (and with the card's 2x enlarge). */}
        <span
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: `${((MARK * CELL) / STAGE) * 100}%` }}
        >
          <StaticImage sources={[{ src: "/logos/whatsapp.svg", width: 720 }]} alt="" width={16} height={16} data-zoom="off" className="block h-auto w-full" />
        </span>
      </button>
    </div>
  );
}
