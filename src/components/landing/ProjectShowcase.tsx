"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { BrandMark, brandMarkLabel, isBrandMarkName } from "@/components/brand-marks";
import { CARD_NAMES, cardOpenTypes, ExpandingCard } from "@/components/ui/CardExpand";
import RevealSection from "./RevealSection";
import StaticImage from "@/components/ui/StaticImage";
import { CursorSpringTooltipTrigger } from "@/components/ui/CursorSpringTooltip";
import {
  BUILT_WITH,
  FEATURED_SHOWCASE_KEYS,
  NAMED_APP_ICONS,
  NAMED_LOGOS_ONLY,
  SHOWCASE_DEFAULT,
  SHOWCASE_PROJECTS,
  type BuiltWithKey,
  type ShowcaseKey,
  type ShowcaseScreen,
} from "@/lib/project-showcase";
import styles from "./ProjectShowcase.module.css";
import intro from "./LandingIntro.module.css";
import { Pause } from "@/components/icons/Pause";
import { Play } from "@/components/icons/Play";
import { INTRO, at } from "@/lib/landing-intro";
import { useDockIntro } from "@/lib/use-dock-intro";
import { DEVICE_ART } from "@/lib/device-art";


/** Three featured products with real captures; the full project records stay available. */

const MOBILE_ROTATION: readonly ShowcaseKey[] = ["portfolio", "yamdrive", "agentux", "tradelab"];

const CARD: Record<ShowcaseKey, string> = {
  portfolio: CARD_NAMES.portfolio,
  agentux: CARD_NAMES.agentux,
  tradelab: CARD_NAMES.tradeLab,
  yamdrive: CARD_NAMES.yamdrive,
  yamvideo: CARD_NAMES.shippedYamvideo,
  deriverse: CARD_NAMES.deriverse,
  yamdraw: CARD_NAMES.shippedYamdraw,
};

/** One logo and its name. A one-colour mark (Apple, Expo, Next.js, MCP) is
 *  painted through a mask in the text colour, so it turns in Dark; a mark in
 *  colour shows as the brand draws it. Each sits in its own box (`box`), so
 *  the marks look one size across the row. */
function BuiltWithLogo({ logoKey, mobileLabel }: { logoKey: BuiltWithKey; mobileLabel?: string }) {
  const logo = BUILT_WITH[logoKey];
  const [w, h] = logo.box ?? [16, 16];
  const size = { "--w": `${w}px`, "--h": `${h}px` } as CSSProperties;
  return (
    <li>
      {logo.tint ? (
        <span
          className={styles.logoMark}
          style={{ ...size, "--logo": `url("${logo.src}")` } as CSSProperties}
          aria-hidden="true"
        />
      ) : (
        <StaticImage sources={[{ src: logo.src, width: 64 }]} alt="" width={w} height={h} sizes={`${w}px`} data-zoom="off" className={styles.logoImage} style={size} />
      )}
      <span className={mobileLabel ? styles.desktopLabel : undefined}>
        {logo.name}
        {logo.note ? <span className={styles.logoNote}> ({logo.note})</span> : null}
      </span>
      {mobileLabel ? <span className={styles.mobileLabel}>{mobileLabel}</span> : null}
      {logo.spokenNote ? <span className="sr-only"> ({logo.spokenNote})</span> : null}
    </li>
  );
}


/** A status sentence, with its `**marked**` parts bold: the numbers that are
 *  the proof (project-showcase.ts). */
function Status({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/** A product named by `{name}`: its logo, then its name, on one line. The
 *  logo is decorative, since the name beside it says what it is. A name in
 *  NAMED_LOGOS_ONLY is its logos alone, one image whose label is the words. */
function Named({ name }: { name: string }) {
  const only = NAMED_LOGOS_ONLY[name];
  if (only) {
    return (
      <span className={styles.named} role="img" aria-label={only.label}>
        {only.logos.map((logo, i) =>
          "mark" in logo ? (
            isBrandMarkName(logo.mark) ? <BrandMark key={i} name={logo.mark} size={16} className={styles.onlyMark} /> : null
          ) : (
            <StaticImage key={i} sources={[{ src: logo.src, width: 64 }]} alt="" width={16} height={16} sizes="16px" data-zoom="off" className={styles.onlyMark} />
          ),
        )}
      </span>
    );
  }
  if (isBrandMarkName(name)) {
    return (
      <span className={styles.named}>
        <BrandMark name={name} size={16} className={styles.inlineMark} />
        {brandMarkLabel(name)}
      </span>
    );
  }
  const app = NAMED_APP_ICONS[name];
  if (!app) return `{${name}}`;
  return (
    <span className={styles.named}>
      <StaticImage sources={[{ src: app.src, width: 64 }]} alt="" width={16} height={16} sizes="16px" data-zoom="off" className={styles.inlineIcon} />
      {app.label}
    </span>
  );
}

/** What it is, with each `{name}` drawn as that product's logo and name
 *  (project-showcase.ts). */
function What({ text }: { text: string }) {
  // One group, so the odd parts are the names.
  return text.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? <Named key={i} name={part} /> : part));
}

