"use client";

import Image from "next/image";
import Link from "next/link";
import { getAskWorkCards } from "../../lib/ask-rahul-work";

/**
 * The work under an answer: a sideways rail of Work Atlas thumbnails, so "what
 * is your fintech experience" ends on the screens rather than on a paragraph.
 *
 * Loaded through `next/dynamic` from AskMessages, because the atlas is the
 * heaviest data on the site and the panel is mounted on every page.
 *
 * The thumbnail is not a link on purpose. ImageZoomProvider skips images inside
 * links, and the screens are the point, so a tap opens the image full screen
 * (`data-zoom="on"` lets it past the provider's size gate). The title carries
 * the link when the artifact has a public page; most concepts do not, and those
 * cards are caption only.
 */
export default function AskWorkRail({
  ids,
  onNavigate,
}: {
  ids: readonly string[];
  onNavigate: () => void;
}) {
  const cards = getAskWorkCards(ids);
  if (cards.length === 0) return null;

  return (
    <ul
      aria-label="Related work"
      className="no-scrollbar -mr-4 flex snap-x snap-mandatory gap-2 overflow-x-auto pr-4"
    >
      {cards.map((card) => (
        <li key={card.id} className="w-[132px] shrink-0 snap-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)]">
            <Image
              src={card.image.src}
              alt={card.image.alt}
              fill
              sizes="132px"
              data-zoom="on"
              className="object-cover object-top"
            />
          </div>
          <div className="mt-1.5 flex flex-col gap-0.5 px-0.5">
            {card.href ? (
              <Link
                href={card.href}
                onClick={onNavigate}
                data-ui-sound="none"
                className="line-clamp-2 text-[12px] font-medium leading-snug text-[var(--text-primary)] underline decoration-[var(--border-color)] underline-offset-2 transition-colors hover:decoration-[var(--text-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-color)]"
              >
                {card.title}
              </Link>
            ) : (
              <p className="line-clamp-2 text-[12px] font-medium leading-snug text-[var(--text-primary)]">
                {card.title}
              </p>
            )}
            <p className="truncate text-[11px] text-[var(--text-secondary)]">{card.meta}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
