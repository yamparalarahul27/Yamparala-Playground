"use client";

import { useState } from "react";
import YouTubePlayer from "@/components/YouTubePlayer";
import StaticImage from "@/components/ui/StaticImage";
import styles from "./interactive.module.css";

/**
 * The AI video as a painting on the desk (Rahul, 26 November 2026: "move
 * the video above, in a painting frame"). Its poster is the painting; a
 * click plays it in the frame, as the Macintosh on the Videos mat does.
 * Under it, a brass plaque with the title, as in a gallery.
 *
 * The frame is a picture Codex made from Rahul's reference, the quieter of
 * its two (his pick, 26 November 2026: the other "too much shiny"; source
 * Yamparala-UX/output/imagegen/ornate-gold-frame-subtle.png, not in git),
 * trimmed to the frame and saved at two widths. Its opening is see-through
 * and 5:3, not 16:9: the poster fills it and loses a little at the sides,
 * and once the video plays YouTube fits it inside. The opening's place in
 * the picture is set in interactive.module.css (.paintingCanvas).
 */
export function FramedVideo({ id, title, year }: { id: string; title: string; year: string }) {
  const [started, setStarted] = useState(false);

  return (
    <figure className={styles.painting}>
      <div className={styles.paintingFrame}>
        <div className={styles.paintingCanvas}>
          <YouTubePlayer youtubeId={id} title={title} started={started} onStart={() => setStarted(true)} />
        </div>
        <StaticImage
          sources={[
            { src: "/portfolio/interactive/objects/ai-frame-700.webp", width: 700 },
            { src: "/portfolio/interactive/objects/ai-frame-1200.webp", width: 1200 },
          ]}
          alt=""
          width={1200}
          height={839}
          sizes="(max-width: 959px) 86vw, 600px"
          data-zoom="off"
          className={styles.paintingGilt}
        />
      </div>
      {/* PLACEHOLDER copy: a gallery label, title and then who and when. */}
      <figcaption className={styles.plaque}>
        <span className={styles.plaqueTitle}>{title}</span>
        <span>Yamparala Rahul, {year}</span>
      </figcaption>
    </figure>
  );
}
