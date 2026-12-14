import { captureDeparture, intersects } from "./scene.mjs";
import {
  flightPoses,
  GHOST_EASE,
  GHOST_TIMING,
  navigationKey,
  RunFence,
  readerReveal,
  sameTitle,
} from "./ghost-model.mjs";

const TYPE_PROPERTIES = [
  "fontFamily",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "fontStretch",
  "lineHeight",
  "letterSpacing",
  "wordSpacing",
  "textTransform",
  "textAlign",
  "color",
  "fontFeatureSettings",
  "fontVariationSettings",
  "fontKerning",
  "fontOpticalSizing",
  "whiteSpace",
  "textWrap",
  "wordBreak",
  "overflowWrap",
  "direction",
  "hyphens",
  "tabSize",
  "textIndent",
];
const transform = ({ x, y, scale }) =>
  `translate(${x}px,${y}px) scale(${scale})`;
const bounds = (element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { left, top, width, height };
};

function boundedWait(promise, signal, milliseconds) {
  return new Promise((resolve) => {
    let done = false;
    const finish = (value) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      resolve(value);
    };
    const abort = () => finish(false);
    const timer = setTimeout(() => finish(false), milliseconds);
    signal.addEventListener("abort", abort, { once: true });
    Promise.resolve(promise).then(
      () => finish(true),
      () => finish(false),
    );
    if (signal.aborted) finish(false);
  });
}

