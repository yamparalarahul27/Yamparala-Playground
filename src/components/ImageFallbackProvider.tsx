"use client";

import { useEffect } from "react";

// Site-wide handling for images that fail to load. Mounted once in the root
// layout beside ImageZoomProvider, and like it a delegated listener rather than
// a per-image prop: `onError` on next/image only works from client components,
// and most pages here are server components, so a prop would have reached
// almost none of the ~80 images on the site.
//
// What a failure does, in order:
//
// 1. One quiet retry after RETRY_DELAY_MS. Most failures are a dropped request
//    or a busy image optimizer on the Worker, and a second fetch just works.
// 2. If that fails too, the image is faded out (opacity, not visibility, so its
//    alt text stays in the accessibility tree) and a small panel sits over its
//    box: "Image didn't load" and a Retry button. Retry reloads that one image,
//    which beats asking for a browser refresh: the reader keeps their scroll,
//    their tab and anything else on the page that did load.
// 3. Small decorative images (`alt=""` and under DECORATIVE_PANEL_MIN_WIDTH:
//    logos, avatars, icons) are only faded out. A message on a 16px logo
//    would be noise. A decorative image at content size, like the /yamdrive
//    jump-row thumbnails whose card carries the label, still gets the panel:
//    faded alone it left a blank box with no way to retry (Rahul, October
//    2026). At that size the panel is compact anyway, the button alone.
//
// Two ways a failure is seen. The `error` event, caught in the capture phase
// because it does not bubble, covers anything that fails after hydration. An
// image that failed while the HTML was still streaming, before any script ran,
// fired its event to nobody, so the mount pass looks for those: complete, no
// pixels, and `decode()` rejects. The decode check is what keeps an SVG with
// only a viewBox, which reports a natural width of 0 in some browsers, from
// being taken for a broken one.
//
// The panel is plain DOM inserted beside the image, positioned from the
// image's own offsets: siblings share an offsetParent, so the panel lands on
// the image's box whatever the parent's position, and no React-owned style is
// touched. React ignores nodes it did not create, and the panel goes with the
// parent if the parent unmounts. An image that fails inside a hidden tab panel
// has no box to measure, so its panel waits until the tab opens.
//
// Styles are the `img-fallback` block in globals.css.

const RETRY_DELAY_MS = 1500;

// Below either, the panel drops its sentence and keeps only the button.
const COMPACT_WIDTH = 180;
const COMPACT_HEIGHT = 100;

// For an image that collapsed to no height when it broke (one with no width and
// height attributes to hold its box), so the panel still has room to show.
const EMPTY_BOX_HEIGHT = 72;

// A decorative (`alt=""`) image at least this wide is content, not chrome, and
// gets the Retry panel; anything narrower is only faded out.
const DECORATIVE_PANEL_MIN_WIDTH = 64;

// Phosphor's ArrowClockwise (regular). The panel is plain DOM, so the icon is
// drawn here rather than imported as a React component.
const SVG_NS = "http://www.w3.org/2000/svg";
const REFRESH_PATH =
  "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z";

function refreshIcon() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 256 256");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", REFRESH_PATH);
  svg.append(path);
  return svg;
}

// Used when neither the image nor its frame is rounded: the frames' own 16px.
const DEFAULT_RADIUS = "1rem";

/**
 * The corner the panel should have: the image's own radius, else its frame's,
 * which is where most frames here put it (a rounded, overflow-hidden parent
 * around a `fill` image), else the frames' default. Matching rather than fixed,
 * because a 16px panel inside an 8px frame, as on the jump-row thumbnails,
 * would leave the frame's colour showing in each corner.
 */
function cornerOf(img: HTMLImageElement): string {
  for (const el of [img, img.parentElement]) {
    if (!el) continue;
    const radius = getComputedStyle(el).borderRadius;
    if (radius && radius !== "0px") return radius;
  }
  return DEFAULT_RADIUS;
}

type Tracked = {
  panel: HTMLDivElement | null;
  resize: ResizeObserver | null;
  removal: MutationObserver | null;
};

