import { ViewTransition, type ReactNode } from "react";

/**
 * A card that opens into its page (Rahul, 4 November 2026).
 *
 * A click on the card grows the card's surface to fill the screen. The card's
 * words and picture fade out with blur and a small scale-up, the page around
 * the card fades out behind it, and the new page fades in on top as its blur
 * clears. The motion is the "Card expand" block in globals.css.
 *
 * Back is instant, and that is React, not a choice here: React finishes an
 * update from the browser's back button (a `popstate`) in one step, so the
 * page's scroll can be put back, and a step that short has no view
 * transition. `BackLink` uses `router.back()`, so it is the same.
 *
 * Four parts, each one React `<ViewTransition>`:
 *
 * - `ExpandingCard` around the card, on the page it opens from.
 * - `ExpandedSurface` on the page it opens into: a full-screen box with the
 *   card's name. The card grows into this box.
 * - `CardSourcePage` around the source page's content, which fades out only
 *   when a card opens.
 * - `CardTargetPage` around the target page's content, which fades in only
 *   when its card opens.
 *
 * Every part animates only for the type `CARD_OPEN`, which the card's links
 * carry (`transitionTypes` on next/link, from `cardOpenTypes`). Any other way
 * between the two pages changes them at once, as before. The links also carry
 * a type for the card itself, and only the pair with that type grows: two
 * landing tiles open into /experiments, and without it both of them grew.
 */
export const CARD_OPEN = "card-open";

/** The types for a link that opens the card `name`. */
export const cardOpenTypes = (name: string) => [CARD_OPEN, `${CARD_OPEN}:${name}`];

/** One name per card, and one card per name on a page. */
export const CARD_NAMES = {
  portfolio: "card-portfolio",
  agentux: "card-agentux",
  tradeLab: "card-trade-lab",
  yamdrive: "card-yamdrive",
  /* "What I shipped" panels with no card of their own before. */
  shippedYamvideo: "card-shipped-yamvideo",
  shippedYamdraw: "card-shipped-yamdraw",
  deriverse: "card-deriverse",
  /* The landing's Experiments tiles. */
  room3d: "card-3d-room",
  fingerCursor: "card-finger-cursor",
} as const;

/**
 * `tile` for the Experiments tiles, which have 16px corners where the project
 * cards have 20px, so the box starts at the tile's own shape.
 */
export function ExpandingCard({
  name,
  tile = false,
  children,
}: {
  name: string;
  tile?: boolean;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      name={name}
      share={{ [`${CARD_OPEN}:${name}`]: tile ? "card-open card-tile" : "card-open", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/**
 * The screen-sized box the card grows into. It draws nothing: during the
 * motion the box's fill comes from the CSS, and after it the page is there.
 *
 * `tile` when the card is an Experiments tile. Its class has to be here as
 * well as on the card: for a pair, the browser takes the class from this end.
 */
export function ExpandedSurface({ name, tile = false }: { name: string; tile?: boolean }) {
  return (
    <ViewTransition
      name={name}
      share={{ [`${CARD_OPEN}:${name}`]: tile ? "card-open card-tile" : "card-open", default: "none" }}
      default="none"
    >
      <div aria-hidden className="pointer-events-none fixed inset-0" />
    </ViewTransition>
  );
}

/** The source page's content. It fades out only when a card opens from it. */
export function CardSourcePage({ children }: { children: ReactNode }) {
  return (
    <ViewTransition exit={{ [CARD_OPEN]: "page-out", default: "none" }} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * The target page's content. It fades in when its card opens.
 *
 * `flat` for a page a card opens part way down (a link with a #fragment): the
 * fade-in's small scale runs from the page's top edge, and far down the page
 * that moves the part the visitor sees.
 */
export function CardTargetPage({
  flat = false,
  children,
}: {
  flat?: boolean;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      enter={{ [CARD_OPEN]: flat ? "page-in-flat" : "page-in", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