export function createTextGhost({
  layer,
  navigate,
  publish = () => {},
  accepts = () => true,
  historyIdentity = () => null,
}) {
  const fence = new RunFence();
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const sourcePositions = new Map();
  const readingPositions = new Map();
  let currentPage = null;
  // The whole choreography runs 35% slower than the studied timings (Rahul,
  // 27 November 2026: the click felt too fast). Slow study mode is 4x this.
  const PACE = 1.35;
  let speed = PACE;
  let disabled = false;
  let disposed = false;
  let history = [];
  let lastLanding = null;
  let viewportWidth = innerWidth;
  let pendingRoute = null;
  const cleanups = [];
  const requestRoute = (href) => {
    pendingRoute = navigationKey(href, location.href);
    navigate(href);
  };
  const on = (target, type, handler, options) => {
    target.addEventListener(type, handler, options);
    cleanups.push(() => target.removeEventListener(type, handler, options));
  };
  const emit = (phase, message = "", run = fence.current) => {
    history = [
      ...history.slice(-19),
      `${Math.round(performance.now())}ms ${run ? `#${run.sequence} ` : ""}${phase} ${message}`.trim(),
    ];
    if (!disposed)
      publish({
        phase,
        motion: run ? "turnstile" : null,
        message,
        paused: Boolean(run?.paused),
        run: run?.sequence ?? 0,
        ghosts: layer.querySelectorAll(".live-text-ghost").length,
        hidden: document.querySelectorAll("[data-ghost-hidden]").length,
        history: history.join("\n"),
        lastLanding,
      });
  };
  const animations = (run) => [...run.animations];
  function remember(run, element, property, value) {
    if (!element) return;
    const previous = element.style[property];
    run.restore.push(() => {
      element.style[property] = previous;
    });
    element.style[property] = value;
  }
  function hideTitle(run, element) {
    remember(run, element, "visibility", "hidden");
    element.setAttribute("data-ghost-hidden", "");
    run.restore.push(() => element.removeAttribute("data-ghost-hidden"));
  }
  function holdPage(run, element) {
    if (!element) return;
    const previous = element.inert;
    element.inert = true;
    run.restore.push(() => {
      element.inert = previous;
    });
  }
  function cleanup(run) {
    clearTimeout(run.watchdog);
    animations(run).forEach((animation) => animation.cancel());
    run.restore
      .splice(0)
      .reverse()
      .forEach((restore) => restore());
    run.ghost?.remove();
    run.departurePage?.remove();
  }
  function cancel(reason = "animation canceled") {
    fence.abort(reason);
    emit("idle", reason, null);
  }
  function watchdog(run) {
    clearTimeout(run.watchdog);
    // Counted on the page clock (performance.now), not a plain timer, so a
    // slow-motion tool such as YamSlow stretches it with the animations it
    // slows; a slowed transition would otherwise time out halfway.
    const started = performance.now();
    const check = () => {
      if (!fence.owns(run)) return;
      if (performance.now() - started >= 10000) cancel("navigation timeout: content revealed");
      else run.watchdog = setTimeout(check, 250);
    };
    run.watchdog = setTimeout(check, 250);
  }
  function animate(
    run,
    element,
    keyframes,
    duration,
    { delay = 0, ease = GHOST_EASE.arrive, fill = "both" } = {},
  ) {
    if (!element || !fence.owns(run)) return Promise.resolve();
    const animation = element.animate(keyframes, {
      duration: duration * speed,
      delay: delay * speed,
      easing: ease,
      fill,
    });
    run.animations.add(animation);
    if (run.paused) animation.pause();
    return animation.finished.catch(() => undefined);
  }
  function typeset(ghost, element) {
    const style = getComputedStyle(element);
    TYPE_PROPERTIES.forEach((property) => {
      ghost.style[property] = style[property];
    });
    // Exact content width avoids a one-pixel rounding change creating new line breaks.
    ghost.style.width = `${element.getBoundingClientRect().width}px`;
    return parseFloat(style.fontSize);
  }
  function turns(page) {
    if (!page) return [];
    return [...page.querySelectorAll("[data-ghost-turn]")]
      .filter((element) => !element.parentElement.closest("[data-ghost-turn]"))
      .map((element) => ({ element, rect: bounds(element) }))
      .sort((a, b) => a.rect.top + a.rect.left * 0.35 - b.rect.top - b.rect.left * 0.35);
  }
  function visible({ element, rect }) {
    const viewport = { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const reader = element.closest("[data-minimal-scroll]");
    return intersects(rect, viewport) && (!reader || intersects(rect, bounds(reader)));
  }
  function turn(run, items, incoming, { base, clear = true } = {}) {
    const angle = incoming
      ? run.direction === "back"
        ? 48
        : -62
      : run.direction === "back"
        ? -56
        : 70;
    // Metro's turnstile feathers by row (27 November 2026): the delay depends
    // only on height, so everything at the same height turns at the same
    // moment in every column, and the page sweeps top to bottom as one
    // surface. It used to follow list order, so columns drifted out of step.
    const top0 = Math.min(...items.map(({ rect }) => rect.top));
    const row = (rect) => Math.min(1, Math.max(0, rect.top - top0) / Math.max(1, innerHeight));
    const rowDelay = (rect) => incoming ? row(rect) * 12 * GHOST_TIMING.enterStagger : row(rect) * 10 * GHOST_TIMING.exitStagger;
    // A rail's cards share a row, so they also feather left to right, a beat
    // apart (30 November 2026): the first card turns, the next one follows.
    const across = (rect) => Math.min(1, Math.max(0, rect.left) / Math.max(1, innerWidth)) *
      6 * (incoming ? GHOST_TIMING.enterStagger : GHOST_TIMING.exitStagger);
    return items.map(({ element, rect }) => {
      const sweep = rowDelay(rect) + (element.hasAttribute("data-ghost-cell") ? across(rect) : 0);
      // Our project mastheads can sit above a separate editorial hero. Let the
      // travelling label clear that text before the hero becomes readable.
      const clearance = clear && incoming && run.direction === "forward" && run.targetRect && run.source &&
        rect.top >= run.targetRect.top + run.targetRect.height && rect.top < run.source.top + run.source.height ? 140 : 0;
      // Phones turn too (Rahul, 30 November 2026: "like Zune, when we click,
      // they rotate"). Until then phones used a flat lift and fade, after the
      // Windows Phone drill-in footage; every width now runs the same turnstile.
      const flat = "perspective(2000px) rotateY(0deg)";
      const rotated = `perspective(2000px) rotateY(${angle}deg)`;
      remember(run, element, "transformOrigin", `${-rect.left}px 50%`);
      return animate(
        run,
        element,
        incoming
          ? [
              { transform: rotated, opacity: 0 },
              { opacity: 1, offset: 0.3 },
              { transform: flat, opacity: 1 },
            ]
          : [
              { transform: flat, opacity: 1 },
              // Start fading at 30%, not 50%: content near the turnstile's left
              // pivot barely rotates and otherwise looked stuck (27 November 2026).
              { opacity: 1, offset: 0.3 },
              { transform: rotated, opacity: 0 },
            ],
        incoming ? GHOST_TIMING.enter : GHOST_TIMING.exit,
        {
          delay: incoming
            ? (base ?? GHOST_TIMING.enterDelay) + clearance + sweep
            : (base ?? 0) + sweep,
          ease: incoming ? GHOST_EASE.arrive : GHOST_EASE.away,
        },
      );
    });
  }
  function findTitle(page, id) {
    return (
      [...(page?.querySelectorAll(`[data-ghost-title="${CSS.escape(id)}"]`) ?? [])].find(element => !element.closest('[data-work-surface][aria-hidden="true"]')) ?? null
    );
  }
  function begin(href, id, direction = "forward", historyNavigation = false) {
    if (disposed) return false;
    if (!accepts(location.pathname)) return false;
    const destination = new URL(href, location.href);
    if (
      destination.origin !== location.origin ||
      !accepts(destination.pathname)
    )
      return false;
    const key = navigationKey(href, location.href);
    if (fence.current?.key === key) {
      emit("duplicate ignored", key);
      return true;
    }
    if (!historyNavigation && key === navigationKey(location.href)) {
      const pending = pendingRoute && pendingRoute !== key;
      cancel(
        pending ? "return to source superseded pending route" : "same URL",
      );
      // Cancel the router's pending transition as well as our visual run.
      if (pending) requestRoute(href);
      return true;
    }
    // A reverse action can arrive while the title is still travelling. Rebase
    // that live text at its painted pose, rather than teleporting to the header.
    const previousGhost = fence.current?.id === (id ?? currentPage?.dataset.ghostId) ? fence.current?.ghost : null;
    let carriedTitle = null;
    if (previousGhost?.isConnected) {
      const rect = bounds(previousGhost);
      const style = getComputedStyle(previousGhost);
      const scale = rect.width / parseFloat(style.width);
      if (scale > 0 && Number.isFinite(scale)) {
        const typography = Object.fromEntries(TYPE_PROPERTIES.map((property) => [property, style[property]]));
        ["fontSize", "lineHeight", "letterSpacing", "wordSpacing", "textIndent"].forEach((property) => {
          if (typography[property]?.endsWith("px")) typography[property] = `${parseFloat(typography[property]) * scale}px`;
        });
        carriedTitle = { rect, typography, font: parseFloat(style.fontSize) * scale };
      }
    }
    fence.abort("newer navigation");
    currentPage = [...document.querySelectorAll("[data-ghost-page]")].find(
      (page) => page.getClientRects().length && !page.closest("[hidden]"),
    );
    id ||= currentPage?.dataset.ghostId;
    if (disabled || media.matches) {
      emit("idle", "motion off; normal route");
      if (!historyNavigation) requestRoute(href);
      return true;
    }

    let run;
    lastLanding = null;
    run = fence.open((reason) => {
      cleanup(run);
      emit("canceled", reason, run);
    });
    Object.assign(run, {
      key,
      id,
      direction,
      historyNavigation,
      animations: new Set(),
      restore: [],
      paused: false,
      arrived: false,
    });
    if (currentPage?.dataset.ghostPath) readingPositions.set(currentPage.dataset.ghostPath, { x: scrollX, y: scrollY });
    const candidate = findTitle(currentPage, id);
    // A deeply scrolled article has no on-screen title to lift. Preserve the
    // reverse scene without inventing a flight from far outside the viewport.
    const source = candidate && (carriedTitle || visible({ element: candidate, rect: bounds(candidate) })) ? candidate : null;
    run.departurePage = currentPage ? captureDeparture(currentPage, layer) : null;
    const sourceTurns = turns(run.departurePage).filter(visible);
    const departureTitle = findTitle(run.departurePage, id);
    if (departureTitle) departureTitle.style.visibility = "hidden";
    const sourceCard = sourceTurns.find((item) =>
      item.element.contains(departureTitle),
    );
    run.scroll = { x: scrollX, y: scrollY };
    if (source) {
      run.source = carriedTitle?.rect ?? bounds(source);
      run.anchor = source;
      run.anchorRect = bounds(source);
      run.ghost = document.createElement("div");
      run.ghost.className = "live-text-ghost";
      run.ghost.textContent = source.textContent;
      run.ghost.setAttribute("aria-hidden", "true");
      run.ghost.dataset.owner = String(run.sequence);
      Object.assign(run.ghost.style, {
        left: `${run.source.left}px`,
        top: `${run.source.top}px`,
      });
      run.sourceFont = typeset(run.ghost, source);
      if (carriedTitle) {
        Object.assign(run.ghost.style, carriedTitle.typography, { width: `${carriedTitle.rect.width}px` });
        run.sourceFont = carriedTitle.font;
      }
      layer.append(run.ghost);
      hideTitle(run, source);
      if (direction === "forward") {
        const reader = source.closest("[data-minimal-scroll]");
        layer.dataset.readerSource = JSON.stringify({ id, scroll: reader?.scrollTop });
        sourcePositions.set(id, {
          x: scrollX, y: scrollY,
          readerScroll: reader?.scrollTop,
          readerKey: source.closest("[data-work-surface]")?.getAttribute("data-work-surface") ?? reader?.getAttribute("aria-label"),
        });
      }
    }
    holdPage(run, currentPage);
    remember(run, currentPage, "visibility", "hidden");
    // A tile tapped on the hub leaves last, alone. On Back the "card" is a
    // project page's header, and it turns with its own row, so the page still
    // sweeps top to bottom (27 November 2026, found with a YamSlow snapshot).
    const leavesLast = direction === "forward";
    const departure = turn(
      run,
      sourceTurns.filter((item) => !leavesLast || item !== sourceCard),
      false,
    );
    // Parts the visibility test left out must not linger on an empty page.
    turns(run.departurePage).filter((item) => !visible(item)).forEach(({ element }) =>
      departure.push(animate(run, element, [{ opacity: 1 }, { opacity: 0 }], GHOST_TIMING.exit, { ease: "linear" })));
    // The selected surface leaves last and whole, as a Metro tile does (27
    // November 2026); it used to fade to a pale box. Its title already flies
    // in its own layer, so turning the card does not move the title.
    // Last, but only just: the title's flight waits for this turn to finish.
    const cardLeaves = 10 * GHOST_TIMING.exitStagger + GHOST_TIMING.exit / 4;
    if (sourceCard && leavesLast) departure.push(...turn(run, [sourceCard], false, { base: cardLeaves }));
    // Lines under the title leave first ("On the App Store" under YamDrive,
    // the intro under a project title): that fade is the tap's signal. The
    // title stays where it is until it flies; it no longer dips (Rahul,
    // 30 November 2026: down, then up, read as a detour).
    const underTitle = sourceCard && run.source
      ? [...sourceCard.element.querySelectorAll("[data-ghost-part]")].filter((element) => bounds(element).top >= run.source.top)
      : [];
    underTitle.forEach((element) => departure.push(animate(run, element,
      [{ opacity: 1 }, { opacity: 0 }], GHOST_TIMING.partExit, { ease: "linear" })));
    if (run.ghost) {
      const ink = getComputedStyle(currentPage).color;
      const sourceInk = getComputedStyle(run.ghost).color;
      // White tile labels need the hub's ink once their coloured surface has
      // gone. The card is opaque for the first half of its turn, so switch then.
      departure.push(animate(run, run.ghost, [{ color: sourceInk }, { color: ink }],
        GHOST_TIMING.exit / 2, { delay: (leavesLast ? cardLeaves : 0) + GHOST_TIMING.exit / 2, ease: "linear" }).then(() => {
          if (fence.owns(run)) run.ghost.style.color = ink;
        }));
    }
    run.departure = Promise.all(departure);
    run.departure.then(() => {
      run.departurePage?.remove();
      if (fence.owns(run) && !run.arrived)
        emit("waiting", "holding live title while the route loads", run);
    });
    watchdog(run);
    emit("lift", run.ghost ? id : "no matching source; turnstile only", run);
    try {
      if (!historyNavigation) requestRoute(href);
    } catch {
      pendingRoute = null;
      cancel("router rejected navigation");
    }
    return true;
  }
  function arrive(page) {
    currentPage = page;
    if (pendingRoute === navigationKey(location.href)) pendingRoute = null;
    const run = fence.current;
    if (!run) return;
    if (navigationKey(location.href) !== run.key) {
      emit("unrelated commit", navigationKey(location.href), run);
      return;
    }
    if (run.arrived) return;
    run.arrived = true;
    holdPage(run, page);
    remember(run, page, "visibility", "hidden");
    const target = findTitle(page, run.id);
    if (target) hideTitle(run, target);
    const saved = run.historyNavigation
      ? readingPositions.get(location.pathname)
      : run.direction === "back" ? sourcePositions.get(run.id) : null;
    run.scroll = { x: scrollX, y: scrollY };
    const incoming = turns(page);
    const targetCard = incoming.find((item) => item.element.contains(target));
    incoming.forEach(({ element }) => remember(run, element, "opacity", "0"));
    // A rail's cards grow a little as they turn in toward the viewer. While a
    // rail sits at its start, let them pass its top and bottom; the sides stay
    // clipped, so nothing widens the page. A scrolled rail keeps its clip.
    page.querySelectorAll("[data-ghost-rail]").forEach((rail) => {
      if (rail.scrollLeft) return;
      remember(run, rail, "overflowX", "clip");
      remember(run, rail, "overflowY", "visible");
    });
    // Hide synchronously in the layout effect, before the incoming document paints.
    void (async () => {
      await run.departure;
      if (!fence.owns(run)) return;
      await boundedWait(document.fonts.ready, run.controller.signal, 400);
      if (!fence.owns(run)) return;
    window.scrollTo({
      left: saved?.x ?? 0,
      top: saved?.y ?? 0,
      behavior: "instant",
    });
    if (run.direction === "back" && target) {
      // Only the reader owns vertical reveal. scrollIntoView can also pan
      // Safari's transform-driven track and break the section geometry.
      const reader = target.closest("[data-minimal-scroll]");
      if (reader) {
        const origin = sourcePositions.get(run.id);
        const readerKey = target.closest("[data-work-surface]")?.getAttribute("data-work-surface") ?? reader.getAttribute("aria-label");
        // Next's native history restoration can run after the home commits.
        // Restore the actual source reader before measuring the returning title.
        if (origin?.readerKey === readerKey && Number.isFinite(origin?.readerScroll))
          reader.scrollTop = origin.readerScroll;
        const beforeReveal = reader.scrollTop;
        reader.scrollTop = readerReveal(
          reader.scrollTop,
          bounds(target),
          bounds(reader),
        );
        layer.dataset.readerReturn = JSON.stringify({ id: run.id, origin: origin?.readerScroll, key: readerKey, sourceKey: origin?.readerKey, beforeReveal, afterReveal: reader.scrollTop });
      }
    }
      run.scroll = { x: scrollX, y: scrollY };
      incoming.forEach((item) => { item.rect = bounds(item.element); });
      const targetRect = target ? bounds(target) : null;
      run.anchor = target;
      run.anchorRect = targetRect;
      run.targetRect = targetRect;
      run.measuredDestination = true;
      page.style.visibility = "";
      page.inert = false;
      const incomingAnimations = incoming
        .filter((item) => item !== targetCard && visible(item))
        .map((item) => {
          item.element.style.opacity = "";
          return item;
        });
      // Parts outside the viewport are restored without a delayed entrance.
      incoming.filter((item) => item !== targetCard && !visible(item)).forEach(({ element }) => { element.style.opacity = ""; });
      // Top to bottom: the header's own lines arrive as the title lands, then the
      // sections below them follow (27 November 2026). They used to arrive first.
      const headerParts = targetCard
        ? [...targetCard.element.querySelectorAll("[data-ghost-part]")]
            .map((element) => ({ element, rect: bounds(element) }))
            .sort((a, b) => a.rect.top - b.rect.top)
        : [];
      const entering = turn(run, incomingAnimations, true, headerParts.length
        ? { base: GHOST_TIMING.partDelay + (headerParts.length + 1) * GHOST_TIMING.enterStagger, clear: false }
        : {});
      if (targetCard) {
        targetCard.element.style.opacity = "";
        entering.push(animate(run, targetCard.element,
          [{ opacity: 0 }, { opacity: 1 }], GHOST_TIMING.partEnter, { ease: "linear" }));
        // On Back the title lands in its tile, and the line under it ("On the
        // App Store") fades back in once it has landed: the mirror of the tap
        // (Rahul, 30 November 2026).
        const landsUnder = run.direction === "back" && targetRect
          ? headerParts.filter(({ rect }) => rect.top >= targetRect.top)
          : [];
        landsUnder.forEach(({ element }) => entering.push(animate(run, element,
          [{ opacity: 0 }, { opacity: 1 }], GHOST_TIMING.partEnter, { delay: GHOST_TIMING.fly, ease: "linear" })));
        // The header's own lines (intro, links, buttons) turn in one by one
        // once the title has landed, rather than fading in flat (27 November 2026).
        entering.push(...turn(run, headerParts.filter((part) => !landsUnder.includes(part)), true, { base: GHOST_TIMING.partDelay, clear: false }));
      }
      if (
        run.ghost &&
        target &&
        sameTitle(run.ghost.textContent, target.textContent) &&
        visible({ element: target, rect: targetRect })
      ) {
        // Cancel only the ghost's own departure (its colour change); preserve the rest of the outgoing turnstile.
        run.ghost.getAnimations().forEach((animation) => animation.cancel());
        const sourceColor = getComputedStyle(run.ghost).color;
        const targetFont = typeset(run.ghost, target);
        void animate(
          run,
          run.ghost,
          [{ color: sourceColor }, { color: run.ghost.style.color }],
          GHOST_TIMING.fly * 0.6,
          { ease: "linear" },
        );
        const poses = flightPoses(
          run.source,
          targetRect,
          run.sourceFont,
          targetFont,
        );
        emit(
          "fly",
          `destination typeset: ${run.ghost.style.width}; font ${targetFont}px`,
          run,
        );
        await animate(
          run,
          run.ghost,
          [
            { transform: transform(poses.from) },
            { transform: transform(poses.to) },
          ],
          GHOST_TIMING.fly,
        );
        if (!fence.owns(run)) return;
        // Compare live DOM text at the landing endpoint, not a screenshot bitmap.
        const landed = bounds(run.ghost);
        const error = Math.max(
          Math.abs(landed.left - targetRect.left),
          Math.abs(landed.top - targetRect.top),
          Math.abs(landed.width - targetRect.width),
          Math.abs(landed.height - targetRect.height),
        );
        run.landingError = error;
        const lines = (element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return new Set(
            [...range.getClientRects()].map((rect) => Math.round(rect.top)),
          ).size;
        };
        lastLanding = {
          id: run.id,
          run: run.sequence,
          error,
          target: targetRect,
          ghost: landed,
          targetLines: lines(target),
          ghostLines: lines(run.ghost),
        };
        target.style.visibility = "";
        target.removeAttribute("data-ghost-hidden");
        emit("handoff", `max endpoint error ${error.toFixed(3)}px`, run);
        await animate(
          run,
          run.ghost,
          [{ opacity: 1 }, { opacity: 0 }],
          GHOST_TIMING.handoff,
          { ease: "linear" },
        );
      } else {
        if (run.ghost) entering.push(animate(run, run.ghost,
          [{ opacity: 1 }, { opacity: 0 }], GHOST_TIMING.partExit, { ease: "linear" }));
        if (target) {
          target.style.visibility = "";
          target.removeAttribute("data-ghost-hidden");
        }
        emit("turn-in", "no visible title pair; scene continuity", run);
      }
      await Promise.all(entering);
      if (!fence.owns(run)) return;
      const error = run.landingError;
      cleanup(run);
      fence.close(run);
      target?.focus({ preventScroll: true });
      emit(
        "idle",
        `landed ${run.id}${error === undefined ? "" : `; error ${error.toFixed(3)}px`}`,
        null,
      );
    })().catch(() => {
      if (fence.owns(run)) cancel("choreography failed; real content revealed");
    });
  }
  function pause() {
    const run = fence.current;
    if (!run) return;
    run.paused = !run.paused;
    clearTimeout(run.watchdog);
    animations(run).forEach((animation) =>
      run.paused ? animation.pause() : animation.play(),
    );
    if (!run.paused) watchdog(run);
    emit(run.paused ? "paused" : "resumed", "", run);
  }
  on(window, "popstate", () => {
    pendingRoute = null;
    // The browser has already chosen its history entry. Capture the still-live
    // source synchronously; never push a synthetic entry for Back or Forward.
    const path = location.pathname;
    const source = currentPage;
    if (source?.isConnected && source.dataset.ghostPath !== path && accepts(path)) {
      const identity = historyIdentity(path, source);
      if (identity && begin(location.href, identity, path === "/" ? "back" : "forward", true)) return;
    }
    cancel("ordinary browser history traversal");
  });
  on(window, "resize", () => {
    const widthChanged = Math.abs(innerWidth - viewportWidth) > 1;
    viewportWidth = innerWidth;
    const run = fence.current;
    if (!run) return;
    // Safari's bottom address bar changes height during a normal route scroll.
    // Keep the flight when its actual text geometry is unchanged; cancel a
    // genuine reflow rather than mistaking browser chrome for an interruption.
    const rect = run.anchor?.isConnected ? bounds(run.anchor) : null;
    const moved =
      rect &&
      run.anchorRect &&
      ["left", "top", "width", "height"].some(
        (key) => Math.abs(rect[key] - run.anchorRect[key]) > 1,
      );
    if (widthChanged || moved) cancel("viewport changed title geometry");
  });
  on(window, "keydown", (event) => {
    if (event.key === "Escape") cancel("Escape");
  });
  on(
    window,
    "scroll",
    () => {
      const run = fence.current;
      // Next restores native history scroll after committing the page. During
      // that pre-measurement window it is expected layout work, not an abort.
      if (run?.historyNavigation && !run.measuredDestination) {
        run.scroll = { x: scrollX, y: scrollY };
        return;
      }
      if (
        run &&
        (Math.abs(scrollX - run.scroll.x) > 1 ||
          Math.abs(scrollY - run.scroll.y) > 1)
      )
        cancel("reading position changed");
    },
    { passive: true },
  );
  on(media, "change", () => {
    if (media.matches) cancel("OS reduced motion");
  });
  on(document, "visibilitychange", () => {
    if (document.hidden) cancel("document hidden");
  });
  on(document.fonts, "loadingdone", () => {
    const run = fence.current;
    // Destination fonts are awaited before measurement. Loading an unrelated
    // family must not abort the captured source or the incoming handoff.
    if (!run?.measuredDestination || !run.anchor?.isConnected) return;
    const rect = bounds(run.anchor);
    if (
      ["left", "top", "width", "height"].some(
        (key) => Math.abs(rect[key] - run.anchorRect[key]) > 1,
      )
    )
      cancel("font metrics changed title geometry");
  });
  return {
    begin,
    arrive,
    pause,
    cancel,
    mode(value) {
      speed = value === "slow" ? 4 * PACE : PACE;
      disabled = value === "off";
      cancel(`inspection mode ${value}`);
    },
    error() {
      pendingRoute = null;
      cancel("route failed; real error page revealed");
    },
    destroy() {
      cancel("layout unmounted");
      disposed = true;
      cleanups.forEach((cleanup) => cleanup());
      layer.replaceChildren();
    },
  };
}