/** Lights the cards from the button, for the Easter egg in
 *  ProjectShowcase.module.css (Rahul, 21 November 2026: more on the card
 *  nearer the button, less on the ones farther away). Each card's wash
 *  centres on the point of its top edge nearest the button, and its strength
 *  falls with that point's distance beyond the nearest card's: half at 200px
 *  farther, never under a fifth. Measured as the pointer comes in, so it
 *  holds wherever the rail is scrolled. */
function lightCards(link: HTMLElement) {
  const panel = link.closest(`.${styles.panel}`);
  if (!panel) return;
  const button = link.getBoundingClientRect();
  const bx = button.left + button.width / 2;
  const by = button.top + button.height / 2;
  const spots = [...panel.querySelectorAll<HTMLElement>(`.${styles.screenFigure}`)].flatMap((figure) => {
    const card = figure.getBoundingClientRect();
    if (card.width === 0) return [];
    const x = Math.min(Math.max(bx, card.left), card.right);
    return [{ figure, x: (x - card.left) / card.width, d: Math.hypot(x - bx, card.top - by) }];
  });
  const near = Math.min(...spots.map((spot) => spot.d));
  for (const { figure, x, d } of spots) {
    figure.style.setProperty("--light-x", `${(x * 100).toFixed(1)}%`);
    figure.style.setProperty("--light", Math.max(0.2, 1 / (1 + (d - near) / 200)).toFixed(3));
  }
}

function ScreenCapture({ screen, project }: { screen: ShowcaseScreen; project: string }) {
  /* The wide devices (the iPads, and the iMac the Portfolio's past home
     pages sit on) are drawn large, so they load the large file. */
  const wide = Boolean(screen.device?.startsWith("ipad-pro-") || screen.device === "imac-24");
  const image = <StaticImage sources={[{ src: screen.src, width: screen.width }]} alt={`${project}: ${screen.label}`} width={screen.width} height={screen.height} sizes={wide ? "(min-width: 600px) 620px, 280px" : screen.device ? "180px" : "(min-width: 1000px) 300px, 210px"} data-zoom="on" className={styles.screenCapture} style={{ objectPosition: screen.imagePosition }} />;
  if (!screen.device) return image;
  const device = DEVICE_ART[screen.device];
  // Underlap the bezel's antialiased inner edge. An exact fractional fit
  // can leave a bright seam after perspective and device-pixel rounding.
  const bleed = 2;
  const display = {
    x: device.screen.x - bleed,
    y: device.screen.y - bleed,
    width: device.screen.width + bleed * 2,
    height: device.screen.height + bleed * 2,
    radius: device.screen.radius + bleed,
  };
  const pct = (value: number, size: number) => `${value / size * 100}%`;
  return (
    <>
      <span className={styles.deviceScreen} style={{ left: pct(display.x, device.width), top: pct(display.y, device.height), width: pct(display.width, device.width), height: pct(display.height, device.height), borderRadius: `${pct(display.radius, display.width)} / ${pct(display.radius, display.height)}` }}>{image}</span>
      <StaticImage sources={[{ src: device.src, width: device.width }]} alt="" width={device.width} height={device.height} sizes={wide ? "(min-width: 600px) 500px, 280px" : "180px"} data-zoom="off" className={styles.deviceFrame} />
    </>
  );
}

