/**
 * Content for the Gallery Wall at `/gallery-wall`. It was the
 * seventh AgentUX deep dive, at `/agentux/gallery-wall`, until 17 November
 * 2026, when it moved to Experiments as a parked piece.
 *
 * Named twice, and the second rename finished the first one's argument.
 *
 * "Infinite Canvas" became "Infinite Gallery" when this page was written, because
 * gallery is the more honest word for what the surface became: it shows a picked
 * subset rather than everything, and choosing what hangs is what a gallery does.
 * That also freed "canvas" to keep meaning a surface you draw on, which is what it
 * means at /agentux/architecture/board, and stopped a third thing on this site
 * being called an infinite canvas after /ui/mobile and the Work Atlas plan in docs.
 *
 * But "infinite" survived that rename without ever being defended, and it said the
 * opposite of the point: the wall is finite on purpose. "Gallery Wall" keeps the
 * word that was argued for and drops the one that was inherited. Wall is the word
 * the page's own copy already reached for, and unlike a tier or a rank it carries
 * the editorial claim without implying an order the wall does not have.
 *
 * The clip's R2 filename is still `Infinite Canvas.mp4`. That is a stored object,
 * not a label, and renaming it would break the link for no reader-visible gain.
 */

/** How many screens the wall hangs. */
export const GALLERY_PICK_COUNT = 27;

/**
 * The same number spelled out. The page metadata and the OG subtitle read better
 * with a word where the hero reads better with a numeral, and both forms sit on
 * adjacent lines for one reason: this count used to be written out longhand in
 * five separate places, which is exactly how a figure ends up corrected in one
 * file and stale in the others.
 *
 * These two must agree.
 */
export const GALLERY_PICK_COUNT_WORD = "twenty-seven";

/**
 * Still undecided, and said so.
 *
 * A deep dive about an experiment that presents only conclusions is not a page
 * about an experiment. These are the questions the feature is actually open on,
 * and /agentux/decisions already establishes that this case study admits to
 * arguing with itself.
 *
 * There were three. How the screens get chosen was the first, and it is settled:
 * hand-picked rather than most-recent, which makes the constraint editorial rather
 * than technical. It was stated as a conclusion in a "Why" section that has since
 * been removed, so the hero carries it now, in one word. The name followed the same
 * decision, since a wall that is chosen is not an infinite one.
 */
export const galleryOpen: string[] = [
  "Whether a picked wall should ever reshuffle. A wall that changes between visits cannot be sent to someone, and being able to say \"look at the third row\" is worth more than novelty.",
  "Whether the wall replaces the filter strips for early-stage work or sits beside them. Right now it sits beside them.",
];