export default function ImageFallbackProvider() {
  useEffect(() => {
    const tracked = new Map<HTMLImageElement, Tracked>();
    const retried = new WeakSet<HTMLImageElement>();
    const timers = new Set<number>();

    const reload = (img: HTMLImageElement) => {
      // Setting an attribute, even to the value it already has, makes the
      // browser run image selection and fetch again.
      const srcset = img.getAttribute("srcset");
      const src = img.getAttribute("src");
      if (srcset !== null) img.setAttribute("srcset", srcset);
      if (src !== null) img.setAttribute("src", src);
    };

    const clear = (img: HTMLImageElement) => {
      const entry = tracked.get(img);
      if (!entry) return;
      entry.panel?.remove();
      entry.resize?.disconnect();
      entry.removal?.disconnect();
      tracked.delete(img);
      delete img.dataset.imgFailed;
    };

    const place = (img: HTMLImageElement, panel: HTMLDivElement) => {
      panel.style.left = `${img.offsetLeft}px`;
      panel.style.top = `${img.offsetTop}px`;
      panel.style.width = `${img.offsetWidth}px`;
      panel.style.height = `${img.offsetHeight || EMPTY_BOX_HEIGHT}px`;
      panel.classList.toggle(
        "img-fallback--compact",
        img.offsetWidth < COMPACT_WIDTH || img.offsetHeight < COMPACT_HEIGHT,
      );
    };

    const insertPanel = (img: HTMLImageElement) => {
      const entry = tracked.get(img);
      if (!entry || entry.panel || !img.parentElement) return;
      // Decorative and chrome-sized: faded only, measured now that it has a box.
      if (img.alt === "" && img.offsetWidth < DECORATIVE_PANEL_MIN_WIDTH) return;

      const panel = document.createElement("div");
      panel.className = "img-fallback";
      panel.dataset.zoom = "off";

      const text = document.createElement("span");
      text.className = "img-fallback-text";
      text.textContent = "Image didn't load";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "img-fallback-retry";
      // A refresh icon rather than the word: it reads at a glance on a
      // thumbnail and needs no room. The label carries the words.
      button.append(refreshIcon());
      button.title = "Retry";
      button.setAttribute("aria-label", img.alt ? `Retry loading: ${img.alt}` : "Retry loading image");
      button.addEventListener("click", (event) => {
        // The image may sit inside a link, as the jump-row thumbnails do.
        event.preventDefault();
        event.stopPropagation();
        clear(img);
        reload(img);
      });

      panel.append(text, button);
      panel.style.borderRadius = cornerOf(img);
      img.insertAdjacentElement("afterend", panel);
      place(img, panel);

      const resize = new ResizeObserver(() => place(img, panel));
      resize.observe(img);

      // React can drop a failed image and keep its parent, reusing that node
      // for whatever renders in its place. The panel, which React never knew
      // about, would then stay behind in someone else's box: exactly what a
      // hot reload did on /yamdrive, leaving one in the "built with" row. So
      // the panel goes as soon as its image leaves the parent.
      const parent = img.parentElement;
      const removal = new MutationObserver(() => {
        if (img.parentElement !== parent) clear(img);
      });
      removal.observe(parent, { childList: true });

      entry.panel = panel;
      entry.resize = resize;
      entry.removal = removal;
    };

    // For failed images with no box yet: a panel goes in when the image first
    // appears on screen, which for a hidden tab panel is when the tab opens.
    const visible = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const img = entry.target as HTMLImageElement;
        visible.unobserve(img);
        insertPanel(img);
      }
    });

    const giveUp = (img: HTMLImageElement) => {
      if (tracked.has(img)) return;
      tracked.set(img, { panel: null, resize: null, removal: null });
      img.dataset.imgFailed = "";
      // Laid out already, so there is a box to measure: in it goes (or, for a
      // small decorative image, insertPanel declines and it stays faded). Only an
      // image with no box, inside a hidden tab panel, waits for the observer.
      if (img.offsetWidth > 0) insertPanel(img);
      else visible.observe(img);
    };

    const handleFailure = (img: HTMLImageElement) => {
      if (tracked.has(img)) return;
      if (retried.has(img)) {
        giveUp(img);
        return;
      }
      retried.add(img);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        reload(img);
      }, RETRY_DELAY_MS);
      timers.add(timer);
    };

    const onError = (event: Event) => {
      if (event.target instanceof HTMLImageElement) handleFailure(event.target);
    };
    // A retry, or a later src change, that lands clears the panel.
    const onLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) clear(event.target);
    };

    document.addEventListener("error", onError, true);
    document.addEventListener("load", onLoad, true);

    for (const img of Array.from(document.images)) {
      if (!img.complete || img.naturalWidth !== 0) continue;
      if (!img.getAttribute("src") && !img.getAttribute("srcset")) continue;
      img.decode().catch(() => handleFailure(img));
    }

    return () => {
      document.removeEventListener("error", onError, true);
      document.removeEventListener("load", onLoad, true);
      visible.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      for (const img of Array.from(tracked.keys())) clear(img);
    };
  }, []);

  return null;
}
