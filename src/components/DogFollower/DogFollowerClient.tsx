"use client";

import dynamic from "next/dynamic";
import type { DockPlacement, DogMode } from "./DogFollower";

const DogFollower = dynamic(() => import("./DogFollower"), { ssr: false });

/**
 * There used to be a viewport check here, picking a cursor-less Mello for small
 * screens. Neither mode needs it any more: the teaser Mello never chased the
 * cursor to begin with, and /experiments/mello is a page about playing with
 * him, which should not thin out on a phone. Since 5 November 2026 that page is
 * the only place he runs; the landing's teaser stays unmounted.
 */
export default function DogFollowerClient({
  mode = "teaser",
  dockPlacement = "corner",
}: {
  mode?: DogMode;
  dockPlacement?: DockPlacement;
}) {
  return <DogFollower mode={mode} dockPlacement={dockPlacement} />;
}
