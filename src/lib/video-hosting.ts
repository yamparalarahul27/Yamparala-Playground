/**
 * Video source resolver — picks YouTube embed vs self-hosted R2 video
 * based on whether the video's YouTube ID has been uploaded to R2.
 *
 * Filenames in R2 mirror the YouTube ID (e.g. `TiMsxh_ns1o.mp4`), so
 * adding a new self-hosted video = adding its YouTube ID to the Set below.
 */

const R2_BASE_URL = "https://media.hirahul.xyz";

// YouTube IDs of videos that have been re-uploaded to R2.
// Add an ID here when its `<youtubeId>.mp4` lives in the bucket — the
// resolver below will switch that video to the self-hosted HTML5 player.
// Until then, every ID falls through to the YouTube iframe fallback.
//
// Bucket: https://media.hirahul.xyz
//
// To add a video: upload `<youtubeId>.mp4` to the R2 bucket, then add
// the YouTube ID to this Set, e.g.:
//   "TiMsxh_ns1o", // Flows as Strip on AgentUX
//   "I5Q5xC7vs0A", // Save Animation on AgentUX
//
// See the consumer pages (/agentux)
// for the full list of in-use YouTube IDs.
const selfHostedYouTubeIds = new Set<string>([
  // (empty — currently every video falls through to YouTube iframe)
]);

/**
 * Poster stills for a YouTube ID.
 *
 * Only `mqdefault` (320x180) and `maxresdefault` (1280x720) are true 16:9;
 * `hqdefault` (480x360) and `sddefault` (640x480) are 4:3 with letterbox bars
 * baked into the JPEG, so they only look right under `object-cover`, which
 * crops the bars back off. That is why the srcSet pair below skips them.
 *
 * `maxresdefault` is the one variant that can 404 — YouTube generates it only
 * when the upload was at least 720p. Callers pair it with `posterFallbackUrl`
 * on the image's error event; every ID in `rahul-index` has it today, but a
 * lower-resolution upload added later would otherwise render as a broken image.
 */
export function posterHdUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

export function posterSmallUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`;
}

/** Always present, at any upload resolution. The error-event fallback. */
export function posterFallbackUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

/**
 * What a player exposes to whoever is framing it.
 *
 * `/videos` needs this because its docked mini covers the player with its own
 * click target, which puts the player's native controls out of reach: a YouTube
 * iframe swallows clicks itself, and at the mini's scale its chrome is too small
 * to hit anyway. The frame therefore has to drive playback, and the two players
 * hide very different machinery behind it (the YouTube iframe API on one side, a
 * `<video>` inside a shadow root on the other).
 */
export type PlayerHandle = {
  play: () => void;
  pause: () => void;
  isPaused: () => boolean;
};

export type VideoSource =
  | { type: "r2"; url: string; youtubeId: string }
  | { type: "youtube"; embedUrl: string; youtubeId: string };

export function getVideoSource(youtubeId: string): VideoSource {
  if (selfHostedYouTubeIds.has(youtubeId)) {
    return {
      type: "r2",
      url: `${R2_BASE_URL}/${youtubeId}.mp4`,
      youtubeId,
    };
  }
  return {
    type: "youtube",
    // Privacy-enhanced domain (no cookies until play) + branding-minimizing
    // params: rel=0 keeps end-screen suggestions to this channel,
    // iv_load_policy=3 hides annotations, modestbranding trims chrome where
    // YouTube still honors it.
    embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}?modestbranding=1&rel=0&iv_load_policy=3&color=white&playsinline=1`,
    youtubeId,
  };
}
