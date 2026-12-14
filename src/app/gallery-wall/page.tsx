import type { Metadata } from "next";

import AgentUxVideoCarousel from "@/components/AgentUxVideoCarousel";
import {
  AgentUxDeepDiveHero,
  AgentUxSection,
} from "@/components/agentux/AgentUxCaseStudy";
import { agentUxClipByTitle } from "@/lib/agentux-case-study";
import {
  GALLERY_PICK_COUNT,
  GALLERY_PICK_COUNT_WORD,
  galleryOpen,
} from "@/lib/agentux-gallery-wall";
import { ogImage } from "@/lib/og";
import styles from "@/app/agentux/AgentUxCaseStudy.module.css";

export const metadata: Metadata = {
  title: "Gallery Wall · Yamparala Rahul",
  description: `An AgentUX experiment, parked: browsing a design catalogue by eye instead of by query, hanging ${GALLERY_PICK_COUNT_WORD} hand-picked screens rather than the whole library.`,
  alternates: { canonical: "/gallery-wall" },
  ...ogImage({
    title: "Gallery Wall",
    subtitle: `Browsing a catalogue by eye instead of by query, ${GALLERY_PICK_COUNT_WORD} screens at a time.`,
    category: "Playground",
  }),
};

const galleryClips = [agentUxClipByTitle["Gallery Wall"]];

/**
 * The Gallery Wall, an AgentUX experiment, parked (Rahul, 17 November 2026).
 *
 * It was the seventh AgentUX deep dive, at /agentux/gallery-wall, the first
 * about something unfinished. It moved here when AgentUX grew from a catalogue
 * into a tracker for designers who work with AI, so the wall is not shipping.
 * Its old URLs on hirahul.xyz redirect here. The page keeps the case
 * study's look, with the back arrow sent to the Playground and no footer chain
 * of AgentUX dives.
 *
 * It still ends on open questions rather than a conclusion: a page about an
 * experiment that presents only answers is not a page about an experiment.
 */
export default function GalleryWallPage() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <AgentUxDeepDiveHero
          eyebrow="Experiment · Parked"
          title="Gallery Wall."
          description={`Search needs a question first. This is the surface for the other half of the work: a wall of ${GALLERY_PICK_COUNT} hand-picked screens you browse by eye. Parked: AgentUX has grown from a catalogue into a tracker for designers who work with AI. The open questions are at the bottom.`}
          backHref="/#gallery-wall"
          backLabel="Back to the Playground"
        />

        {/* Shown before it is argued for. The page's claim is that this surface is
            read by eye, so the reader should meet the wall first and the reasoning
            second; leading with three paragraphs about retrieval put the argument
            ahead of the evidence.

            Full column width rather than a 475px card, because a rail of one has
            nothing for the next card to peek in from, and at 475px the only place
            the page showed the surface was the smallest thing on it. */}
        <AgentUxSection eyebrow="In use" title="What it looks like.">
          <AgentUxVideoCarousel clips={galleryClips} full />
        </AgentUxSection>

        <AgentUxSection
          eyebrow="Still open"
          title="What I have not settled."
          copy="This one never stopped moving, so these are the questions it is genuinely open on rather than a conclusion written to sound like one."
        >
          <div className={styles.decisionList}>
            {galleryOpen.map((question) => (
              <article key={question} className={styles.decision}>
                <p>{question}</p>
              </article>
            ))}
          </div>
        </AgentUxSection>
      </div>
    </main>
  );
}
