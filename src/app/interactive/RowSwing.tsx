"use client";

import { useEffect } from "react";

/* ─────────────────────────────────────────────────────────
 * THE SWING
 *
 * Each badge is a pendulum hung from the top of the mat. When the row
 * moves, the top of each strap moves with it and the badge lags behind;
 * when the row stops, the badge swings on, and settles. Every value here
 * is a first pass, set by eye for calm motion (no tuning session yet).
 *
 *   period      one full swing of a badge whose card hangs `at` px down;
 *               a longer strap swings slower (period grows with √length)
 *   damping     how fast a swing dies (0 never, 1 no swing at all)
 *   push        how much of the row's change of speed reaches the badge;
 *               1 is true physics, which swings far too wide on a screen
 *   most        the widest a badge shows, in degrees, however hard the
 *               row is flung
 * ───────────────────────────────────────────────────────── */
const SWING = {
  period: 1.6,
  at: 450,
  damping: 0.2,
  push: 0.18,
  most: 12,
};

/** A fast fling can carry the pendulum this far before `most` eases it. */
const RAW_LIMIT = 0.7;

/**
 * Swings the badges of a sideways row as it scrolls (Rahul, 25 November
 * 2026: "when I am moving left to right, there will be motion in the
 * badges, as per the physics"). Each badge (an `li` of the row, turned
 * about its top) is a damped pendulum driven by how fast the row's speed
 * changes: θ'' = −ω² sin θ + (a / L) cos θ − 2ζω θ', where L is the
 * distance from the top of the mat to the middle of its card, a the row's
 * acceleration, ω = √(g / L), and ζ the damping. The angle is written
 * straight to each badge's style, never React state, and the loop runs
 * only while the row moves or a badge still swings. With reduced motion
 * asked for, the badges hang still.
 */
export function RowSwing({ target }: { target: string }) {
  useEffect(() => {
    const row = document.getElementById(target);
    if (!row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const omegaAt = (2 * Math.PI) / SWING.period;
    const gravity = omegaAt * omegaAt * SWING.at;
    const most = (SWING.most * Math.PI) / 180;

    const badges = [...row.querySelectorAll<HTMLElement>(":scope > li")].map((el) => ({
      el,
      hang: el.querySelector<HTMLElement>("[data-swing-card]"),
      length: SWING.at,
      omega: omegaAt,
      theta: 0,
      spin: 0,
    }));

    /** Each pendulum's length and natural speed, from the layout. */
    const measure = () => {
      for (const b of badges) {
        if (!b.hang) continue;
        b.length = Math.max(160, b.hang.offsetTop + b.hang.offsetHeight / 2);
        b.omega = Math.sqrt(gravity / b.length);
      }
    };
    measure();

    let frame = 0;
    let running = false;
    let last = 0;
    let lastScroll = row.scrollLeft;
    let speed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      // The tops of the straps move against the scroll: content goes left
      // as scrollLeft grows. Smoothed, as scroll positions come in steps.
      const scroll = row.scrollLeft;
      const raw = -(scroll - lastScroll) / dt;
      lastScroll = scroll;
      const before = speed;
      speed += (raw - speed) * 0.5;
      const kick = (speed - before) * SWING.push;

      let moving = Math.abs(speed) > 2;
      for (const b of badges) {
        // The row's change of speed, then gravity and drag, in one step.
        b.spin += (kick / b.length) * Math.cos(b.theta);
        b.spin += (-b.omega * b.omega * Math.sin(b.theta) - 2 * SWING.damping * b.omega * b.spin) * dt;
        b.theta += b.spin * dt;
        if (Math.abs(b.theta) > RAW_LIMIT) {
          b.theta = Math.sign(b.theta) * RAW_LIMIT;
          b.spin *= 0.5;
        }
        // Eased, so a hard fling leans toward `most` and never past it.
        const shown = most * Math.tanh(b.theta / most);
        b.el.style.rotate = `${((shown * 180) / Math.PI).toFixed(3)}deg`;
        if (Math.abs(b.theta) > 0.0006 || Math.abs(b.spin) > 0.002) moving = true;
      }

      if (moving) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
        speed = 0;
        for (const b of badges) {
          b.theta = 0;
          b.spin = 0;
          b.el.style.rotate = "";
        }
      }
    };

    const onScroll = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      for (const b of badges) b.el.style.rotate = "";
    };
  }, [target]);

  return null;
}
