export const GHOST_TIMING = Object.freeze({
  exit: 210,
  exitStagger: 12,
  fly: 420,
  enter: 380,
  enterDelay: 90,
  enterStagger: 20,
  handoff: 120,
  partExit: 110,
  partEnter: 260,
  partDelay: 380,
});
export const GHOST_EASE = Object.freeze({
  away: "cubic-bezier(.5,0,.88,.32)",
  arrive: "cubic-bezier(.1,.9,.2,1)",
});

export function sameTitle(source, target) {
  const normalize = (value) => value.replace(/\s+/g, " ").trim();
  return normalize(source) === normalize(target);
}

// The reference switches to destination typesetting BEFORE flight, then scales
// that real text. It does not interpolate a bitmap or tween font-size per frame.
// The flight starts where the title sits. The reference dipped it first (12px
// down, 26px and 90% on Back), but the title then read as going down before
// going up; the line under it fading out is the tap's signal now (Rahul,
// 30 November 2026).
export function flightPoses(source, target, sourceFont, targetFont) {
  if (!(sourceFont > 0 && targetFont > 0))
    throw new RangeError("Font sizes must be positive.");
  return {
    from: { x: 0, y: 0, scale: sourceFont / targetFont },
    to: { x: target.left - source.left, y: target.top - source.top, scale: 1 },
  };
}

export function navigationKey(href, base = "http://study.local") {
  const url = new URL(href, base);
  url.searchParams.sort();
  return `${url.pathname}${url.search}`;
}

// Every asynchronous continuation must still own its run. Closing an older run
// cannot clear the newer one, even if a canceled Animation.finished rejects late.
export class RunFence {
  current = null;
  sequence = 0;
  open(cleanup) {
    this.abort("superseded");
    const run = {
      sequence: ++this.sequence,
      controller: new AbortController(),
      cleanup,
    };
    this.current = run;
    return run;
  }
  owns(run) {
    return this.current === run && !run.controller.signal.aborted;
  }
  close(run) {
    if (!this.owns(run)) return false;
    this.current = null;
    return true;
  }
  abort(reason) {
    const run = this.current;
    if (!run) return;
    this.current = null;
    run.controller.abort(reason);
    run.cleanup(reason);
  }
}

// Reveal a returning title within its reader, without scrolling ancestors.
export function readerReveal(scrollTop, title, frame) {
  if (title.top < frame.top || title.height > frame.height)
    return Math.max(0, scrollTop + title.top - frame.top);
  const overflow = title.top + title.height - frame.top - frame.height;
  return overflow > 0 ? scrollTop + overflow : scrollTop;
}
