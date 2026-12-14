/** Disjoint parts: moving an ancestor and its child would multiply their transforms. */
export function prepareScene(page) {
  if (page.dataset.ghostId === "home") {
    const cover = (element) => {
      if (element.hasAttribute("data-ghost-turn")) return;
      if (element.querySelector("[data-ghost-turn]")) [...element.children].forEach(cover);
      else element.setAttribute("data-ghost-turn", "");
    };
    page.querySelectorAll("[data-minimal-scroll]").forEach((reader) => [...reader.children].forEach(cover));
    return;
  }
  const title = page.querySelector("[data-ghost-title]");
  if (!title) return;
  const header = title.closest("header, section") ?? title.parentElement;
  header.setAttribute("data-ghost-turn", "");
  [...header.children].filter((child) => !child.contains(title)).forEach((child) =>
    child.setAttribute("data-ghost-part", ""),
  );
  // Walk the title branch, rather than guessing which sections happen to be
  // above the fold before fonts, media and scroll restoration have settled.
  for (let branch = header; branch && branch !== page; branch = branch.parentElement) {
    [...branch.parentElement.children].filter((child) => child !== branch && !["SCRIPT", "STYLE"].includes(child.tagName)).forEach(split);
  }
}

/** A sideways rail's cards turn one by one, like Zune tiles, not as one slab
 * (Rahul, 30 November 2026). A piece that holds a rail breaks into its
 * children down to the rail; a piece without one still turns whole. A piece
 * marked `data-ghost-split` breaks into its lines too: the YamDrive intro,
 * which sits under the pivot, away from the title it used to share a header
 * with, so its lines still turn one by one. */
function split(element) {
  if (["SCRIPT", "STYLE"].includes(element.tagName)) return;
  if (element.hasAttribute("data-ghost-rail")) {
    [...element.children].forEach((card) => {
      card.setAttribute("data-ghost-turn", "");
      card.setAttribute("data-ghost-cell", "");
    });
  // A wrapper that holds a split piece breaks down to it too (Trade Lab, 30
  // November 2026), so a page with no rail still turns its intro line by line.
  } else if (element.hasAttribute("data-ghost-split") || element.querySelector("[data-ghost-rail], [data-ghost-split]")) [...element.children].forEach(split);
  else element.setAttribute("data-ghost-turn", "");
}

export function intersects(a, b) {
  return a.width > 0 && a.height > 0 && a.left < b.left + b.width &&
    a.left + a.width > b.left && a.top < b.top + b.height && a.top + a.height > b.top;
}

/** A visual departure survives the router removing its source DOM. Text still
 * flies as real, destination-typeset DOM in a separate layer. */
export function captureDeparture(page, layer) {
  const rect = page.getBoundingClientRect();
  const clone = page.cloneNode(true);
  clone.removeAttribute("data-ghost-page");
  clone.setAttribute("data-minimal-departure", "");
  clone.setAttribute("aria-hidden", "true");
  clone.inert = true;
  Object.assign(clone.style, {
    position: "absolute", inset: "auto", left: `${rect.left}px`, top: `${rect.top}px`,
    width: `${rect.width}px`, height: `${rect.height}px`, margin: "0", pointerEvents: "none",
  });
  // A cloned node restarts its CSS animations, so a section with a fade-in
  // replayed it while the page was leaving (27 November 2026, found with a
  // YamSlow snapshot). Note each element's running CSS animations first.
  const running = new Map();
  for (const animation of document.getAnimations?.() ?? []) {
    const target = animation.effect?.target;
    if (!animation.animationName || !target || !page.contains(target)) continue;
    running.set(target, [...(running.get(target) ?? []), animation]);
  }
  const originals = [page, ...page.querySelectorAll("*")];
  const copies = [clone, ...clone.querySelectorAll("*")];
  const scroll = [];
  originals.forEach((original, index) => {
    const copy = copies[index];
    copy.removeAttribute("id");
    copy.style.viewTransitionName = "none";
    // Cloned nodes must not start another intro, media playback or form action.
    // Hold each copied CSS animation at the frame its original shows now.
    const css = running.get(original);
    if (copy.classList.contains("animate-enter")) copy.style.animation = "none";
    else if (css?.length === 1 && css[0].currentTime !== null) {
      copy.style.animationDelay = `${(css[0].effect.getTiming().delay ?? 0) - css[0].currentTime}ms`;
      copy.style.animationPlayState = "paused";
    } else if (css?.length) copy.style.animation = "none";
    // A finished entrance (a fade-in that already ran) would start again on
    // the copy; hold its end state instead.
    else if (getComputedStyle(original).animationName !== "none") copy.style.animation = "none";
    // The panorama title repeats off screen for its loop. A turnstile swings
    // off-screen content into view, so that copy would read twice (27 November 2026).
    if (copy.classList.contains("minimal-panorama-title") &&
      !intersects(original.getBoundingClientRect(), { left: 0, top: 0, width: innerWidth, height: innerHeight }))
      copy.style.visibility = "hidden";
    if (original.scrollTop || original.scrollLeft) scroll.push([copy, original.scrollTop, original.scrollLeft]);
    if (copy.tagName === "VIDEO") {
      copy.autoplay = false;
      copy.removeAttribute("autoplay");
      copy.preload = "none";
    }
  });
  layer.prepend(clone);
  scroll.forEach(([copy, top, left]) => { copy.scrollTop = top; copy.scrollLeft = left; });
  // A turning block swings sideways past its column's edge, and the column
  // used to cut it into slices (27 November 2026). In the copy, columns now
  // clip only top and bottom; a translate keeps each one's scroll offset.
  clone.querySelectorAll("[data-minimal-scroll], .minimal-work-viewport").forEach((box) => {
    const top = box.scrollTop;
    box.style.overflowX = "visible";
    box.style.overflowY = "clip";
    if (top) [...box.children].forEach((child) => { child.style.translate = `0 ${-top}px`; });
  });
  // A rail's cards now turn one by one (30 November 2026). Turning toward the
  // viewer, a card grows past the rail's top and bottom, so the copy clips the
  // sides only; a translate keeps the rail's sideways scroll.
  clone.querySelectorAll("[data-ghost-rail]").forEach((rail) => {
    const left = rail.scrollLeft;
    rail.style.overflowX = "clip";
    rail.style.overflowY = "visible";
    if (left) [...rail.children].forEach((card) => { card.style.translate = `${-left}px 0`; });
  });
  return clone;
}
