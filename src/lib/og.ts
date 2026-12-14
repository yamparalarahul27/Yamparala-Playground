import type { Metadata } from "next";

/**
 * Social cards for the Playground's pages.
 *
 * On the portfolio each page draws its own text card at build time
 * (scripts/og-cards.mjs there). This site does not draw cards: every page
 * shares the portfolio's home card, served from hirahul.xyz, with the page's
 * own words as the alt text. The URL is absolute because the card lives on the
 * portfolio, not here.
 */

export type OgText = {
  /** Largest line on the card. Falls back to the site name when omitted. */
  title: string;
  /** Optional supporting line under the title. */
  subtitle?: string;
  /** Optional small uppercase eyebrow above the title, e.g. "Playground". */
  category?: string;
};

/**
 * The portfolio's home card: the name and role, centred over a faint price
 * chart. Its version is the portfolio's HOME_CARD_VERSION (src/lib/og.ts there).
 */
export const HOME_CARD_VERSION = 4;
export const HOME_CARD_URL = `https://www.hirahul.xyz/og/home-v${HOME_CARD_VERSION}.png`;
export const HOME_CARD_ALT = "Yamparala Rahul, Senior Product Designer for fintech products";

/**
 * The portfolio's preview video: a 12-second silent collage of eight
 * projects, hosted on R2. The previous homepage still names it as og:video.
 */
export const HOME_VIDEO_VERSION = 1;
export const HOME_VIDEO_URL = `https://media.hirahul.xyz/portfolio/og/home-video-v${HOME_VIDEO_VERSION}.mp4`;

/**
 * Drop into a page's `metadata`, spread last:
 *
 *   export const metadata: Metadata = {
 *     title: "...",
 *     ...ogImage({ title: "...", subtitle: "...", category: "Playground" }),
 *   };
 *
 * Only safe when the page does NOT set `openGraph` or `twitter` itself: Next
 * replaces those keys whole rather than merging them.
 */
export function ogImage(text: OgText): Pick<Metadata, "openGraph" | "twitter"> {
  const alt = text.subtitle ? `${text.title}. ${text.subtitle}` : text.title;
  return {
    openGraph: {
      images: [{ url: HOME_CARD_URL, width: 1200, height: 630, alt }],
    },
    twitter: {
      card: "summary_large_image",
      images: [{ url: HOME_CARD_URL, alt }],
    },
  };
}