/** Keep the rail and card surfaces mounted; only their media crossfades. */
function ProjectScreens({ projects, activeKey }: { projects: readonly (typeof SHOWCASE_PROJECTS)[number][]; activeKey: ShowcaseKey }) {
  const active = projects.find((project) => project.key === activeKey)!;
  const count = Math.max(...projects.map((project) => project.screens?.length ?? 0));
  const shownCount = active.screens?.length ?? 0;
  return (
    <div className={styles.screenRail} role="region" aria-roledescription="carousel" aria-label={`${active.name} screens`}>
      <div className={styles.screenTrack} tabIndex={0} aria-label="Scroll product screens">
        {Array.from({ length: count }, (_, index) => {
          /* A landscape screen (AgentUX's and Trade Lab's iPads) gets a card
             as wide as its device needs at the card's full height, up to the
             column, instead of half the column (Rahul, 20 November 2026: at
             878px the iPad sat small in a tall card). Portrait phones keep
             half-width cards. The width follows the product on show. */
          const activeScreen = active.screens?.[index];
          const slot = activeScreen ? (activeScreen.device ? DEVICE_ART[activeScreen.device] : activeScreen) : null;
          const landscape = Boolean(slot && slot.width > slot.height);
          /* A product with fewer screens than the others (the Portfolio has
             four, the rest five) leaves this card empty. Hide it, but keep it
             mounted, so the other products' screens still crossfade in
             (Rahul, 24 November 2026: an empty card is odd). */
          return (
          <figure key={index} className={styles.screenFigure} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${shownCount}`} data-empty={!activeScreen || undefined} data-landscape={landscape || undefined} style={slot ? ({ "--slot-ratio": slot.width / slot.height } as CSSProperties) : undefined}>
            <div className={styles.screenStage}>
              {projects.map((project) => {
                const screen = project.screens?.[index];
                if (!screen) return null;
                const dimensions = screen.device ? DEVICE_ART[screen.device] : screen;
                const shown = project.key === activeKey;
                return (
                  <div key={project.key} className={`${styles.screenDevice} ${styles.screenContent}`} data-shown={shown || undefined} aria-hidden={!shown} inert={!shown} data-portrait={dimensions.height > dimensions.width || undefined} data-zoom-frame={screen.device ? "" : undefined} style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}`, "--device-ratio": dimensions.width / dimensions.height } as CSSProperties}>
                    <ScreenCapture screen={screen} project={project.name} />
                  </div>
                );
              })}
            </div>
            <figcaption className={styles.screenCaption}>
              {projects.map((project) => (
                <span key={project.key} className={styles.screenContent} data-shown={project.key === activeKey || undefined} aria-hidden={project.key !== activeKey}>{project.screens?.[index]?.label}</span>
              ))}
              {/* A screen still being built: the road-barrier strip slides
                  in across this caption row on hover (Rahul, 24 November
                  2026: at the bottom, where the caption is). The caption
                  already says "in progress" in words, so it is drawn only. */}
              {activeScreen?.inProgress ? (
                <span className={styles.barrier} aria-hidden>
                  <span className={styles.barrierPlate}>Work in progress</span>
                </span>
              ) : null}
            </figcaption>
          </figure>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectShowcase() {
  const projects = FEATURED_SHOWCASE_KEYS.map((key) => SHOWCASE_PROJECTS.find((project) => project.key === key)!);
  const [picked, setPicked] = useState<ShowcaseKey>(SHOWCASE_DEFAULT);
  const activeIndex = projects.findIndex((project) => project.key === picked);
  const active = projects[activeIndex];
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  /* On a phone the pause button is the third control in the bottom row, so it
     rises in after Ask and WhatsApp in the landing's entrance instead of
     being there before them. */
  const dockIntro = useDockIntro(true);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    /* On a phone the pause button has one place: the bottom row, after Ask
       and WhatsApp (Rahul, 18 November 2026). It shows while the showcase is
       on screen, by the same 20% the rotation runs on, and fades out after.
       It used to scroll with the card and rest beside "Read about …", so it
       moved sideways twice on the way down: into the row next to WhatsApp,
       then out to the link, with Ask and WhatsApp shifting on their own
       timing. Now it never moves; Ask and WhatsApp make room once, as it
       shows (data-rotation-dock, read by globals.css). */
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-rotation-dock", entry.isIntersecting && entry.intersectionRatio >= .2);
    }, { threshold: [0, .2] });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeAttribute("data-rotation-dock");
    };
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || paused) return;
    const mobile = matchMedia("(max-width: 599px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const refresh = () => {
      clearInterval(timer);
      if (!mobile.matches || reduced.matches || !visible || document.hidden || document.body.hasAttribute("data-lightbox-open")) return;
      timer = setInterval(() => {
        setPicked((current) => MOBILE_ROTATION[(MOBILE_ROTATION.indexOf(current) + 1) % MOBILE_ROTATION.length]);
      }, 6000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      refresh();
    }, { threshold: [0, .2] });
    observer.observe(element);
    const viewer = new MutationObserver(refresh);
    viewer.observe(document.body, { attributes: true, attributeFilter: ["data-lightbox-open"] });
    mobile.addEventListener("change", refresh);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      viewer.disconnect();
      mobile.removeEventListener("change", refresh);
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [paused]);

  const pauseForInteraction = (target: EventTarget) => {
    if (target instanceof Element && !target.closest("[data-autoplay-control]")) setPaused(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number;
    if (event.key === "ArrowRight") next = (activeIndex + 1) % projects.length;
    else if (event.key === "ArrowLeft") next = (activeIndex + projects.length - 1) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault();
    setPicked(projects[next].key);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} onPointerDownCapture={(event) => pauseForInteraction(event.target)} onFocusCapture={(event) => pauseForInteraction(event.target)}>
    <RevealSection className={styles.showcase} aria-labelledby={`${id}-heading`}>
      {/* Product selectors lead the preview at every width. */}
      <div className={styles.foot}>
        <header className={styles.header}>
          <h2 id={`${id}-heading`} className={styles.heading}>What I’m shipping</h2>
        </header>
        <div role="tablist" aria-label="Products" className={styles.tabs} onKeyDown={onKeyDown}>
            {projects.map((project, i) => (
              <button
                key={project.key}
                ref={(element) => { tabs.current[i] = element; }}
                type="button"
                role="tab"
                id={`${id}-tab-${project.key}`}
                aria-label={project.name}
                aria-selected={project === active}
                aria-controls={`${id}-panel`}
                tabIndex={project === active ? 0 : -1}
                className={styles.tab}
                onClick={() => setPicked(project.key)}
              >
                <CursorSpringTooltipTrigger content={project.name} className={styles.projectIcon}>
                  {"src" in project.icon ? (
                    <StaticImage sources={[{ src: project.icon.src, width: 192 }]} alt="" width={40} height={40} sizes="40px" data-zoom="off" />
                  ) : (
                    <span className={styles.iconTile} style={{ background: project.icon.tile }} />
                  )}
                </CursorSpringTooltipTrigger>
              </button>
            ))}
        </div>
      </div>
      <ExpandingCard name={CARD[active.key]}>
        {/* The shown product's colour, for its link's hover and the cards'
            reflection of it (the Easter egg in ProjectShowcase.module.css). */}
        <div className={styles.panel} data-tablet={active.screens?.some((screen) => screen.device?.startsWith("ipad-pro-")) || undefined} style={active.accent ? ({ "--project-accent": active.accent.color, "--project-accent-ink": active.accent.ink } as CSSProperties) : undefined}>
          <article id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active.key}`} className={styles.copy}>
            {projects.map((project) => {
              const shown = project === active;
              return (
                <div key={project.key} className={styles.copyBlock} data-shown={shown || undefined} aria-hidden={!shown} inert={!shown}>
                  {/* The name with what it runs on beside it, then one paragraph:
                      what it is, then where it stands (Rahul, 19 November 2026:
                      the platforms beside the name give it credibility; the
                      standing reads as part of the paragraph, not a chip). */}
                  <div className={styles.productHeading}>
                    <h3 className={styles.title}>{project.name}</h3>
                    <ul className={styles.builtWith} aria-label={`${project.name}: platform and tools`}>
                      {project.builtWith.map((key) => <BuiltWithLogo key={key} logoKey={key} mobileLabel={key === "safariWebExtension" ? "Safari" : undefined} />)}
                    </ul>
                  </div>
                  <div className={styles.productDetails}>
                    <p className={styles.description}>
                      <What text={project.what} />
                      {project.status ? <> <span className={styles.status}><Status text={project.status} /></span></> : null}
                    </p>
                  </div>
                  <Link href={project.href} transitionTypes={cardOpenTypes(CARD[project.key])} className={styles.link} data-accent={project.accent ? "" : undefined} data-in-progress={project.inProgress || undefined} onPointerEnter={project.accent ? (event) => lightCards(event.currentTarget) : undefined}>{project.linkLabel}</Link>
                </div>
              );
            })}
          </article>
          <ProjectScreens projects={projects} activeKey={active.key} />
          <div className={styles.mobileActions}>
            {projects.map((project) => (
              <Link key={project.key} href={project.href} transitionTypes={cardOpenTypes(CARD[project.key])} className={`${styles.link} ${styles.mobileLink}`} data-in-progress={project.inProgress || undefined} data-shown={project.key === picked || undefined} aria-hidden={project.key !== picked} inert={project.key !== picked}>
                {project.linkLabel}
              </Link>
            ))}
          </div>
          <button type="button" data-autoplay-control className={`${styles.autoplayControl} ${dockIntro ? intro.dockRise : ""}`} style={dockIntro ? at(INTRO.dock + 2 * INTRO.dockStep) : undefined} onClick={() => setPaused((value) => !value)} aria-label={paused ? "Resume automatic product rotation" : "Pause automatic product rotation"}>
            {paused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
          </button>
        </div>
      </ExpandingCard>
    </RevealSection>
    </div>
  );
}
