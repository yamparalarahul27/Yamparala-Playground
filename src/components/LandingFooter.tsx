import Link from "next/link";
import { siteVersion } from "../generated/site-version";
import BangaloreChip from "./landing/BangaloreChip";

/*
 * The version and Bangalore chips at the foot of the pages that use it (the
 * case studies, the studies, /videos and the collections). Not on the landing
 * since 3 November 2026: there Bangalore is in the bio's first line and the
 * version in the settings menu, and the pair floating in a corner read as
 * leftover.
 *
 * Centred on phones, right-aligned from `sm`. On a wide page the right edge was
 * the one corner with nothing already in it while Mello, the pixel dog, held
 * the bottom left (archived in November 2026: docs/archive/mello/).
 * A phone has no such spare corner, and two small chips pinned to one edge of a
 * narrow column read as leftover rather than as a deliberate sign-off, so they
 * centre instead. `sm` is the same 640px line the contact row and the email
 * sheet already switch on.
 *
 * `px-4 lg:px-8` rather than the old `!px-0`: the row is a direct child of
 * <body>, outside <main>, so it inherits none of the page gutter. Matching
 * <main>'s own padding is what puts the right-hand chip on the same vertical
 * line as the content above it instead of flush against the viewport.
 *
 * The deep `pb` stays. It was originally there to lift the chips clear of the
 * dock, and on narrow viewports the dock's 224px still reaches far enough across
 * that right-aligned chips would meet it if the row rode any lower.
 */
export default function LandingFooter() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-4 lg:px-8 pt-6 pb-32 flex items-center justify-center sm:justify-end gap-2 flex-wrap">
      <Link
        href="/changelog"
        className="text-xs text-[var(--text-secondary)] px-3 py-1.5 rounded-full bg-black/[0.05] dark:bg-white/[0.05] hover:text-[var(--text-primary)] active:scale-[1.03] transition"
        title="What's new: changelog"
      >
        {siteVersion}
      </Link>
      <BangaloreChip />
    </footer>
  );
}
