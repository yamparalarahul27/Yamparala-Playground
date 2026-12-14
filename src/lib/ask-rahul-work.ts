/**
 * Turns the `work` ids on an Ask Rahul answer into thumbnail cards.
 *
 * Kept out of `ask-rahul.ts` on purpose: that module ships with the panel on
 * every page, and this one pulls in the whole Work Atlas. `AskWorkRail` loads it
 * lazily, so the atlas only downloads once an answer actually shows work.
 *
 * It fails closed. The bank picks ids by hand, but the atlas moves under it, so
 * a card is dropped when the artifact is gone, is not Public, has no image, or
 * its cover sits behind the NDA gate; and a card keeps its link only when the
 * link is not gated either. The panel's rule is that an answer never links a
 * gated page, and a thumbnail that bounced a visitor to /nda would break it.
 */

import { isNdaProtectedPath } from "./nda-gate";
import { workAtlasArtifacts, type WorkAtlasArtifact } from "./work-atlas";

export type AskWorkCard = {
  id: string;
  title: string;
  /** Project and platform, e.g. "Synclo · iPad/Desktop". */
  meta: string;
  image: { src: string; alt: string };
  href?: string;
};

const byId = new Map(workAtlasArtifacts.map((artifact) => [artifact.id, artifact]));

function isGated(href: string) {
  return !/^https?:\/\//i.test(href) && isNdaProtectedPath(href);
}

function toCard(artifact: WorkAtlasArtifact): AskWorkCard | null {
  const cover = artifact.images[0];
  if (artifact.ndaStatus !== "Public" || !cover || isGated(cover.src)) return null;
  const href = artifact.href && !isGated(artifact.href) ? artifact.href : undefined;
  return {
    id: artifact.id,
    title: artifact.title,
    meta: [artifact.project, artifact.platforms[0]].filter(Boolean).join(" · "),
    image: { src: cover.src, alt: cover.alt },
    href,
  };
}

export function getAskWorkCards(ids: readonly string[]): AskWorkCard[] {
  return ids.flatMap((id) => {
    const artifact = byId.get(id);
    const card = artifact ? toCard(artifact) : null;
    return card ? [card] : [];
  });
}
