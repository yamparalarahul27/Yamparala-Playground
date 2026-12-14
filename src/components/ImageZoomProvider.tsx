"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as Lightbox from "@ramka/react/lightbox";
import { CaretLeft } from "@/components/icons/CaretLeft";
import { CaretRight } from "@/components/icons/CaretRight";
import { MagnifyingGlassMinus } from "@/components/icons/MagnifyingGlassMinus";
import { MagnifyingGlassPlus } from "@/components/icons/MagnifyingGlassPlus";
import { X } from "@/components/icons/X";
import { restoreViewerScroll, type ViewerScrollPosition } from "@/lib/viewer-scroll";
import { uiSound } from "@/lib/ui-sound";

export type ViewerImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  source?: HTMLImageElement;
};
type Gallery = {
  images: ViewerImage[];
  index: number;
  trigger?: HTMLElement;
  onIndexChange?: (index: number) => void;
  scrollPosition?: ViewerScrollPosition;
};
const OPEN_EVENT = "portfolio:open-images";

/** Custom galleries share the same viewer as ordinary content images. */
export function openImageViewer(images: ViewerImage[], index = 0, trigger?: HTMLElement, onIndexChange?: (index: number) => void) {
  window.dispatchEvent(new CustomEvent<Gallery>(OPEN_EVENT, { detail: { images, index, trigger, onIndexChange } }));
}

const INTERACTIVE = 'a[href], button, [role="button"], [data-ramka-portal]';
function isZoomable(img: HTMLImageElement) {
  if (img.closest('[data-ramka-portal], [aria-hidden="true"], [inert]')) return false;
  const override = img.closest<HTMLElement>("[data-zoom]")?.dataset.zoom;
  if (override === "off") return false;
  if (!img.complete || !img.naturalWidth) return false;
  const rect = img.getBoundingClientRect();
  if (!rect.width || !rect.height || getComputedStyle(img).visibility === "hidden") return false;
  if (override === "on") return true;
  if (img.parentElement?.closest(INTERACTIVE)) return false;
  // Narrow phone captures and small evidence cards still need inspection.
  return rect.width >= 96 && rect.height >= 80;
}

function sourceSize(img: HTMLImageElement): { width: number; height: number } {
  const decoded = { width: img.naturalWidth, height: img.naturalHeight };
  const attrW = Number(img.getAttribute("width"));
  const attrH = Number(img.getAttribute("height"));
  if (!attrW || !attrH || !decoded.width || !decoded.height) return decoded;
  if (attrW <= decoded.width) return decoded;

  const sameShape =
    Math.abs(attrW / attrH - decoded.width / decoded.height) < 0.01;
  return sameShape ? { width: attrW, height: attrH } : decoded;
}


function bestSource(img: HTMLImageElement): string {
  let bestUrl = "";
  let bestW = 0;
  for (const entry of img.srcset.split(",")) {
    const [url, descriptor] = entry.trim().split(/\s+/);
    if (!url) continue;
    const w = descriptor?.endsWith("w") ? parseInt(descriptor, 10) : 0;
    if (w >= bestW) {
      bestW = w;
      bestUrl = url;
    }
  }
  return bestUrl || img.currentSrc || img.src;
}


// Ramka's public refs let existing server-rendered images remain in place.
function SourceRefs({ source, imageRef, morphRef }: {
  source?: HTMLImageElement;
  imageRef: (node: HTMLImageElement | null) => void;
  morphRef: (node: HTMLElement | null) => void;
}) {
  useLayoutEffect(() => {
    if (!source) return;
    imageRef(source);
    morphRef(source.closest<HTMLElement>("[data-zoom-frame]") ?? source);
    return () => { imageRef(null); morphRef(null); };
  }, [source, imageRef, morphRef]);
  return null;
}

function FramedImage({ image }: { image: ViewerImage }) {
  const host = useRef<HTMLDivElement>(null);
  const frame = image.source?.closest<HTMLElement>("[data-zoom-frame]");
  useLayoutEffect(() => {
    if (!frame || !host.current) return;
    const copy = frame.cloneNode(true) as HTMLElement;
    copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
    copy.removeAttribute("id");
    copy.style.width = `${frame.getBoundingClientRect().width}px`;
    copy.style.margin = "0";
    const img = copy.querySelector("img");
    if (img) {
      img.removeAttribute("srcset");
      img.removeAttribute("sizes");
      img.removeAttribute("tabindex");
      img.removeAttribute("role");
      img.removeAttribute("aria-haspopup");
      img.loading = "eager";
      img.src = image.src;
    }
    host.current.appendChild(copy);
    const fit = () => {
      const parent = host.current;
      if (!parent) return;
      const ratio = Math.min(parent.clientWidth / frame.offsetWidth, parent.clientHeight / frame.offsetHeight);
      copy.style.zoom = String(ratio);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(host.current);
    fit();
    return () => { observer.disconnect(); copy.remove(); };
  }, [frame, image.src]);
  if (frame) return <div ref={host} className="ramka-frame" />;
  // The source has already been optimized; retain the largest srcset candidate.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={image.src} alt={image.alt} draggable={false} />;
}

function GalleryViewer({ gallery, onDone }: { gallery: Gallery; onDone: () => void }) {
  const [handle] = useState(() => Lightbox.createHandle());
  const activeIndex = useRef(gallery.index);
  useEffect(() => {
    handle.open(gallery.index, { triggerId: `portfolio-image-${gallery.index}` });
  }, [gallery, handle]);
  return (
    <Lightbox.Root handle={handle} count={gallery.images.length} loop
      onValueChange={(index) => {
        activeIndex.current = index;
        gallery.onIndexChange?.(index);
      }}
      onOpenChange={(open) => {
        if (open) document.body.dataset.lightboxOpen = "true";
        // Keep floating widgets suppressed through the closing transition.
      }}
      onOpenChangeComplete={(open) => {
        if (open) return;
        delete document.body.dataset.lightboxOpen;
        const activeSource = gallery.images[activeIndex.current]?.source;
        const trigger = gallery.trigger ?? activeSource?.closest<HTMLElement>("button, [role=button]");
        if (trigger?.isConnected) {
          const tabIndex = trigger.getAttribute("tabindex");
          if (tabIndex === null) trigger.setAttribute("tabindex", "-1");
          trigger.focus({ preventScroll: true });
          if (tabIndex === null) trigger.removeAttribute("tabindex");
        }
        // Ramka unlocks the document before this callback. Restore again after
        // React removes the portal so scroll anchoring cannot shift the page.
        if (gallery.scrollPosition) restoreViewerScroll(gallery.scrollPosition);
        onDone();
      }}>
      {gallery.images.map((image, index) => (
        <Lightbox.Trigger handle={handle} key={index} id={`portfolio-image-${index}`} index={index}
          hidden tabIndex={-1} aria-label={`Open ${image.alt || "image"}`}>
          {({ imageRef, morphRef }) => <SourceRefs source={image.source} imageRef={imageRef} morphRef={morphRef} />}
        </Lightbox.Trigger>
      ))}
      <Lightbox.Portal>
        <Lightbox.Backdrop className="ramka-backdrop" />
        <Lightbox.Content className="ramka-viewer" aria-label="Image viewer" data-zoom="off">
          <Lightbox.Slides className="ramka-slides" aria-label="Images" aria-roledescription="carousel">
            {gallery.images.map((image, index) => (
              <Lightbox.Slide key={index} className="ramka-slide" onClick={event => {
                if (event.target === event.currentTarget) handle.close();
              }}>
                <Lightbox.Item index={index} caption={image.caption || image.alt}
                  className="ramka-item" onClick={event => {
                    const target = event.target as HTMLElement;
                    if (!target.closest("[data-ramka-media]")) handle.close();
                  }} aria-roledescription="slide" aria-label={`${index + 1} of ${gallery.images.length}`}>
                  <Lightbox.Zoom maxZoom={8}>
                    <Lightbox.Media width={image.width} height={image.height}
                      className={image.source?.closest("[data-zoom-transparent]") ? "ramka-media ramka-media-plain" : "ramka-media"}>
                      <FramedImage image={image} />
                    </Lightbox.Media>
                  </Lightbox.Zoom>
                </Lightbox.Item>
              </Lightbox.Slide>
            ))}
          </Lightbox.Slides>
          <div className="ramka-toolbar">
            {gallery.images.length > 1 && <div className="ramka-navigation"><Lightbox.Previous aria-label="Previous image"><CaretLeft size={20} weight="bold" aria-hidden /></Lightbox.Previous><Lightbox.Counter /><Lightbox.Next aria-label="Next image"><CaretRight size={20} weight="bold" aria-hidden /></Lightbox.Next></div>}
            <Lightbox.ZoomOut className="ramka-zoom-control" aria-label="Zoom out"><MagnifyingGlassMinus size={20} weight="bold" aria-hidden /></Lightbox.ZoomOut>
            <Lightbox.ZoomIn className="ramka-zoom-control" aria-label="Zoom in"><MagnifyingGlassPlus size={20} weight="bold" aria-hidden /></Lightbox.ZoomIn>
            <Lightbox.Close className="ramka-close" aria-label="Close image viewer"><X size={20} weight="bold" aria-hidden /></Lightbox.Close>
          </div>
          <Lightbox.Caption className="ramka-caption" />
        </Lightbox.Content>
      </Lightbox.Portal>
    </Lightbox.Root>
  );
}

export default function ImageZoomProvider() {
  const [gallery, setGallery] = useState<Gallery | null>(null);
  const open = useRef(false);
  useEffect(() => {
    function show(event: Event) {
      const next = (event as CustomEvent<Gallery>).detail;
      if (open.current || !next.images.length || !next.images[next.index]) return;
      open.current = true;
      void uiSound.play("click");
      setGallery({ ...next, scrollPosition: { x: window.scrollX, y: window.scrollY }, images: next.images.map(image => {
        const source = image.source;
        if (!source) return image;
        const frame = source.closest<HTMLElement>("[data-zoom-frame]");
        if (frame) return { ...image, width: frame.offsetWidth, height: frame.offsetHeight };
        return { ...sourceSize(source), ...image };
      }) });
    }
    function onClick(event: MouseEvent) {
      if (open.current || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || !isZoomable(img)) return;
      event.preventDefault();
      const images = Array.from(document.querySelectorAll("img")).filter(isZoomable);
      openImageViewer(images.map(source => ({
        src: bestSource(source), alt: source.alt, source,
        caption: source.closest<HTMLElement>("[data-zoom-caption]")?.dataset.zoomCaption,
        ...sourceSize(source),
      })), images.indexOf(img), img);
    }
    function onPointerOver(event: PointerEvent) {
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || img.closest("[data-zoom-nocursor]")) return;
      img.style.cursor = !open.current && isZoomable(img) ? "zoom-in" : "";
    }
    const enhanced = new Map<HTMLImageElement, (string | null)[]>();
    function enhance() {
      // Client navigation removes images without unmounting this provider.
      enhanced.forEach((_, img) => { if (!img.isConnected) enhanced.delete(img); });
      document.querySelectorAll("img").forEach(img => {
        if (!isZoomable(img) || enhanced.has(img) || img.closest(INTERACTIVE)) return;
        enhanced.set(img, [img.getAttribute("role"), img.getAttribute("tabindex"), img.getAttribute("aria-haspopup")]);
        img.setAttribute("role", "button");
        img.setAttribute("tabindex", "0");
        img.setAttribute("aria-haspopup", "dialog");
      });
    }
    function onKeyDown(event: KeyboardEvent) {
      if ((event.key !== "Enter" && event.key !== " ") || !(event.target instanceof HTMLImageElement) || !enhanced.has(event.target)) return;
      if (!isZoomable(event.target)) return;
      event.preventDefault();
      event.target.click();
    }
    enhance();
    const observer = new MutationObserver(enhance);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("load", enhance, true);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onPointerOver);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      observer.disconnect();
      document.removeEventListener("load", enhance, true);
      document.removeEventListener("keydown", onKeyDown);
      enhanced.forEach((values, img) => {
        ["role", "tabindex", "aria-haspopup"].forEach((name, i) => {
          if (values[i] === null) img.removeAttribute(name);
          else img.setAttribute(name, values[i]!);
        });
      });
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener(OPEN_EVENT, show);
      delete document.body.dataset.lightboxOpen;
    };
  }, []);
  return gallery ? <GalleryViewer gallery={gallery} onDone={() => { open.current = false; setGallery(null); }} /> : null;
}
